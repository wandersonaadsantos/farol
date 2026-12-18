// Contraprovas de leitura restrita: não representam execução de testes.
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { checkpointPath, readCheckpoint } from './verification-checkpoint.js';
import { deliveredDigest } from './read-evidence.js';
import { parseJson, safeStringify } from '../io.js';
import { registrarCheckpoint, CHECKPOINT_MARKER } from './checkpoint-da-sessao.js';

function restrictedCheckpoint(engine, opts, text) {
  if (!opts.selfIsolation) return;
  const match = String(text).trim().match(CHECKPOINT_MARKER);
  if (!match) return observeReport(engine.activeReviews?.get(opts.id), opts.selfIsolation, text);
  return saveCheck(engine, opts, parseJson(match[1]));
}

function hiddenFile(isolation, file) {
  return isolation.manifest?.representations?.some(view => view.redactions.length
    && ['patches', 'head', 'base', 'mergeBase'].some(side => view.path === side + '/' + file));
}

function saveCheck(engine, opts, entry) {
  const session = engine.activeReviews?.get(opts.id);
  if (entry?.method !== 'read' || !session?.filesRead?.has(entry.file) || !entry.evidence) return;
  if (!['confirmado', 'refutado', 'inconclusivo'].includes(entry.verdict)) return;
  const hidden = hiddenFile(opts.selfIsolation, entry.file);
  const guarded = hidden ? { ...entry, verdict: 'inconclusivo' } : entry;
  const note = hidden ? `[Modelo indicou ${entry.verdict}; valores ocultos neste arquivo mantêm a contraprova inconclusiva] ` : '';
  return registrarCheckpoint(engine, opts, safeStringify({ ...guarded, evidence: '[Leitura restrita, sem execução de teste] ' + note + entry.evidence }));
}

// O observador recebe o bloco principal durante o stream. O resultado isolado, sem
// o evento correspondente e a entrega anterior do patch, não é prova de leitura.
const pending = new WeakMap();
const fingerprint = value => createHash('sha256').update(safeStringify(value)).digest('hex');
const populated = text => typeof text === 'string' && text.trim().length > 0;

function observeReport(session, isolation, text) {
  if (!session || session.checkpoint !== 'self') return;
  const report = parseJson(text);
  if (!report || !Object.hasOwn(report, 'readChecks')) return;
  const { readChecks } = report;
  const proofs = new Map();
  if (Array.isArray(readChecks)) {
    for (const item of readChecks) {
      const file = item?.file;
      if (session.filesRead?.has(file)) proofs.set(file, deliveredDigest(session, file));
    }
  }
  const prior = pending.get(session), signature = fingerprint(readChecks);
  if (!prior) pending.set(session, { isolation, signature, proofs });
  else if (prior.signature !== signature) prior.divergent = true;
}

function patchLines(session, isolation, proofs, file) {
  if (!proofs.get(file) || !isolation.manifest.files.includes(file) || !session.filesRead.has(file)) return [];
  const view = isolation.manifest.representations.find(v => v.path === 'patches/' + file);
  if (!view || view.digest !== proofs.get(file)) return [];
  try {
    const text = fs.readFileSync(path.join(isolation.patches, file), 'utf8');
    if (createHash('sha256').update(text).digest('hex') !== view.digest) return [];
    return text.replaceAll('\r\n', '\n').split('\n');
  } catch { return []; }
}

function sourceLine(text) {
  return populated(text) && !/^(?:@@|# REPRESENTAÇÃO:|# status=|--- |\+\+\+ |diff --git |index |\\ No newline)/.test(text)
    && /[\p{L}\p{N}_]/u.test(text);
}

function validCheck(item, lines) {
  return item?.method === 'read' && populated(item.claim) && populated(item.evidence)
    && ['confirmado', 'refutado', 'inconclusivo'].includes(item.verdict)
    && Number.isSafeInteger(item.line) && item.line > 0 && populated(item.quote)
    && lines[item.line - 1]?.trim() === item.quote.trim() && sourceLine(item.quote.trim());
}

function saveChecks(engine, opts, session, checks) {
  const event = pending.get(session);
  pending.delete(session);
  if (checks === undefined) return !event;
  if (!Array.isArray(checks) || !checks.length || !event || event.isolation !== opts.selfIsolation
      || event.signature !== fingerprint(checks)) return false;
  const files = new Map(), valid = [];
  let complete = !event.divergent;
  for (const item of checks) {
    const file = item?.file;
    if (!files.has(file)) files.set(file, patchLines(session, event.isolation, event.proofs, file));
    if (!validCheck(item, files.get(file))) { complete = false; continue; }
    valid.push(item);
    if (item.verdict === 'inconclusivo' || hiddenFile(event.isolation, file)) complete = false;
  }
  for (const item of valid) {
    if (!complete && item.verdict === 'confirmado' && !hiddenFile(event.isolation, item.file)) continue;
    const proof = { ...item, evidence: '[Linha da representação] ' + item.evidence };
    if (!saveCheck(engine, opts, proof)) complete = false;
  }
  return complete;
}

function finishReadChecks(engine, opts, result, verify) {
  const { id, selfIsolation } = opts;
  const session = engine.activeReviews?.get(id), head = selfIsolation.head;
  const unknown = { status: 'unknown', confirmed: 0, refuted: 0 };
  if (!session?.pr?.key || session.checkpoint !== 'self' || !head || session.headSha !== head
      || selfIsolation.manifest.head !== head || selfIsolation.patches !== session.scopeRoot) return unknown;
  const file = checkpointPath(session.pr.key, 'self');
  if (!readCheckpoint(file).ok) return unknown;
  const complete = saveChecks(engine, opts, session, result.readChecks);
  const saved = readCheckpoint(file);
  if (!saved.ok) return unknown;
  const status = restrictedVerification(saved.entries, head, id, verify);
  if (complete || status.status === 'failed') return status;
  return { ...status, status: 'unknown' };
}

function recordProjection(result, observed, isolation) {
  const manifest = isolation.manifest;
  observed.sourceProjection = { ...manifest.projection, limitations: manifest.limitations,
    representations: manifest.representations.filter(view => view.path.startsWith('patches/')) };
  observed.scope.basis = 'source-projection';
  observed.scope.originalTextComplete = !manifest.representations.some(view => view.redactions.length);
  const note = 'Leitura observada de representações fixadas; valores ocultos não foram lidos. '
    + 'Marcadores iguais indicam igualdade no recorte, não revelam conteúdo, formato ou validade da credencial. '
    + 'Contraprovas em arquivos com valores ocultos permanecem inconclusivas por decisão do host.';
  result.reportMarkdown = note + '\n\n' + (result.reportMarkdown || '');
  if (!observed.scope.originalTextComplete) {
    result.summary = '[Projeção com valores ocultos] ' + (result.summary || '');
  }
}

function restrictedVerification(entries, head, sessionId, verify) {
  const current = entries.filter(e => e.sessionId === sessionId && e.headSha === head);
  const result = verify(current, head, sessionId);
  if (result.status === 'failed') return result;
  if (current.some(e => e.verdict !== 'confirmado')) return { ...result, status: 'unknown' };
  if (result.status === 'not_applicable') return { ...result, status: 'unknown' };
  return result;
}

export { finishReadChecks, restrictedCheckpoint, restrictedVerification, recordProjection };
