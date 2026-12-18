import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createHash } from 'node:crypto';

const home = fs.mkdtempSync(path.join(os.tmpdir(), 'farol-read-checks-'));
process.env.FAROL_HOME = home;
after(() => fs.rmSync(home, { recursive: true, force: true }));
const { observeReadEvent } = await import('../lib/engine/read-evidence.js');
const { observeRestrictedCodex } = await import('../lib/engine/restricted-codex.js');
const { restrictedCheckpoint, finishReadChecks } = await import('../lib/engine/self-read-proof.js');
const { verificacaoObservada } = await import('../lib/engine/selfpr.js');
const { readCheckpoint, checkpointPath } = await import('../lib/engine/verification-checkpoint.js');
const file = 'src/a.js', head = 'a'.repeat(40), patch = '@@ -1 +1 @@\n-old\n+return input.trim();';
const check = { method: 'read', file, line: 3, claim: 'Remove espaços externos', verdict: 'confirmado',
  quote: '+return input.trim();', evidence: 'O valor devolvido passa por trim().' };
let number = 0;
function setup() {
  const id = 's' + ++number, key = 'org/repo#' + number, scopeRoot = path.join(home, id);
  fs.mkdirSync(path.join(scopeRoot, 'src'), { recursive: true });
  fs.writeFileSync(path.join(scopeRoot, file), patch);
  const review = { mode: 'self', checkpoint: 'self', headSha: head, pr: { key }, scopeRoot, filesRead: new Set() };
  const engine = { activeReviews: new Map([[id, review]]) };
  const view = { path: 'patches/' + file, redactions: [], digest: createHash('sha256').update(patch).digest('hex') };
  const opts = { id, selfIsolation: { head, patches: scopeRoot, manifest: { head, files: [file], representations: [view] } } };
  const emit = text => restrictedCheckpoint(engine, opts, text);
  const finish = result => finishReadChecks(engine, opts, result, verificacaoObservada);
  const entries = store => readCheckpoint(checkpointPath(key, store)).entries;
  return { engine, opts, review, emit, finish, entries, view };
}

function deliver({ engine, opts, review }, codex = false, count = 3, source = patch) {
  const text = source.split('\n').slice(0, count).join('\n');
  const numbered = text.split('\n').map((s, i) => (i + 1) + '→' + s).join('\n');
  if (codex) {
    const data = { side: 'patches', path: file, text, start: 1, count };
    observeRestrictedCodex(engine, opts, { type: 'item.completed', item: { type: 'mcp_tool_call', status: 'completed',
      server: 'farol_source', tool: 'read_source', result: { content: [{ text: numbered }, { text: JSON.stringify(data) }] } } });
    return;
  }
  const filePath = path.join(review.scopeRoot, file);
  observeReadEvent(engine, opts, { type: 'assistant', message: { content: [
    { type: 'tool_use', id: 'r', name: 'Read', input: { file_path: filePath } }] } });
  observeReadEvent(engine, opts, { type: 'user', tool_use_result: { type: 'text', file: {
    filePath, content: text, startLine: 1, numLines: count } }, message: {
    content: [{ type: 'tool_result', tool_use_id: 'r', content: numbered }] } });
}

function report(readChecks = [check]) {
  return { readChecks, verdict: 'approvable', reportMarkdown: 'Análise.', blockers: [], tips: [] };
}

for (const codex of [false, true]) {
  test((codex ? 'Codex' : 'Claude') + ' registra contraprova junto do parecer após entrega integral', () => {
    const ctx = setup();
    deliver(ctx, codex);
    const result = report([{ ...check, sessionId: 'forjada', headSha: 'outro' }]);
    const text = JSON.stringify(result);
    if (codex) observeRestrictedCodex(ctx.engine, ctx.opts, { type: 'item.completed', item: { type: 'agent_message', text } });
    else ctx.emit(text);
    assert.equal(ctx.finish(result).status, 'satisfied');
    const [entry] = ctx.entries('self');
    assert.equal(entry.headSha, head);
    assert.equal(verificacaoObservada([entry], head).status, 'unknown');
    assert.equal(entry.sessionId, ctx.opts.id);
    assert.match(entry.evidence, /sem execução de teste/);
    assert.deepEqual(ctx.entries('review'), []);
  });
}

test('resultado sem evento, leitura parcial ou posterior e texto sem prova permanecem desconhecidos', () => {
  for (const mode of ['pulou', 'parcial', 'tarde', 'texto', 'digest', 'arquivo', 'head', 'outra-loja']) {
    const ctx = setup(), result = report();
    if (mode !== 'tarde') deliver(ctx, false, mode === 'parcial' ? 1 : 3);
    if (mode === 'digest') ctx.view.digest = 'b'.repeat(64);
    if (mode === 'arquivo') ctx.opts.selfIsolation.manifest.files = [];
    if (mode === 'head') ctx.review.headSha = 'b'.repeat(40);
    if (mode === 'outra-loja') ctx.review.checkpoint = 'review';
    if (mode !== 'pulou') ctx.emit(mode === 'texto' ? result.reportMarkdown : JSON.stringify(result));
    if (mode === 'tarde') deliver(ctx);
    assert.equal(ctx.finish(result).status, 'unknown', mode);
    assert.deepEqual(ctx.entries('review'), []);
  }
});

test('uma prova correta não encobre item inválido, inconclusivo ou citação que não pertence ao patch', () => {
  for (const bad of [null, { verdict: 'inconclusivo' }, { verdict: 'ok' }, { method: 'test' }, { claim: ' ' },
    { line: 0 }, { line: 2 }, { line: 4 }, { evidence: '' }, { quote: '' }, { quote: '+return input;' }, { file: 'src/b.js' }]) {
    const ctx = setup(), result = report([check, bad && { ...check, ...bad }]);
    deliver(ctx);
    ctx.emit(JSON.stringify(result));
    assert.equal(ctx.finish(result).status, 'unknown', JSON.stringify(bad));
    assert.ok(!ctx.entries('self').some(e => e.verdict === 'confirmado'));
  }
});

test('origem ocultada, envelope divergente ou sem contraprovas não libera a verificação', () => {
  for (const mode of ['oculta', 'diverge', 'vazia', 'sem']) {
    const ctx = setup(), result = report();
    deliver(ctx);
    if (mode === 'oculta') ctx.opts.selfIsolation.manifest.representations.push({ path: 'base/' + file, redactions: [{}] });
    if (mode === 'vazia') result.readChecks = [];
    if (mode === 'sem') delete result.readChecks;
    ctx.emit(JSON.stringify(result));
    if (mode === 'diverge') result.readChecks[0] = { ...check, evidence: 'Outra prova' };
    assert.equal(ctx.finish(result).status, 'unknown', mode);
  }
});

test('refutação no marcador antigo ou no novo formato prevalece', () => {
  const refuted = { ...check, verdict: 'refutado' };
  for (const legacy of [true, false]) {
    const ctx = setup(), result = report(legacy ? [check] : [refuted, check]);
    deliver(ctx);
    if (legacy) ctx.emit('FAROL_CHECKPOINT: ' + JSON.stringify(refuted));
    ctx.emit(JSON.stringify(result));
    assert.equal(ctx.finish(result).status, 'failed');
  }
});
test('uma faixa em versão nova não herda cobertura integral de outra versão', () => {
  const ctx = setup(), result = report(), altered = patch.replace('trim()', 'slice(1)');
  const target = path.join(ctx.review.scopeRoot, file);
  fs.writeFileSync(target, altered);
  deliver(ctx, false, 3, altered);
  fs.writeFileSync(target, patch);
  deliver(ctx, false, 1);
  ctx.emit(JSON.stringify(result));
  assert.equal(ctx.finish(result).status, 'unknown');
  assert.deepEqual(ctx.entries('self'), []);
});

test('cabeçalho sintético ou linha sem código não prova leitura de código', () => {
  for (const quote of ['+', '-', '@@ -1 +1 @@', '# REPRESENTAÇÃO: projeções', '# status=modified',
    '--- MERGE_BASE src/a.js @ sha (available)', '+++ HEAD src/a.js @ sha (available)', 'return input.trim();']) {
    const ctx = setup(), result = report([{ ...check, quote }]);
    const source = patch.replace(check.quote, quote);
    ctx.view.digest = createHash('sha256').update(source).digest('hex');
    fs.writeFileSync(path.join(ctx.review.scopeRoot, file), source);
    deliver(ctx, false, 3, source);
    ctx.emit(JSON.stringify(result));
    assert.equal(ctx.finish(result).status, quote.startsWith('return') ? 'satisfied' : 'unknown', quote);
  }
});

test('refutação válida prevalece mesmo com outro item ilegível e em nova leitura do head', () => {
  const ctx = setup(), result = report([null, { ...check, verdict: 'refutado' }]);
  deliver(ctx);
  ctx.emit(JSON.stringify(result));
  assert.equal(ctx.finish(result).status, 'failed');
  assert.equal(verificacaoObservada(ctx.entries('self'), head).status, 'failed');
});
