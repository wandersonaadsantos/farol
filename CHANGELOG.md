# Changelog do Farol

Notas de versão do Farol (radar de Pull Requests). O `tools/publish-release.ps1`
publica a seção da versão atual como corpo da release no GitHub, então escreva
aqui pensando em quem instala e usa, não no código.

Convenção: cada versão tem uma linha de resumo e os grupos **Novidades**,
**Melhorias** e **Correções** (só os que existirem). Descreva só o que mudou:
o `publish-release.ps1` anexa sozinho o rodapé padrão (**Instalar / Atualizar**
e **Anexos**, de `tools/release-footer.md`) e o título **Farol vX.Y.Z**.

## v2.80.3

A autoanálise em Meus PRs passa a receber o parecer e as contraprovas de leitura em uma única resposta.

### Correções

- O exemplo de relatório agora usa JSON válido e mostra como escrever aspas e quebras de linha. Isso reduz as recusas por erro de formato.
- Na leitura restrita, o Farol confere o trecho citado no arquivo que entregou ao Claude ou ao Codex antes de registrar a contraprova. A verificação pode ser confirmada mesmo quando o assistente envia apenas a resposta final.
- Sem leitura completa, com um trecho divergente ou com valores ocultos no arquivo, a verificação continua inconclusiva. Os relatórios anteriores permanecem como foram registrados.

## v2.80.2

Revisões que não caem mais por falha passageira, segunda análise quando um review é dispensado, e um config quebrado que não apaga mais a configuração.

### Melhorias

- **Segunda análise depois de dispensa:** quando outra pessoa dispensa o review do Farol sem commit novo (por exemplo "The merge-base changed after approval." ou um colega dispensando o pedido de mudanças), o Farol abre uma nova rodada naquele commit, com quem dispensou e a mensagem como contexto. O pedido de mudanças dessa rodada não sai sozinho por cima da dispensa: vai para Precisa de você, com o motivo.
- **Bloqueio com defesa técnica:** todo pedido de mudanças traz o cenário concreto com arquivo e linha, quem é afetado e por que a correção resolve. Ponto sem isso vira observação, não bloqueio.
- **Regra é do revisor, não do repositório:** a revisão não atribui mais ao time uma regra que vem da avaliação técnica ("a convenção do repositório exige").
- **Decisão de produto fora do parecer:** item que é só escolha de produto sai dos motivos e do que segura o merge.
- **Avaliação técnica opcional de verdade:** repositório sem declaração técnica não gera mais ressalva em todo PR.
- **Label de revisão:** a `<conta>:revisando` só entra no PR quando o modelo começa a responder, e não pisca mais quando a assinatura está no limite.

### Correções

- **Sessão morta pelo sistema:** a sessão encerrada por sinal (por exemplo, falta de memória com várias revisões juntas) era tratada como falha desconhecida e parava esperando clique. Agora é passageira, tenta de novo sozinha, e a mensagem diz o sinal.
- **Erro 500 do GitHub ao postar:** o review aprovado que falhava com HTTP 500 não armava reenvio e o PR podia ser mesclado sem ele. Agora o 500 é passageiro, e o reenvio não desiste: depois das tentativas rápidas, segue com recuo de 15 minutos até 6 horas. Só a recusa que não se resolve sozinha vai para Precisa de você.
- **Config quebrado apagava a configuração:** um `config.json` presente e ilegível virava os padrões, e a primeira gravação regravava o arquivo, sumindo com contas, políticas e perfis. Agora o Farol não sobe e diz o motivo, sem tocar no arquivo. O BOM que o editor do Windows grava é aceito.
- **Painel derrubava o motor:** um erro ao montar o estado depois de o painel conectar derrubava o processo inteiro. Agora só aquela conexão fecha.
- **Pareamento:** a recusa do código é uma só e não diz mais se há código esperando nem quantas tentativas restam.
- **Avaliação técnica recusada:** quando a sessão mandava o identificador errado do repositório, a ferramenta recusava todas as avaliações; o Farol agora grava o identificador certo.
- **Credencial:** a sessão de revisão não lê mais o arquivo de credencial do Claude, nem pela leitura de arquivo nem pelo terminal.

Fica de fora desta versão: no Farol nativo (macOS e Windows), quando o motor recusa um config ilegível, a janela mostra uma falha genérica, sem a frase do motivo.

## v2.80.1

O pedido de mudanças automático diz qual padrão técnico reprovou, mesmo quando não há lugar para citar.

### Correções

- **Pedido de mudanças sem motivo:** quando a avaliação técnica reprovava um PR e o modelo tinha aprovado, o texto publicado podia sair só com "há violação confirmada de um padrão técnico do repositório", sem dizer o quê nem onde. Agora ele diz qual padrão reprovou (por exemplo, medida fixa em px) e, quando o achado está no relatório, o arquivo e a linha.
- **Achado que bloqueia perdia a vaga:** o relatório técnico guarda dez achados, e sugestões de organização podiam ocupar todos, deixando de fora o único que segurava o merge. O que bloqueia agora entra primeiro.
- **Bloqueio escondido na primeira rodada:** quando a própria revisão pedia mudanças por outros pontos, o que a avaliação técnica tinha confirmado ficava fora do texto, e o autor só descobria na rodada seguinte, depois de corrigir o resto. Agora todo pedido de mudanças abre com o que o Farol confirmou, com arquivo e linha.
- **Revisão tratava bloqueio como sugestão:** a revisão podia listar em "não segura o merge" um item pelo qual o Farol reprova, e até aprovar com ele presente. Ela passa a ser avisada de que esses itens bloqueiam, e a tratá-los como tal no texto.
- **Motivo no card:** em Revisões recentes e em Precisa de você, o motivo "violação técnica confirmada" aparecia repetido e sem dizer qual regra. Agora diz a regra e os arquivos, uma vez só.

Fica de fora desta versão: a revisão feita no terminal ou pelo chat ainda posta só o texto dela, sem a parte do Farol.

## v2.80.0

O consumo de cada plano do Claude e a data em que o login vence aparecem na tela, sem terminal.

### Novidades

- **Uso do plano por perfil:** em Sistema, Plano e chaves, cada perfil do Claude por assinatura mostra quanto da sessão, da semana e da semana por modelo já foi usado, com a hora em que cada janela volta. A barra fica âmbar a partir de 70% e vermelha a partir de 90%. O Farol lê sozinho a cada cinco minutos, pelo comando de uso do próprio Claude Code, que não chama modelo e não gasta nada do plano. Vale para perfil ligado ou desligado na ordem de uso, e aparece na ordem de uso e no cartão do perfil.
- **Quando o login vence:** cada perfil mostra o dia e a hora em que o login deixa de se renovar sozinho, e quanto falta. O Farol avisa quando faltarem três dias e de novo no último dia, e mostra o login vencido em vermelho. A renovação continua sendo pela sessão de login do perfil.

O percentual lido é informação: a ordem de uso continua trocando de perfil só quando o plano chega ao limite, como antes. Se uma atualização do Claude Code mudar o texto do uso, a tela passa a dizer que o uso não foi lido, em vez de mostrar número errado, e a data do vencimento continua aparecendo.

### Correções

- **Analisando agora na Compacta:** o cartão fechado mostra as mesmas três caixas do cartão aberto (checks obrigatórios, reviewers com as fotos e merge), além da barra e de quantos arquivos já foram lidos. Antes ele apertava tudo em três pílulas sem rótulo. O log, as etapas e a equipe da sessão continuam escondidos até abrir o cartão.
- **Fim da análise sem barra:** em "modelo concluiu, verificando e decidindo", a barra de leitura continua na tela, e o número diz "lidos", para 100% não parecer que a análise terminou. Antes a barra sumia e ficava só "Em andamento".

## v2.79.13

O Automático por organização passa a funcionar com a conta em "só põe na fila".

### Correções

- **Automático com a conta na fila:** no bloco "Review por organização e autor", marcar uma organização ou um autor como Automático não tinha efeito quando a conta estava em "só põe na fila", e a tela avisava "Sem efeito: conta manual". Com isso, uma conta do `gh` que atende duas empresas não conseguia revisar sozinha só uma delas. Agora a regra vale nos dois sentidos: autor vence organização, organização vence conta. Deixe a conta em "só põe na fila" e marque a organização da empresa que deve revisar sozinha como Automático; o resto espera o seu clique.
- **Manual segura todo relançamento:** a reconferência técnica e a recuperação da prova olhavam só a conta e podiam relançar sozinhas um PR de organização marcada Manual. Agora seguem a mesma regra da fila e das novas rodadas.
- **A mensagem da pausa** diz que a revisão automática está desativada para o PR (na conta, na organização ou no autor), em vez de culpar sempre a conta.
- **A tela segue a mesma regra:** o card da fila deixa de dizer "desativada" num PR que vai ser revisado sozinho pela regra da organização, e a fila vista de outro aparelho deixa de oferecer ligar a conta inteira para um PR que a regra já revisa.

## v2.79.12

A avaliação técnica para de cobrar do PR um px que já existia, e o pedido de mudanças passa a dizer o motivo.

### Correções

- **Medida fixa antiga:** a medida da regra de unidade fixa pegava tudo o que começa na linha do achado, e numa linha `<div className="... w-[334px]">` isso é a `div` inteira. Se o PR mudava qualquer filho dela, o px antigo virava cobrança do PR. Agora a medida é o texto que contém o valor acusado (o `className`), e o px que o PR não tocou fica como dívida anterior. Sem o valor, ou sem texto que o contenha, vale a medida de antes.
- **O motivo, além do lugar:** o item "há violação confirmada de um padrão técnico do repositório" passa a listar cada regra que segura o merge com uma frase do que ela cobra (por exemplo, "o teste continuaria passando sem o comportamento que ele diz proteger"), seguida dos arquivos e linhas. O nome da regra e a mensagem da ferramenta continuam fora do texto público; regra sem frase sai com o texto genérico.

## v2.79.11

A avaliação técnica deixa de cobrar do PR uma supressão que já existia, e o pedido de mudanças diz onde está o problema.

### Correções

- **Arquivos com decorators:** o parser da avaliação técnica não lia TypeScript com decorators, que é como se escreve controller, módulo e service de NestJS. Sem a leitura, uma supressão que já estava na base e só tinha descido de linha não era reconhecida como dívida anterior e virava pedido de mudanças. Agora o arquivo é lido, e a supressão antiga fica de fora como nos outros arquivos. Um supressor posto entre o decorator e o método (ou entre dois decorators da classe) cobre a construção inteira, então mudança no corpo continua bloqueando. O mapa de contexto da revisão também deixa de cair no modo textual nesses arquivos.
- **Pedido de mudanças que diz onde:** o item "há violação confirmada de um padrão técnico do repositório" passa a citar o arquivo e a linha de cada achado que segura o merge, ou só o arquivo quando o achado não tem linha (até cinco, e "e outros" quando passa disso). O nome da regra e a causa continuam fora do texto público.

## v2.79.10

Os modelos fracos demais para revisar ambiguidade saem do Farol, em todos os provedores.

### Mudanças

- **Saem do Farol:** Haiku (Claude), GPT-6 Luna e GPT-5.6 Luna (Codex), Gemini Flash Medium e GPT-OSS 120B (Antigravity; o Flash Low já era recusado). Eles deixam de aparecer nos seletores de Sistema, e a configuração passa a recusá-los, inclusive escritos pelo nome completo no `config.json`. Quem tinha um deles salvo passa a revisar com o padrão do provedor. Seguem disponíveis Opus, Sonnet e Fable, Astra, Sol e Terra, Gemini Flash High e os modelos Claude pela cota do Google. O histórico de consumo continua mostrando as sessões antigas com o nome do modelo. Importar um arquivo de preferências exportado antes desta versão ignora só o modelo removido e aplica o resto.

## v2.79.9

O ícone do Farol na barra de tarefas do Windows fica certo de vez, e a coluna Duração do Consumo passa a mostrar o tempo das sessões.

### Correções

- **Ícone do Electron na barra de tarefas, de novo.** A 2.79.8 apagava o atalho "Electron" sem ícone, mas o próprio Electron o recria a cada notificação, para o Windows saber de quem ela é. Agora o Farol põe o seu ícone nesse atalho logo depois que o Electron o grava, e o Electron não volta a mexer nele. Na primeira abertura depois da atualização o átomo ainda pode aparecer; da segunda em diante, é o farol.
- **Duração no Consumo.** A coluna Duração do Histórico de execuções mostrava "Não informada" em toda sessão concluída, porque o horário de início só era guardado nas sessões interrompidas. As sessões novas passam a ter a duração; as antigas seguem sem, porque o dado não foi gravado.

## v2.79.8

O Farol volta a aparecer com o próprio ícone na barra de tarefas do Windows.

### Correções

- **Ícone do Electron na barra de tarefas.** Um atalho "Electron" sem ícone, criado fora do instalador, carregava a mesma identidade do Farol, e o Windows mostrava o átomo do Electron no lugar do farol. O instalador agora remove esse atalho a cada instalação ou atualização, e o desinstalador também.

## v2.79.7

O card de Meus PRs volta a mostrar o título inteiro, em qualquer largura de janela.

### Correções

- **Título sem aperto.** Com muitos botões no card, o título ficava espremido numa coluna estreita, quebrando em quase toda palavra. Agora os botões descem inteiros para a linha de baixo quando não cabem ao lado do título.
- **Janela estreita.** Abaixo de 720 px, os quadros de checks, reviewers e merge ficavam ao lado do título. Agora ocupam a própria linha, abaixo dos botões.

## v2.79.6

A autoanálise agora mostra o andamento dentro do próprio PR, etapa por etapa, no lugar do box solto no canto do card.

### Melhorias

- **O botão responde na hora.** Ao clicar, o PR já mostra que a autoanálise está começando, sem esperar o servidor.
- **O andamento fica no card.** Uma faixa na largura do PR diz em que etapa a análise está (código, leitura, verificação e conclusão) e há quanto tempo está rodando. A barra só marca porcentagem na leitura, quando dá para contar os arquivos.
- **Sem sinal é dito.** Se o modelo parar de responder, a faixa diz há quanto tempo está sem sinal e deixa o Cancelar à mão.
- **Compacta e celular.** Na visão Compacta, a linha do PR mostra a etapa, o tempo e o Cancelar. No celular, as etapas ficam uma embaixo da outra.
- **Falha com saída.** Quando a sessão termina sem resultado, a faixa avisa que nada foi publicado e oferece tentar de novo.

## v2.79.5

PR que continua pedindo a sua revisão volta a ser revisado quando chega commit novo, mesmo que a rodada anterior não tenha postado nada.

### Correções

- **Rodada dispensada não prende mais o PR.** Quando a revisão terminava sem postar porque outra pessoa já tinha decidido aquele commit, e o autor subia commits depois, o Farol não revisava de novo: não havia review seu para ficar velho nem pendência para acompanhar o commit. O PR seguia pedindo sua revisão e ficava parado. Agora commit novo ou pedido novo depois do fim da rodada devolve o PR à fila, e o Farol continua sem revisar por cima se alguém já decidiu o commit novo.

## v2.79.4

A revisão diz o que está fazendo desde o primeiro segundo, e expandir e recolher ficam no mesmo lugar.

### Melhorias

- **O preparo da revisão deixou de ser silencioso.** Antes da primeira linha do andamento, o Farol buscava o código do PR, numa fila de um por vez, e preparava a avaliação técnica sem dizer nada: um PR de 2 arquivos podia passar minutos em "preparo" com a tela parada. Agora cada passo aparece na hora, com quantos preparos estão na frente na fila e quanto cada passo levou.
- **Expandir e recolher no mesmo lugar.** Em Pra mim, Meus PRs, Panorama e Analisando agora, a seta que abre o card fica exatamente onde estava para fechá-lo, sem precisar procurar outra região da tela.

## v2.79.3

O Farol hospedado volta a postar as revisões que decide sozinho.

### Correções

- **Instalação hospedada deixou de ser tratada como instância de teste.** Desde a trava de 05/11, que impede instância de teste de escrever no GitHub, uma instalação com pasta de dados própria e atualização administrada por fora tinha toda postagem recusada: a revisão decidia aprovar ou pedir mudanças, a postagem falhava e o PR parava em "Precisa de você", mesmo com a conta configurada para decidir sozinha. Agora ela posta normalmente. Instância de teste continua sem escrever no GitHub.
- As pendências que essa trava recusou voltam a sair sozinhas no próximo ciclo, depois de conferir que o commit é o mesmo que foi revisado, que nada já foi publicado e que a conta ainda decide sozinha. Se o PR ganhou commit novo, a revisão antiga não sai; se alguém já aprovou ou reprovou aquele commit, ela é dispensada sem postar.

## v2.79.2

Mais três casos em que a conta configurada para decidir sozinha parava na mesa com "a decisão é sua" passam a seguir a política da conta.

### Correções

- **Pedido de mudanças só pelo CI, com a espera do CI desligada.** Com "CI obrigatório antes da aprovação" desligado, o estado do CI está fora da decisão, então um pedido de mudanças que só o CI sustentava não tem o que sustentar. Agora ele vira aprovação com ressalva, e a política da conta decide. Com a chave ligada, nada muda: a espera do CI decide.
- **Conflito que o GitHub desmente.** Quando a revisão pede mudanças só por um conflito com a base e o GitHub diz que o PR é mesclável, o pedido vira aprovação com ressalva, e a política da conta decide. Se o GitHub não responder, ou responder "desconhecido", o Farol continua esperando o conflito como antes.
- **Análise que não fecha depois de seis rodadas no mesmo commit.** A rodada que chega ao teto passa a decidir pela política, com "a análise não fechou" como ressalva, em vez de ir para a mesa. Violação confirmada, achado não resolvido, a parte do card deste PR não entregue e commit não confirmado continuam nunca saindo como aprovação. Se a conta espera você nas ressalvas, o PR vai para você e as próximas rodadas não rearmam a recuperação.
- Nos dois primeiros casos, quando a revisão não escreveu texto de aprovação, o Farol posta um curto e neutro, dizendo que não encontrou defeito no código que segure a aprovação.

### Melhorias

- **Revisões de todos os aparelhos.** A pílula do veredito fala no passado ("revisão aprovou", "revisão pediu mudanças"), porque a lista é histórico: "aprovar" parecia uma ação pendente ou uma aprovação já postada. E a linha de uma revisão feita neste aparelho mostra o nome que você deu a ele em Sistema, em vez de "este".

## v2.79.1

A conta configurada para aprovar sozinha volta a aprovar sozinha quando o PR traz arquivo de ambiente ou caminho protegido que a revisão não leu.

### Correções

- **Arquivo de ambiente e arquivo protegido viram ressalva.** Um `.env` com valor que pode ser credencial, um patch de ambiente cortado pelo GitHub ou um caminho protegido (como `secrets/` ou `.env.prod`) que a revisão não pôde ler mandavam o PR para "Precisa de você" com "a decisão é sua", mesmo com a conta configurada para aprovar sozinha. Agora cada um vira uma ressalva no card, com o caminho do arquivo, seja quem for o autor, e a política de ressalvas da conta decide: aprova sozinho com ressalvas, ou espera você se é isso que a conta pede.

## v2.79.0

Cada PR do Radar mostra, sem abrir o GitHub, se os checks obrigatórios passaram, quem foi marcado para revisar e se já dá para mergear. E o Radar ganha duas densidades: Compacta, uma linha por PR, e Expandida, com os cards de sempre.

### Novidades

- **Faixa de prontidão.** Em Meus PRs, Pra mim e Panorama, cada PR ganha três estados: **Checks obrigatórios** (só os que a branch de destino exige, na rodada mais recente de cada um: verdes, rodando, falhando ou que nunca rodaram neste commit), **Reviewers** (quem foi marcado, pessoa ou time, e o que cada um fez; aprovação só conta se foi no commit atual, e aprovação antiga aparece como antiga) e **Merge** (pronto, esperando os checks, falta aprovação, atrás da base, em conflito, rascunho). Verde é resolvido, azul é o GitHub rodando, âmbar espera alguém, vermelho trava e cinza não se aplica.
- No card cheio, os três estados são pílulas clicáveis: a de Checks lista cada check exigido e como ficou, a de Reviewers lista cada pessoa com o estado dela (com "você" quando o pedido é seu), e a de Merge lista o que o GitHub exige para mergear e o que falta. O veredito de bot de review, como o `acrity/review`, fica fora da conta dos checks e o detalhe diz isso. Quando a regra da branch não dá para ler (proteção clássica), a pílula segue a decisão de revisão do próprio GitHub e o detalhe avisa.
- **Compacta e Expandida.** Um seletor ao lado das sub-abas do Radar troca a densidade de Pra mim, Meus PRs e Panorama, e a escolha fica guardada neste navegador. A Compacta é a padrão: uma linha por PR com repo e número, o título cortado, os três estados em forma curta ("7/7", "1/2", "Falta 1 aprovação") e uma seta que abre o card cheio só daquele PR. A Expandida mostra os cards completos, com as pílulas.
- **Meus PRs** ganha no topo o resumo "pronto pra merge · esperando · travado". Sem autoanálise, a barra colorida do card segue o estado do Merge; com autoanálise, continua seguindo o veredito dela. O botão Merge não muda de regra: ele continua dependendo da autoanálise, e a pílula só informa.
- **Pra mim** ganha no topo uma linha que resume o que está acontecendo (analisando, precisam de você, se resolvem sozinhos, na fila, resolvidas hoje) e leva a cada seção. Na Compacta, cada PR de Analisando agora, Precisa de você, Resolução automática e Sua fila vira uma linha com o estado numa frase ("Aprovar com 2 ressalvas", "1º na fila") e a ação principal; Revisões recentes vira uma linha "resolvidas hoje · mostrar".
- **Panorama** na Compacta mostra três pontos coloridos por linha (checks, reviewers, merge), com o texto completo ao passar o mouse e uma legenda acima da lista. Aberta, a linha mostra as branches, quem mais está revisando e as três pílulas. A busca por URL e o botão do fim da linha continuam como estavam.

### Melhorias

- A leitura dos checks, dos reviewers e do merge não gasta token de IA e nunca escreve no GitHub. Meus PRs aproveitam a consulta que o Farol já fazia; os PRs do Panorama e de Pra mim são lidos em lote, e só os que mudaram ou ainda esperam o GitHub voltam a ser lidos a cada checagem. Enquanto a primeira leitura não chega, o PR mostra um estado neutro, nunca erro.

## v2.78.45

Comentário de arquivo de ambiente que só explica uma variável deixa de mandar o PR para você.

### Correções

- Num PR que muda um arquivo `.env*`, o comentário continua escondido da revisão, mas só segura a aprovação automática quando tem forma de credencial: um nome de segredo seguido de valor (`DB_PASSWORD=...`, `senha: ...`), uma URL ou um endereço com usuário e senha, ou um JWT. Antes, qualquer comentário técnico, como o que explica para que serve um token, contava como "valor que pode ser credencial" e mandava o PR para "Precisa de você" mesmo com a conta configurada para decidir sozinha. Marcadores de documentação como `TODO:` e `NOTE:` também deixam de segurar.

## v2.78.44

Uma pasta que a declaração técnica cita e o commit não tem deixa de travar o repositório inteiro: ela fica de fora da avaliação técnica e aparece como ressalva no card.

### Correções

- Quando a declaração técnica de um repositório cita uma pasta que não existe no commit analisado, o Farol tira só essa pasta da avaliação técnica, avalia o resto e mostra no card, como ressalva, quais pastas ficaram de fora. A política da conta decide o que fazer com a ressalva. Antes, a avaliação parava em "recuperação pausada" até alguém editar a declaração no aparelho, o que acontecia sempre que a linha de desenvolvimento apagava uma pasta que a de produção ainda tinha. A pausa continua quando um campo da declaração ficaria sem pasta nenhuma, quando a lista é inválida ou quando há entrada que não é texto. Os PRs já pausados por esse motivo voltam a ser avaliados sozinhos.

## v2.78.43

A aprovação que o GitHub pode não segurar ganha um aviso no card do app, e duas opções de Automação aparecem ligadas na tela quando a configuração não diz nada.

### Melhorias

- Uma aprovação que sai num repositório sem check de CI obrigatório no ruleset ganha um aviso no card do app: se a branch também não tiver proteção clássica, o GitHub não barra o merge, e o card cita os checks que não estão verdes. Com "CI obrigatório antes da aprovação" desligado e um check obrigatório vermelho ou sem resultado, o card da aprovação também diz que ela saiu assim. O aviso entra também quando a aprovação só sai no reenvio, depois de uma falha passageira do GitHub, e nunca vai para o PR.
- Em Sistema > Automação, "Retomar a sessão na segunda rodada" e "Sessão no terminal sem pedir permissões" aparecem ligadas quando a configuração não diz nada, como já acontecia com "Atualizar sozinho".

## v2.78.42

"CI obrigatório antes da aprovação" volta a ser uma chave, desligada por padrão, e três opções de Automação passam a vir ligadas. A revisão separa a dívida antiga do que o PR fez, arquivo protegido só conta como lido quando a leitura da cópia redigida foi vista, a recuperação da prova ganha saída, o mesmo PR não abre duas revisões no aparelho, e a revisão começa minutos mais cedo, sem fila na preparação.

### Novidades

- Diagnóstico local de quedas da janela, desligado por padrão: com `"diagnosticoQuedas": true` no `~/.farol/config.json` e o Farol reiniciado, os minidumps ficam em `~/.farol/diagnostico-quedas`, sem envio para lugar nenhum. Eles podem conter trechos da memória, então ficam só no aparelho.

### Melhorias

- Em Sistema > Automação, "CI obrigatório antes da aprovação" voltou a ser uma chave, e vem desligada. Desligada, o estado do CI obrigatório não segura, não adia e não barra a decisão: a aprovação sai assim que a revisão conclui e a configuração da conta permite, o botão Aprovar não espera o CI, o CI vermelho não vira pedido de mudanças, e o estado da pipe fica anotado no app, nunca no PR. Só desligue onde o check é obrigatório no ruleset: sem isso, o Farol pode aprovar com o CI vermelho e o GitHub não barra o merge. Ligada, tudo funciona como até agora: a aprovação espera os checks obrigatórios verdes no commit revisado e sai sozinha quando eles fecham. Uma espera do CI que já estava armada se resolve no ciclo seguinte quando a chave é desligada: a aprovação sai pela configuração da conta, e o pedido de mudanças sustentado só pelo CI vem para você.
- "Retomar a sessão na segunda rodada" e "Sessão no terminal sem pedir permissões" passam a vir ligadas, e "Atualizar sozinho" continua ligada por padrão. Rodando como root (proot do Termux), a sessão de terminal abre sem a flag de permissões mesmo com a chave ligada, porque o Claude Code a recusa ali. Na primeira abertura desta versão, as duas primeiras são ligadas e a do CI é desligada uma vez só, porque o valor antigo estava gravado sem ninguém ter escolhido. Depois disso, o que você escolher fica. Quem tinha "Sessão no terminal sem pedir permissões" desligada encontra a troca no histórico da política e pode desligar de novo.
- A conferência de espaço em disco que acompanha cada preparação passou a medir só o repositório em preparo, fora da trava global, e a segurar essa trava por milissegundos. Antes, a cada 250 ms ela percorria o cache inteiro e o material da análise técnica segurando a trava (de 1,6 s a 31 s por vez, medido em 06/11/2026), e as outras revisões só avançavam quando a anterior terminava: o preparo tinha mediana de 8,6 min no dia, para 1 a 3 min de modelo.
- O tamanho do material da análise técnica fica gravado quando ele fica pronto, e a conferência não percorre mais a árvore dele a cada vez.
- O cache guarda as últimas 8 bases e 8 heads de cada repositório. Alternar PRs entre production, homologation e development deixa de baixar a divergência de novo a cada troca (no biud-frontend a aquisição ia de 100 a 807 s).
- Dívida técnica antiga numa linha que o PR não alterou deixa de reprovar quando a construção inteira (a chamada, o template, o bloco do supressor) fica fora da mudança. Se a construção encosta no trecho alterado, continua bloqueando. Quando a revisão repete essa mesma dívida como bloqueio, ela corrige o parecer na mesma conversa; sem correção, nada é publicado e o motivo fica no card.
- O pedido de mudanças já resolvido é retirado mesmo quando a verificação teve divergência entre passadas longe dele. A divergência no ponto de um pedido dito resolvido continua segurando a retirada.
- A herança de dívida da production confere a production, a base e o head por SHA, e recusa rebaixar quando a evidência cita um arquivo que a base mudou. A citação vale pelo caminho inteiro: o próprio arquivo do achado, ou um homônimo em outra pasta, não segura mais o rebaixamento. O prefixo `a/` ou `b/` só é descartado no cabeçalho de diff (`--- a/`, `+++ b/`, `diff --git`); fora dele, `a/package.json` é o arquivo da pasta `a`, não o `package.json` da raiz. Caminho escrito com barra invertida, no estilo do Windows, conta como o mesmo arquivo.
- Resposta do autor do PR deixa de contar como objeção nova e de descartar a aprovação. Um review que chega durante a análise pode ser lido pela revisão e incorporado com o recibo do conteúdo; edição posterior continua descartando.
- A ausência de uso fora do diff só é herdada com a árvore do repositório idêntica, e import visto no mapa do head contradiz a declaração.
- Arquivo protegido do PR (`.env*`, credencial, chave) chega à revisão só como cópia redigida, num nome que a regra de bloqueio de leitura das suas configurações do Claude não barra, e só conta como lido quando o Farol vê a sessão lendo essa cópia. Declarar o arquivo como lido ou herdado não basta. A sessão também fica proibida de buscar o patch cru por outro caminho (`gh pr diff`, `/files`, diff pedido por cabeçalho), e isso vale para a revisão aberta no terminal, que agora recebe o mesmo escopo, com o diff de cada arquivo.
- Arquivo binário, patch cortado pelo GitHub e arquivo protegido sem cópia disponível passam a aparecer como lacuna de cobertura, em vez de contar como lidos. Ler o aviso de conteúdo indisponível não vale como leitura. Renomear sem mudar nenhuma linha não conta como lacuna.

### Correções

- A pendência de recuperação da prova tem saída: a tentativa só conta quando a rodada conclui, a revisão que você manda conta como qualquer rodada, e cada commit tem um teto de rodadas automáticas. Depois do teto, revisar de novo por clique roda só a rodada pedida, sem rearmar a recuperação automática no mesmo commit.
- A recuperação pausada por algo que só você desfaz (automação desligada, conta silenciada, login, orçamento, label retirada) aparece em "Precisa de você", no contador e no ícone, com um aviso só. O card do PR não duplica quando uma revisão nova chega sobre a pendente.
- Material da análise técnica de uma sessão que morreu antes de decidir (`in-use`, `preparing` ou com Git pendente) ficava para sempre. Agora sai com a mesma prova das leases: dono encerrado, consumidores encerrados e nenhum Git vivo nascido depois. Em 06/11/2026 eram 15.
- Pastas antigas de material sem registro, com mais de 7 dias e que nenhuma lease cita, passam a ser removidas, com evidência em `technical-review/legacy-removals.json` e no log. Em 06/11/2026 eram 237, com ~850 mil arquivos.
- A limpeza deixou de gastar o ciclo relendo registros já removidos; material liberado é visto em poucos ciclos, e não em até ~34 min.
- O mesmo PR não abre duas revisões neste aparelho, contando a sessão de terminal, inclusive com dois cliques simultâneos. Se o aviso de fim da janela do terminal se perde, o cartão dela oferece **Liberar PR**: o PR volta a poder ser revisado, e a janela, que não é fechada, perde a permissão de publicar a revisão pelo Farol.
- A autoanálise volta a ser recusada quando há revisão comum do mesmo PR na fila, como antes.
- O Refazer de recibo órfão recusa sem apagar nada quando há revisão do mesmo PR em curso no aparelho.
- A troca de regras não antecipa o recuo da recuperação já agendado.
- A janela que cai se recupera sem rejeição não tratada, e a saída limpa do processo não é registrada como queda.

## v2.78.41

O Panorama e os Meus PRs de outros aparelhos aparecem só no aparelho admin.

### Correções

- As linhas do Panorama e dos Meus PRs vindas de outros aparelhos (com o chip "só leitura") e as faixas "desatualizada" dessas listas aparecem só no aparelho admin, que é quem acompanha o conjunto. Nos outros aparelhos, as duas abas mostram só os PRs do próprio aparelho, e a contagem deixa de somar os dos outros. A visão de cada aparelho em Radar > Aparelhos continua no admin, como antes. Se o aparelho passar a ser o admin, ou deixar de ser, a tela muda sozinha na leitura seguinte, sem reiniciar.

## v2.78.40

A revisão automática decide na primeira rodada e aproveita o que já foi lido em outro PR do mesmo repositório.

### Novidades

- A autoanálise dos meus PRs pode ser pedida, lida e listada por um agente, com credencial própria emitida no aparelho (`node tools/farol-parear.js --autoanalise`) e sem nenhuma escrita no GitHub. O comando `node tools/farol-autoanalise.js` faz as três coisas.

### Melhorias

- A revisão decide na primeira rodada. O que falta e não impede a decisão (leitura incompleta de algum arquivo, uso fora do diff não declarado, protocolo, divergência entre passadas) vira ressalva na hora, e a configuração da conta decide entre aprovar com ressalvas e esperar você. Acabou a segunda sessão no mesmo commit e o cartão "Recuperando a análise" para esses casos. Medido: cinco PRs foram mergeados enquanto esperavam essa segunda rodada, sem o Farol postar.
- Arquivo que já foi lido num PR do mesmo repositório, com o mesmo caminho, o mesmo conteúdo e o mesmo trecho alterado, não é relido em outro PR: a revisão só lê o que é novo e diz no pedido de onde veio cada leitura. Vale para réplicas e promoções que trazem o mesmo código. Uso fora do diff com chamador é conferido de novo no commit do PR novo, "sem uso fora do diff" é declarado de novo, e a avaliação técnica e o veredito são sempre do PR novo. Leitura de uma revisão que pediu mudanças ou deixou bloqueio em aberto não é aproveitada: o PR novo com o mesmo trecho relê o arquivo e reavalia o defeito.

### Correções

- A recuperação da análise que esperava concluir num commit já aprovado ou recusado por uma pessoa passa a ser encerrada sem postar, com o motivo no card. Antes, a revisão era segurada pela decisão da pessoa e o cartão ficava pendurado até o merge (7 horas num caso).
- Continuam impedindo a decisão e seguem na recuperação: análise incompleta, diff não medido, avaliação técnica ausente, violação técnica confirmada, achado não resolvido, a parte do card não entregue, commit não confirmado e CI.
- A aprovação que espera o CI ou o seu clique pede revisão nova se a declaração técnica do repositório ou a ferramenta técnica mudaram depois da revisão, em vez de sair com a avaliação antiga.

## v2.78.39

A revisão automática fica mais assertiva e gasta menos: deixa de repetir rodadas que não mudam nada, de reprovar por dívida antiga e de descartar aprovação por evento que não é objeção.

### Melhorias

- O uso fora do diff que a revisão já conferiu num arquivo que não mudou passa a valer na rodada seguinte, como a leitura já valia. A rodada complementar do mesmo commit também aproveita o que a anterior leu, em vez de começar do zero.
- Na re-revisão, o pedido à sessão lista os arquivos que não mudaram e ainda precisam dizer onde são usados fora do diff.
- Quando a janela do Farol cai, o log passa a dizer o motivo, o código de saída, a memória e há quanto tempo a página estava aberta, para a próxima queda ser diagnosticável.

### Correções

- Divergência entre passadas de verificação vira ressalva na hora, e a política da conta decide. Antes, o Farol relançava a revisão duas vezes no mesmo commit sem chance de resolver, porque outra passada não desfaz as anteriores; num PR isso se repetiu em 7 commits seguidos. Com outra prova faltando junto, o Farol continua indo atrás dela.
- Problema que a verificação técnica automática aponta numa linha fora do trecho alterado pelo PR deixa de reprovar o PR: vira ressalva de dívida anterior, com arquivo e linha. Problema no trecho alterado continua reprovando, assim como regra que vale para o arquivo inteiro e qualquer caso em que o Farol não consiga medir as linhas.
- No histórico de reviews, só uma objeção nova de uma pessoa descarta a aprovação já concluída. Review de ferramenta (como o Acrity) e aprovação de colega com comentários menores deixam de jogar fora a revisão. Medido: 6 de 7 descartes recentes eram desse tipo. Base nova e checks continuam sendo conferidos antes de postar.

## v2.78.38

O pedido de mudanças que eu postei sai quando o problema foi resolvido, também na última tentativa de revisão de um commit.

### Correções

- A revisão que fecha a análise na última tentativa permitida num commit, com tudo lido e nada pendente, passa a retirar o pedido de mudanças automático como qualquer outra rodada. Antes, ela mantinha o pedido mesmo provando a correção, e o PR ficava travado por mim. Quando a última tentativa deixa alguma lacuna como ressalva, o pedido continua de pé.

## v2.78.37

A label de revisão passa a valer como contrato, a reprovação automática fica proporcional à causa, e o Revisar tudo e os backmerges deixam de travar o que não deviam.

### Novidades

- A revisão automática mostra quem a pediu e quando.
- Tirar a label `<conta>:revisando` do PR encerra a revisão automática daquele PR, e ela só volta com commit novo, novo pedido ou clique.

### Melhorias

- A label de revisão só aparece quando a sessão realmente começou, e a label que ficou presa sem dono sai sozinha.
- PR em conflito com a base espera a resolução antes da revisão automática, sem gastar consultas ao GitHub enquanto o conflito durar.

### Correções

- A reprovação automática só sai por defeito provado no código ou no card. Conflito, CI que não rodou, dependência e arquivo fora do diff esperam ou ficam com você.
- Em backmerge da production, ponto que já estava em produção vira sugestão: é dívida herdada, não criada pelo PR. O que o próprio PR cria, como resolução de conflito e linha nova, continua podendo bloquear.
- O Revisar tudo deixa de relançar PR com aprovação ou recusa de uma pessoa no commit atual, ou cujo pedido de revisão saiu. O botão Revisar de um PR específico continua valendo.
- O mesmo PR não abre mais duas revisões ao mesmo tempo.
- Instância de teste fora da pasta padrão não escreve no GitHub sem permissão explícita.

## v2.78.36

O Farol deixa de reanalisar PR já decidido e confere o pedido de revisão na hora de começar.

### Correções

- PR com aprovação ou recusa de uma pessoa no commit atual não é mais reanalisado sozinho. O botão Revisar continua valendo. Decisão só do Acrity não conta.
- Se o seu pedido de mudanças ainda está aberto de um commit anterior, a revisão roda mesmo com uma aprovação de outra pessoa, para poder retirá-lo.
- Se uma pessoa decidir enquanto a aprovação espera o CI, a aprovação automática não sai.
- Se o autor tirar o pedido de revisão enquanto o PR espera na fila, a revisão não começa. O mesmo vale para pedido feito só a um time.

## v2.78.35

O pedido de mudanças que o Farol postou agora sai sozinho quando o problema foi resolvido, e isso não aprova o PR.

### Correções

- Quando a re-revisão comprova que os pontos pedidos foram resolvidos e o CI fecha verde no commit, o Farol retira o próprio pedido de mudanças, citando o commit. Antes ele ficava lá até sair uma aprovação.
- O pedido feito por CI vermelho sai sozinho se o check ficar verde no mesmo commit.
- Retirar não é aprovar: a aprovação continua dependendo dos mesmos gates e da política da conta. Com a conta em "espera você", sai só a retirada.
- Pedido de mudanças feito à mão e o de outros revisores ficam. Se houver dúvida sobre quem fez o pedido, ele fica.

## v2.78.34

Reprovação só com sentido técnico palpável, sem afrouxar o que protege comportamento e segurança, e cache que se recupera sozinho depois de reinício ou de disco no limite.

### Melhorias

- Regra de organização, como responsabilidade de arquivo, ternário aninhado, alias de import e lugar de um helper, não reprova mais o PR sozinha: vira sugestão. Quando ela causa defeito de verdade, a revisão aponta o cenário e o bloqueio continua.
- Segurança, validação de entrada, isolamento, rastro de falha, prova de comportamento, supressão, regra de negócio duplicada, dívida agravada e qualquer regra nova do catálogo continuam bloqueando.
- A revisão confere os casos irmãos de cada bloqueio na mesma rodada e avisa quando um achado já estava no commit anterior.
- O texto público fala do código, sem narrar o que a revisão rodou ou deixou de rodar.
- O card deixa de repetir "Critérios técnicos comprovados" quando o veredito já diz isso; o bloco só aparece quando informa algo a mais.
- A revisão passa a ler a conversa do PR depois de formar opinião sobre o código: thread aberta com defeito real é adotada sem comentário repetido, e thread resolvida não prova nada por si só.
- A verificação empírica procura primeiro o que derrubaria a afirmação, em vez de confirmar lendo só a linha citada.
- O Jira não segue mais redirecionamento para outro host, e um arquivo de PR com caminho de controle do git nunca é gravado no disco da análise.

### Correções

- Status de CI externo ainda rodando não é mais lido como falha: a conta que reprova sozinha não publica que o check está falhando quando ele só não terminou.
- Notebook fechado ou app parado não liberam mais de uma vez a revisão dos PRs que um colega está revisando: a validade da label pausa enquanto ninguém a observa.
- Chave privada em qualquer embalagem (string concatenada, JSON, comentário por linha, diff, RSA cifrada e PGP), tokens da AWS, do Slack e da Atlassian são mascarados em log e na fonte lida pela revisão, e o review que os trouxer não é postado.
- Trava do git deixada por reinício no meio de uma gravação é removida sozinha depois do prazo, em vez de prender o repositório na análise técnica.
- Repositórios parados que somam o teto do cache liberam espaço para os outros, do uso mais antigo para o mais novo, e só quando isso resolve.

## v2.78.33

Medições de bastidor para decidir próximas melhorias, sem mudar nenhuma revisão.

### Melhorias

- Registro local de leitura de credenciais do home durante a revisão e de divergência na cobertura por trecho, em arquivo próprio, sem afetar aprovação, postagem nem Diagnóstico.

## v2.78.32

O Farol recusa postar texto com credencial, e o git da revisão deixa de herdar a configuração da máquina.

### Correções

- Review com credencial reconhecida no texto público não é postado: vai para você com o motivo, sem repetir o valor.
- O git da fonte de revisão roda isolado da configuração global e de sistema, sem LFS nem submódulo, e só com HTTPS. Proxy e CA declarados no `~/.gitconfig` continuam valendo.

## v2.78.31

Reinício da máquina no meio de uma atualização não deixa mais o Farol sem abrir, e instalar de novo conserta o que estiver danificado.

### Correções

- A atualização no Windows e no Ubuntu prepara o app numa pasta nova, confere o conteúdo com o pacote, grava no disco e só então troca. Se a máquina reiniciar durante a cópia, a versão anterior continua no lugar, e a troca interrompida se resolve na instalação seguinte.
- Instalar de novo substitui todos os arquivos. Antes, um arquivo danificado com o mesmo tamanho e a mesma data continuava no lugar, com a instalação terminando como sucesso.
- No Windows, a instalação só se declara concluída com o conteúdo igual ao do pacote. Se a cópia falhar, o app fica como estava e o erro aparece.
- No macOS e no servidor hospedado, os dados vão para o disco antes da troca, e o hospedado também confere o conteúdo com o pacote e limpa sobra de troca interrompida.

## v2.78.30

O card só promete conclusão automática quando outra tentativa pode resolver.

### Correções

- PR com arquivo protegido que a revisão não pode ler vai direto para a pessoa, com o motivo, em vez de repetir tentativas que nunca concluiriam.
- Com a revisão automática da conta desligada, ou outra pausa, o card e o aviso dizem o que falta, sem "concluo sozinho".
- A falha da verificação técnica deixa de afirmar nova tentativa. O card mostra quando ela existe.

## v2.78.29

O cache de código deixa de travar análises por acúmulo: o Farol compacta o repositório antes de adiar ou descartar.

### Correções

- Repositórios analisados muitas vezes acumulavam arquivos até o limite do cache, e as análises paravam em "Materialização adiada". Agora o Farol compacta sozinho quando há fragmentação ou o limite é atingido. No caso medido, o cache caiu de 1,5 GB para 186 MB em 4 segundos.
- Com o limite atingido, compactar vem antes de descartar o cache, que custava buscar todo o histórico de novo.

## v2.78.28

Interface mais clara e mais segura nos atalhos que postam, e a base dos apps nativos entra no código, ainda sem nada nativo publicado.

### Melhorias

- As teclas A e C pedem confirmação antes de postar, e A, M e C respeitam o botão desligado do card.
- Mudar a política da conta mostra um aviso com **Desfazer**.
- A aba que está desligada avisa e volta para o Radar, e a paleta de comandos troca a sub-aba do Radar.
- A fila vazia diz quantos PRs ficaram fora por serem anteriores à primeira checagem.
- O Consumo traz o orçamento no topo, estado vazio na tabela e guarda o período na URL.
- Em Sistema, a Visão geral abre pelos checks de saúde, e Aparelhos e Grupos somem com a sincronização desligada.
- Rótulos e títulos do app e do Diagnóstico trocam o jargão interno por nomes de produto, com um nome só para cada conceito.
- No tema claro, o link do PR e o selo "sua revisão" ficam legíveis. No celular, as abas aparecem inteiras em 768 px e os alvos do Panorama têm 40 px.

### Correções

- Só conta como anterior à primeira checagem o PR criado antes dela e não revisado por você.
- Mensagem de log desconhecida volta a contar no Diagnóstico, sem ser tratada como falha.
- A primeira checagem com a fila vazia não mostra mais o aviso de "0 PRs".

## v2.78.27

PR que altera arquivo de ambiente agora é revisado e aprovado pelo fluxo normal, sem expor credencial.

### Correções

- Arquivo `.env*` deixou de travar a cobertura. A sessão recebe só as linhas alteradas, sem contexto e sem comentários, e o valor aparece apenas quando é vazio, booleano, número curto em chave de medida ou a origem de uma URL.
- Valor oculto segura a aprovação automática e vai para a pessoa com o motivo, salvo quando o autor tem o papel Tech Lead. Patch truncado pelo GitHub e caminho protegido que a revisão não leu vão sempre para a pessoa.
- O caminho de reserva da autoanálise não grava mais em disco o patch de arquivo protegido, nem de arquivo renomeado a partir de um, nem conteúdo com segredo reconhecido.
- `prod.env` e `env.production` passam a ser tratados como arquivo de ambiente. Antes o patch deles ia cru para a sessão.

## v2.78.26

As autoanálises permanecem disponíveis enquanto o PR continua aberto, mesmo quando ele pertence a outro autor.

### Correções

- Ausência na lista de PRs de minha autoria não apaga mais uma autoanálise solicitada manualmente. Antes de remover o relatório, o Farol confirma diretamente no GitHub que o PR foi fechado ou integrado.
- Falha de consulta preserva o relatório e seu histórico. Um resultado novo que chega durante a conferência também é preservado.

## v2.78.25

Menos alarme falso no log e no Diagnóstico, e mais pistas quando uma análise volta vazia ou é recusada pelo modelo.

### Correções

- Aparelho que saiu da frota sem ser aposentado (versão antiga, sem aparecer há dias) não trava mais a memória de rodadas de toda revisão. A conferência passa a considerar só quem foi visto nas últimas 24 horas, como as outras regras do compartilhamento. Era a origem de mais da metade das linhas do log.

### Melhorias

- A recusa da política de uso do modelo ganhou classificação própria no Diagnóstico, com a ação certa (rodar com outro modelo ou provedor), em vez de "falha não classificada".
- Quando o Codex fecha o turno sem mensagem final, o log registra os tipos de item do turno e os tokens de saída, sem conteúdo, para a próxima autoanálise vazia ter causa diagnosticável.

## v2.78.24

PR com defeito confirmado é reprovado pela política mesmo quando parte da análise ficou inconclusiva, e as ferramentas de manutenção da Visão geral vão para o fim da página.

### Correções

- Uma revisão que confirmou defeito no PR, mas deixou outra avaliação inconclusiva, parava em "Precisa de você" mesmo com a conta configurada para reprovar sozinha: o defeito não arma a recuperação automática e a análise incompleta não deixava reprovar. Agora o defeito confirmado basta para pedir mudanças pela política da conta. Aprovar continua exigindo a análise completa.

### Melhorias

- Em Sistema > Visão geral, "Configuração e retomada", "Tags de revisão no GitHub" e "Preferências entre instalações" vão para o fim da página; o topo fica com a atualização e a saúde do ambiente.

## v2.78.23

Revisões que marcavam o PR como em revisão sem estar revisando deixam de ficar presas, revisões grandes não caem mais no meio da reconferência, e PR mergeado durante a análise encerra a sessão.

### Correções

- Sessões que ficavam presas para sempre, com a label `<conta>:revisando` no PR e a atualização recusada por "análise em andamento", agora terminam. A consulta às fontes que a sessão roda pelo executável do Farol abria como aplicativo e nunca encerrava, segurando a saída da sessão. Ela passa a encerrar sozinha, com teto de tempo, e a sessão cujo processo já saiu é fechada mesmo que um processo filho ainda segure a saída.
- PR fechado sem merge também deixa de abrir revisão, como já acontecia com o mergeado.
- O Consumo passa a contar a resposta que o modelo ainda estava escrevendo quando a sessão do Claude morreu. Antes, uma reconferência cortada depois de minutos escrevendo entrava com algumas dezenas de tokens; agora entram a entrada real e a saída estimada pelo texto recebido, trocada pelo valor real quando a mensagem fecha.
- A reconferência de critérios, que pede de novo o resultado inteiro, não é mais interrompida enquanto o modelo escreve: a escrita conta como progresso para o prazo de cinco minutos sem atividade. Antes, um resultado longo era cortado no meio e a análise inteira se perdia.
- PR mergeado ou fechado enquanto a revisão roda encerra a sessão na próxima conferência, inclusive na revisão pedida por clique, e o PR sai da fila sem estacionar. Antes, a revisão seguia até o fim sem ter onde postar.

## v2.78.22

Claude e Codex passam a respeitar a mesma escolha de modelo por perfil de uso.

### Correções

- Escolher um modelo em um provedor sincroniza seu equivalente no outro. Sol volta para Opus para priorizar qualidade; a escolha explícita de Terra é preservada ao reiniciar.
- O Auto revisa com Opus no Claude e GPT-6.1 Sol no Codex, sem modo rápido, e eleva ambos para `xhigh` em repositórios críticos, caminhos sensíveis ou PRs muito grandes.
- A seleção acompanha o executor efetivo, inclusive quando a cadeia troca de provedor depois da preparação da revisão.

### Melhorias

- Catálogo atualizado com GPT-6 Astra, GPT-6.1 Sol, GPT-6.1 Terra e GPT-6 Luna. A equivalência é aproximada por perfil de uso; modelos anteriores continuam disponíveis para compatibilidade.

## v2.78.21

Seleção de Codex por autoanálise restrita, sem trocar a associação da conta.

### Melhorias

- O diagnóstico restrito registra contagens de respostas da ferramenta e sinais fechados de falha, sem guardar stderr. Ausência de resposta não prova indisponibilidade.
- Uma rota específica aceita um perfil Codex já configurado somente para aquela execução restrita. A resposta confirma a seleção; versões anteriores recusam a rota sem iniciar outro provedor.
- Perfil ausente, incompatível ou removido enquanto espera é recusado sem fallback. Reservas, orçamento do perfil escolhido e coordenação entre aparelhos continuam protegendo a execução.

### Correções

- Codex deixa de aceitar resultado como sucesso quando o processo termina com erro ou sem código de saída confirmado, preservando o consumo medido.

## v2.78.20

O confete da análise impecável volta a sair da tela sozinho.

### Correções

- **O confete ficava na tela para sempre.** Quando uma autoanálise terminava sem nenhum apontamento, os confetes caíam e não paravam mais: a festa misturava a hora do sistema com o relógio da página e achava que ainda faltavam décadas. Agora ela dura os quatro segundos de sempre e sai, inclusive se a hora do computador for ajustada no meio (sincronização automática ou troca manual).
- **O gate de pré-push não rodava fora do Windows.** O `tools/hooks/pre-push` estava versionado sem permissão de execução, e no Linux e no macOS o git ignorava o hook e deixava o push sair sem check, lint, suíte e eng. Agora ele roda nos três sistemas, e um teste reprova qualquer hook versionado sem essa permissão.

## v2.78.19

Preparação das fontes restritas evita varreduras de quota por blob.

### Correções

- Autoanálises restritas reutilizam blobs já existentes, mas não gravam novos blobs no cache compartilhado. Textos já projetados ficam em um cache temporário de até 32 MiB por execução, sem conteúdo bruto ou base64.
- Caminho, commit, modo e política de template permanecem separados ao reutilizar conteúdo. Cancelamento também recusa leituras atendidas em memória.
- O mapa de igualdade dos valores ocultos tem limites próprios e recusa crescimento excessivo sem descartar identidades anteriores. Quotas persistentes, concorrência, prazos e gates de aprovação permanecem os mesmos.

## v2.78.18

Autoanálises restritas recebem representações verificáveis com valores ocultos.

### Correções

- Tokens sintéticos reconhecidos nas fixtures deixam de exigir a recusa do arquivo inteiro: o modo restrito oculta os valores antes de entregá-los ou persistir a representação, sem abrir o fluxo normal de fontes sensíveis.
- A falta de um patch completo permite comparar projeções das versões verificadas M/H, com origem e limitações explícitas. Links, binários, caminhos protegidos e versões não comprovadas continuam recusados.
- Templates públicos mostram somente chaves; valores e comentários permanecem ocultos. Contraprovas em arquivos com partes ocultas ficam inconclusivas por decisão do aplicativo, e o relatório distingue leitura da representação de leitura dos valores originais.
- O índice sintático compartilhado não é reutilizado nessas execuções. A configuração do perfil, os checks e as aprovações exigidas continuam preservados.

## v2.78.17

Parecer publicado encerra a revisão automática daquele commit.

### Correções

- Um novo pedido de review no GitHub deixa de desconsiderar a aprovação ou reprovação anterior da mesma conta no mesmo head. Comentários e alterações de tags também não reabrem essa revisão; outro commit permite uma nova análise automática. A revisão solicitada manualmente conserva seu caminho próprio.
- A consulta de reviews percorre todo o histórico paginado. A conferência final, o reenvio e a espera do CI respeitam também um parecer anterior de tipo diferente, sem publicar outra decisão automaticamente no mesmo head.
- Uma reprovação pelo CI obrigatório encerra a revisão daquele commit. Reexecutar o CI até ficar verde, sem outro commit, deixa de gerar uma aprovação automática por cima; esperas antigas com parecer confirmado também são encerradas.
- Quando a conferência encontra um head já decidido e uma tag residual da própria conta, a remoção entra na limpeza durável. Ela preserva sessões locais e a posse de outro aparelho antes de remover o marcador. Tags de outras contas continuam preservadas.
- Tentativas sem parecer publicado continuam sendo pendências; esta mudança não transforma falha de provedor, limite de uso ou análise inconclusiva em revisão concluída.

## v2.78.16

Autoanálise com execução restrita por solicitação, preservando as demais sessões.

### Correções

- A API local oferece uma rota específica para autoanálise restrita, que versões antigas recusam em vez de iniciar uma sessão sem isolamento. O modo fica na execução e não altera as preferências da conta.
- Claude e Codex recebem fontes fixadas em diretório exclusivo, sem tokens GitHub herdados, comandos shell ou acesso livre por MCP. Codex usa sandbox somente leitura e um servidor de fontes limitado ao snapshot; Claude limita as ferramentas a Read, Grep e Glob.
- Cobertura exige conferir o conteúdo retornado. Contraprovas de leitura não são apresentadas como testes executados, e evidência ausente, head alterado ou ferramenta fora do contrato impedem concluir a análise como comprovada.

O novo modo é solicitado pela API; as sessões existentes e o comportamento padrão não são reconfigurados. CI, aprovação humana e validação do produto continuam provas independentes.
## v2.78.15

Erros de fechamento voltam à própria sessão antes de reagendar uma revisão inteira.

### Correções

- O Farol confere a avaliação técnica antes de concluir a recuperação e devolve os campos inválidos à conversa, em vez de guardar somente uma falha genérica. As versões exigidas para cada avaliação são fornecidas pelo próprio avaliador.
- Uma pendência nova descoberta após o primeiro reparo permite uma segunda continuação na mesma sessão. Erro idêntico interrompe a repetição; o material de leitura permanece disponível até o fechamento. Nenhum reparo dispensa evidências ou libera aprovação inconclusiva.
- Pendências preservadas de versões anteriores retomam automaticamente pelo agendador, respeitando sessões ativas, pausas e limites da conta.

## v2.78.14

Recuperação da revisão continua o trabalho na mesma sessão antes de abrir outra rodada.

### Correções

- Respostas com critérios incompletos ou análise declarada incompleta ganham uma continuação dirigida na mesma conversa, limitada a uma por rodada. O resultado passa novamente pelos critérios, avaliação técnica, conferência do commit e gates de publicação. Pode concluir pela aprovação ou pelo pedido de mudanças conforme as evidências e a política da conta; não exige pular o PR para retomar.
- O Codex recebe instruções específicas para executar a revisão com suas próprias ferramentas, sem recorrer ao Claude ou depender do login de outro provedor. O protocolo conserva leitura, critérios e evidências, registrando quando a sessão principal fez o trabalho.
- Checkpoints emitidos pelo Codex passam a ser gravados no diário pelo engine, com o PR, commit e escopo da sessão, antes da leitura do resultado final. Continuações reutilizam a posse válida da mesma operação, sem disputar um novo lease, e recusam enviar a conversa anterior a outro perfil ou modelo.
- A instrução técnica esclarece que a cópia privada contém código, e que o Farol aplica a declaração e executa a avaliação. A sessão devolve as avaliações estruturadas, sem tentar executar uma auditoria sem configuração na cópia do PR.
- Recuperações interrompem a sessão após cinco minutos sem eventos de progresso, preservando cancelamento e o teto absoluto. Revisões comuns mantêm sua janela atual. As pendências específicas do resultado são conservadas para a próxima rodada, em vez de reaparecerem somente como erro genérico de coerência.
- Pendências de uma versão anterior da recuperação são retomadas uma vez com o fluxo atualizado, sem aguardar o intervalo antigo e sem interromper uma sessão que já esteja em andamento. Cancelamento, pausa da conta, orçamento e posse continuam sendo respeitados.
- A continuação mantém o vigia de mudanças ativo: um commit novo ou um parecer próprio já publicado encerra cedo o trabalho que perdeu validade, sem aguardar o teto da sessão nem publicar sobre código antigo.
- Falhas reais de login, cota ou rede durante a continuação seguem para a recuperação já existente com o perfil e a conversa usados. Uma resposta malformada conserva a análise anterior; falha de infraestrutura não fica escondida como simples falta de campos.
- O card esclarece que análise incompleta ainda não é aprovação nem reprovação. O botão de aprovação continua desabilitado nesse estado. Falhas persistentes de acesso ou configuração continuam exigindo restabelecer o pré-requisito; a recuperação não fabrica provas nem garante a conclusão de uma ferramenta indisponível.

## v2.78.13

Revisões orientadas a comunicar com clareza por que um ponto impede o merge.

### Correções

- A orientação de escrita distingue obrigações comprovadas de sugestões opcionais, tanto no corpo quanto nos comentários inline. Um bloqueio deve explicar o motivo, a evidência e o que falta para liberar o merge, em vez de soar apenas como "vale padronizar".
- Sugestões devem ser apresentadas como opcionais e não justificar um pedido de mudanças. O perfil do autor ajusta a explicação, preservando a classificação técnica. Convenções obrigatórias são descritas como exigências de conformidade, sem inventar falha funcional ou expor fontes privadas.

Esta correção orienta a geração do texto; a adequação semântica da redação continua dependendo da revisão do modelo. Revisões já publicadas não são reescritas.

## v2.78.12

Revisões preservam os critérios já comunicados ao autor e distinguem recomendação testada de hipótese.

### Correções

- Sugestões e apontamentos publicados passam a registrar identidade do comportamento, critério, fonte e escopo. Mudar a classificação ou a regra exige nova evidência e justificativa; omitir um ponto não significa resolvê-lo. Uma tentativa que não foi publicada não redefine esse compromisso. A comparação usa o diário de rodadas existente, preservando as resoluções mesmo quando houve tentativas intermediárias.
- Entre PRs do mesmo card confirmado no Jira, os critérios do mesmo comportamento também são confrontados, isolados por conta, repositório e site. Um PR relacionado não encerra pontos nem redefine o histórico do próprio PR.
- Uma recomendação só pode ser declarada validada com prova no commit atual de que corrige o defeito e preserva outro comportamento. Sem execução, permanece hipótese e deve ser apresentada assim ao autor; o defeito comprovado continua podendo impedir a aprovação.
- Decisões de produto ficam ligadas a trechos da descrição e dos comentários relidos no Jira configurado. Uma alegação no PR não comprova aceite, e autoria de comentário não comprova autoridade de produto. Quando a conclusão depende de decisão conflitante, leitura incompleta ou aceite não confirmado, o resultado não é publicado até a confirmação e nova revisão.
- A conferência alcança a publicação automática, o clique e o reenvio. Registros antigos continuam disponíveis sem receber classificações inventadas. Nesta etapa, a confirmação de quais critérios foram publicados usa o histórico local do executor; o diário de rodadas já existente continua sincronizado, mas não comprova a publicação feita por outro aparelho. A suficiência técnica das provas e a identificação de conflitos de produto continuam exigindo julgamento.

## v2.78.11

A análise técnica volta a rodar nos repositórios cuja declaração diz que não têm testes de ponta a ponta ou componentes.

### Correções

- A conferência das pastas da declaração técnica, nova na v2.78.9, tratava como inválido o campo que o repositório responde com "não tem" (por exemplo, sem testes de ponta a ponta). Quase todos os repositórios cadastrados respondem assim em algum campo, e os PRs deles passaram a ficar parados com "a declaração técnica cita pasta que não existe neste commit", sem defeito nenhum na declaração. Agora essa resposta é aceita, e os PRs que ficaram parados voltam a ser revisados sozinhos. Quando uma pasta declarada tem outro problema além de não existir (outra caixa, fora da raiz), o card diz qual.

## v2.78.10

A análise técnica deixa de parar em todos os repositórios quando o Farol encerra no meio de uma busca de código.

### Correções

- Quando o Farol fechava no meio de uma busca de código (por exemplo, numa atualização), o repositório ficava marcado com "Git em andamento" e a reserva de disco daquela busca ficava no livro, sem nenhum marcador que permitisse recuperar. Desde a v2.78.7 essa marca reserva até 2 GB de folga na quota de disco, e em 27/10/2026 isso fez toda revisão de todo repositório terminar com "Reserva global de disco insuficiente" até a remoção manual. Agora o Farol recupera sozinho a marca e a reserva quando o processo que as deixou já terminou e nenhum Git anterior continua em execução, com a mesma prova da recuperação que já existia. Marca e reserva de processo vivo, ou com algum Git iniciado depois dela ainda em execução, continuam valendo. Reservas gravadas por versões anteriores não registram o processo dono e só saem depois de reiniciar o computador.

## v2.78.9

A avaliação técnica deixa de falhar sem explicação quando a declaração do repositório cita uma pasta que não existe mais.

### Correções

- A declaração técnica de um repositório lista as pastas de teste, de código e de componentes. Quando uma delas deixava de existir no código, a verificação técnica recusava a declaração inteira, e o Farol mostrava só "a execução da verificação técnica não concluiu", tentava de novo duas vezes e no fim tratava como ressalva. Em 27/10/2026 um PR do biud-frontend apagou duas das 1206 pastas de teste declaradas, e toda revisão daquele repositório ficou sem análise técnica. Agora o Farol confere as pastas antes da verificação: o card diz quais pastas faltam, a revisão espera a declaração ser corrigida (sem novas tentativas inúteis nem ressalva genérica) e nunca transforma isso em pedido de mudanças no PR.

## v2.78.8

A análise técnica deixa de parar em todos os repositórios quando a trava da quota de disco fica para trás.

### Correções

- A trava que serializa a quota de disco entre os repositórios nascia vazia e só saía quando o Farol a apagava no fim de cada operação. Em 27/10/2026, às 13:18, o arquivo ficou para trás junto com a trava de escrita do cache do engine-ai, e a análise técnica de todos os repositórios deu "não rodou" por duas horas, inclusive depois de atualizar e reiniciar o Farol, até a remoção manual. Agora a trava nasce com o dono escrito e é retomada sozinha, com evidência, quando o próprio Farol a deixou para trás, quando o computador reiniciou depois dela ou quando o processo dono já terminou. Trava de processo vivo, ou sem prova de que o dono acabou, continua valendo.
- Apagar a trava no fim da operação tenta de novo quando o Windows recusa por instantes, e a recusa que persiste não derruba mais o resultado da operação.
- A falha ao liberar as fontes da análise técnica passa a registrar o código da causa no log, em vez de só dizer que ficou pendente.

## v2.78.7

Uma busca de código travada num repositório deixa de parar a análise técnica dos outros.

### Correções

- Quando a busca do código de um repositório era interrompida sem confirmação do fim do Git, o Farol adiava a preparação de todos os repositórios até a recuperação. Em 26 e 27/10/2026, uma trava no biud-frontend fez a análise técnica falhar em oito repositórios e cada PR voltar para novas rodadas. Agora só o repositório afetado espera; os outros seguem, com a quota de disco descontando com folga o que o processo interrompido ainda pode gravar.

## v2.78.6

A análise técnica de repositórios grandes deixa de travar por tempo esgotado na busca do código.

### Correções

- A busca do código para a análise técnica baixava o histórico inteiro do repositório a cada revisão, porque o cache não guardava nenhuma referência entre uma revisão e outra. Em repositórios grandes isso passava do limite de 2 minutos, a busca era interrompida e o cache travava. O cache agora mantém as referências do último código preparado, e a busca seguinte traz só o que falta (de 179 MB e 153 s para 7,7 MB e 7 s no caso medido). A primeira busca de um cache vazio, que ainda precisa trazer tudo, ganhou limite próprio de 10 minutos.
- Quando uma busca é interrompida por tempo esgotado, o cache se recupera sem precisar reiniciar o Farol, assim que nenhum processo Git anterior à interrupção continua em execução. Material em uso e Git ainda ativo mantêm o bloqueio.

## v2.78.5

Revisões voltam a preparar o código quando o Farol encerrou no meio de uma operação Git sem o computador reiniciar.

### Correções

- Uma operação Git interrompida deixava o cache do repositório bloqueado até o próximo reinício do sistema, e a análise técnica de todos os PRs daquele repositório parava em "Não foi possível preparar o código para análise". A recuperação agora também vale no mesmo boot quando o processo do Farol dono da operação terminou e nenhum processo Git iniciado antes da interrupção continua em execução.
- Processo dono ainda ativo, identidade desconhecida, Git anterior em execução ou consulta ao sistema indisponível mantêm o bloqueio. Arquivos parciais e sessões em andamento continuam preservados.

## v2.78.4

O botão Atualizar agora também prepara a troca do Electron, sem baixar o instalador à mão.

### Correções

- Quando o pacote leve exige outro Electron, o Farol baixa o instalador completo da mesma release e confere o SHA-256 antes de instalar. Downloads interrompidos ou inválidos preservam a instalação atual.
- O Windows instala em segundo plano e reabre o Farol. No macOS, o pacote é preparado e o runtime validado antes de fechar o app; a publicação inclui Apple Silicon e Intel.
- O botão mostra que a atualização está sendo preparada. Sessões iniciadas durante o download continuam adiando a instalação até o Farol ficar ocioso.

## v2.78.3

Consumo mostra operações concluídas, tentativas e tokens com filtros e histórico detalhado.

**Melhorias**
- Reviews, autoanálises e outras operações têm contadores separados de execuções e novas tentativas. A conclusão técnica usa o resultado final registrado, sem afirmar que uma review foi publicada no GitHub.
- Filtros por período, conta, repositório, provedor, modelo principal e tipo permitem investigar o consumo. O histórico agrupa as tentativas da mesma operação e detalha os modelos participantes quando o provedor informa essa divisão.
- Tokens de entrada, saída e cache ficam separados. A modalidade de acesso é registrada na execução; registros antigos sem essa informação permanecem desconhecidos. Valores em dólares informados pelo CLI são referências de consumo, não cobranças confirmadas.
- A página mantém os controles de orçamento e os gráficos anteriores em detalhes avançados, com indicação do escopo de cada visão e adaptação a telas estreitas.
- A consulta reaproveita os registros locais e a consolidação existente entre aparelhos, sem iniciar análises, alterar a qualidade das reviews ou ampliar os dados enviados na sincronização.
- IDs curtos do histórico antigo não são usados para inferir conclusões ou retentativas, pois podiam se repetir após reiniciar. Atualizações periódicas renovam todos os indicadores, e trocar a fonte limpa filtros incompatíveis; a opção Hoje também vale para o consolidado avançado.

## v2.78.2

Reverificação imediata da versão do Claude Code e do aviso de atraso.

**Correções**
- Reverificar saúde relê a versão instalada e consulta o registro de versões antes de concluir. O aviso deixa de esperar o cache de seis horas e usa a mesma leitura do CLI exibida no diagnóstico.
- Uma consulta antiga não sobrescreve o resultado de uma reverificação mais recente. Falhas na comparação são informadas sem conservar um aviso de outra versão nem afirmar que o CLI está atualizado.
- As verificações automáticas mantêm o cache para a mesma versão; detectar outro executável instalado invalida a leitura anterior.

## v2.78.1

Recuperação de revisões bloqueadas por uma preparação Git interrompida antes de reiniciar o computador.

**Correções**
- Uma preparação Git anterior ao último reinício deixa de bloquear novas revisões quando seus arquivos já foram liberados e não há consumidores ativos.
- A recuperação mantém os arquivos parciais contabilizados no cache e preserva as sessões em andamento. Operações iniciadas desde o último reinício ou sem comprovação de término continuam protegidas.
- A consulta ao sistema operacional ocorre fora da trava global, permitindo que outras operações Git terminem enquanto a recuperação confere o reinício.
- Escritas de cache com tamanho conhecido deixam de receber a folga reservada a aquisições de crescimento desconhecido. Isso evita recusas indevidas sob I/O lento, mantendo a conferência dos bytes reais e dos limites de quota.

## v2.78.0

Controle manual das tags de revisão e recuperação mais confiável dos marcadores que ficaram no GitHub.

**Novidades**
- Sistema > Visão geral permite consultar um PR e remover individualmente qualquer marcador `conta:revisando`, com confirmação e indicação da conta usada. A ação remove a tag do PR, sem apagar sua definição no repositório nem cancelar a revisão ativa. A mesma sessão local respeita a remoção manual.

**Correções**
- A tentativa de inclusão da tag é registrada antes do envio ao GitHub. Se a resposta se perder depois da inclusão, o cancelamento ou a falha ainda conseguem limpar o marcador.
- Limpezas que falharam por rede ou token, inclusive após reinício, continuam pendentes até confirmação da remoção. Elas não são mais esquecidas depois de sete dias e comportam mais de uma conta no mesmo PR.
- A limpeza adiada respeita a posse entre aparelhos para não apagar a tag de uma revisão que começou depois. Um erro de acesso não é tratado como prova de que a tag deixou de existir.

## v2.77.10

Coerência entre os achados da revisão, o veredito e o texto publicado.

**Correções**
- Resultado estruturado sem defeito bloqueante não vira pedido de mudanças só porque uma ferramenta interna falhou. Sugestões e detalhes opcionais continuam separados dos impedimentos reais.
- Veredito ou texto contraditório volta para a recuperação da análise. Esgotar tentativas não libera a contradição, não inventa um defeito e não transforma a revisão em aprovação.
- A fronteira de publicação também recusa frases globais inequívocas de ausência de blockers no resumo introdutório de um pedido de mudanças. Citações, código e observações limitadas a uma área não são tratados como conclusão sobre o PR inteiro. Essa defesa textual reconhece casos conhecidos; a verificação estruturada continua sendo a principal.
- Uma contradição acompanhada de defeito real é recuperada preservando o defeito. Pedidos coerentes por defeito confirmado ou CI obrigatório vermelho continuam disponíveis. Voz e experimentos de otimização permanecem desligados por padrão.

## v2.77.9

Correções na atualização dos cards de revisão, na presença entre aparelhos e na transferência de preferências.

**Correções**
- Os cards de decisão e o histórico acompanham o início e o fim das sessões e as mudanças da fila de execução, sem depender de outro evento para atualizar o estado mostrado.
- Após uma falha, o relógio de andamento respeita a janela de cinco minutos entre tentativas de presença. A tentativa não conta como presença saudável; a checagem normal e as ações explícitas de conexão continuam disponíveis.
- A exportação/importação cobre as 45 preferências do Sistema. Valores iguais deixam de aparecer como diferenças, o intervalo de checagem é comparado corretamente e contas já coincidentes são preservadas. A prévia da cadeia mostra o conteúdo do arquivo e explica os ajustes dependentes. Arquivos antigos conservam somente as preferências que já continham; uma nova exportação inclui o conjunto completo.
- Voz e experimentos de navegação, leituras agrupadas e responsabilidades por lote continuam desligados por padrão. Os ensaios de tokens não qualificaram essas opções para ativação.

## v2.77.8

Correção da seleção de pistas no índice experimental de código, preservando seus limites e as verificações de qualidade.

**Correções**
- O mapa prioriza os arquivos alterados e os nomes anteriores quando atinge o limite de arquivos, em vez de deixá-los de fora pela ordem alfabética.
- A orientação distribui o espaço entre símbolos, dependências, arquivos e os dois commits. Uma lista longa deixa de eliminar todas as pistas de outra categoria; omissões continuam explícitas e metadados não concedem cobertura.
- Os experimentos continuam desligados por padrão. Esta correção não comprova economia de tokens nem qualidade preservada nas reviews do modelo. Voz permanece desligada por padrão.

## v2.77.7

Preparação de otimizações de review com avaliação explícita de qualidade, sem ativar mudanças não comprovadas.

**Melhorias**
- Ferramenta offline de desenvolvimento compara reviews contra falhas conhecidas, exige repetições independentes e recusa omissões, falsos positivos, evidência incompatível ou avaliação incompleta. Redução de tokens só permite considerar piloto depois dos critérios de qualidade; nunca ativa preferências automaticamente.
- Orientação sintática experimental reaproveita o mapa existente com símbolos e dependências candidatos ligados ao commit e à identidade das fontes. Patches, leituras e critérios anteriores permanecem disponíveis; metadados não concedem cobertura.
- Agendamento experimental orienta até quatro leituras independentes por mensagem. No stream Claude dessa variante, só há crédito de leitura após conferir o conteúdo retornado contra cada patch; erro, truncamento e lacunas continuam pendentes.
- Responsabilidades experimentais reaproveitam os lotes existentes e atribuem ao coordenador a investigação das interações entre lotes e fora do diff, além da verificação dos achados.
- Os três experimentos permanecem desligados por padrão, sem ativação pela interface. Não há economia de tokens ou melhoria da qualidade real comprovada para essas variantes. Modelo, esforço, regras de decisão e publicação permanecem iguais. Voz continua desligada por padrão.

## v2.77.6

A fila respeita a preferência de CI no início da sessão e recupera a análise com as lacunas completas.

**Correções**
- A preferência Esperar o CI antes de revisar é reconferida imediatamente antes de abrir cada sessão automática, inclusive retomadas, distribuição e reconferência técnica. Se os checks obrigatórios não estiverem verdes, a vaga é liberada e a análise anterior fica preservada, sem consumir tentativa de recuperação. O padrão desligado e o clique manual continuam como antes; as verificações de publicação permanecem obrigatórias.
- A recuperação conserva as listas completas de lacunas e de cobertura, incluindo os caminhos que antes eram cortados no resumo. O resumo visual continua compacto.
- Os cards distinguem recuperação agendada, espera por executor, espera de CI e análise efetivamente em execução. Decisões e histórico deixam de oferecer outra revisão do mesmo PR pela mesma conta enquanto há uma sessão ativa; os relatórios anteriores continuam acessíveis.
- A sincronização começa em paralelo à checagem inicial e renova a presença pelo relógio existente, mantendo a cadência de cinco minutos. A fila continua exigindo uma confirmação válida; falha de rede não fabrica presença nem dispensa os gates.
- Parar a sincronização enquanto uma confirmação está pendente impede a continuação tardia daquele relógio.
- A seção Analisando agora fica oculta quando só há pedidos esperando execução. Os pedidos continuam visíveis na fila, com o motivo da espera. Voz e seleção de contexto permanecem desligadas por padrão.

## v2.77.5

A revisão em andamento deixa de aparecer ao mesmo tempo na fila de espera.

**Correções**
- O Radar retira da fila o PR que já está sendo analisado pela mesma conta e ajusta os contadores de atenção e o botão Revisar tudo. Um pedido de outra conta continua visível.
- Ao terminar a sessão sem uma decisão, o PR pode voltar à fila; a correção não apaga pedidos nem interrompe revisões em andamento. Voz e seleção de contexto continuam desligadas por padrão.

## v2.77.4

Revisões com fontes reaproveitáveis, contexto opcional e interface mais estável, com Node 24 LTS no motor externo.

**Melhorias**
- Review e autoanálise compartilham fontes fixadas no head, base e merge-base do PR, com cache separado por conta e repositório. O reaproveitamento reconfere autorização e preserva materiais ainda utilizados.
- O mapa sintático de JS, TS, JSX e TSX ajuda a localizar consumidores, tipos e reexports. A seleção de contexto permanece desligada por padrão (`off`); `observe` apenas mede e `assist` acrescenta contexto candidato com limites, procedência e fallback. O código analisado não é executado e o mapa não comprova ausência de impacto nem substitui os gates de review.
- O cache gerenciado tem quota global configurável, por padrão 4 GiB, além do limite por escopo. Reservas coordenam aquisições simultâneas e monitoram crescimento; material ativo ou com término incerto é preservado. A contabilização é lógica e amostrada, com legados separados, e não garante um teto físico exato.
- Atualizações de tela são agrupadas e telas ocultas adiam a pintura, preservando foco, rascunhos e arquivos selecionados. O histórico de consumo reaproveita projeções com invalidação, e a memória de rodadas reduz repetição sem relaxar confirmação de persistência.
- Desenvolvimento, testes e execução externa do motor passam a exigir Node 24 LTS, de 24.22.1 até antes de 25. Atualize o runtime do serviço antes de aplicar esta versão em servidor que ainda usa Node 22. O desktop mantém o Node embarcado no Electron e a instalação offline dispensa Node externo. A ocorrência histórica do Node 22 continua sem causa determinada; retirar seu suporte não é uma correção do crash.

**Correções**
- Contenção transitória ao salvar registros do cache é tratada sem truncar o registro anterior. Falhas definitivas continuam visíveis, preservando os dados e a causa original mesmo se a limpeza também falhar.
- Electron 44.9.3 mitiga certificados TLS comprometidos, e o motor externo exige o patch de segurança Node 24.22.1. O lock atualiza Undici de download para 7.30.1. Limitação: o desktop ainda embarca Node 24.22.0/Undici 7.29.1, com o DoS de `fetch` GHSA-xjj6-f33q-929c pendente de correção upstream; atualizar o pacote npm não corrige esse componente interno.
- A liberação de materiais Git reconhece aliases do caminho no macOS e no Windows, remove apenas o registro correspondente e preserva a proteção do material se a limpeza falhar.
- Os controles de iniciar com o sistema respeitam a plataforma desde o primeiro estado recebido, mesmo com Sistema oculta ou um formulário focado. Leituras de manifestos e registros conferem limite, identidade e conteúdo pelo mesmo descritor de arquivo.
- Imports não resolvidos tornam o mapa incompleto e ampliam a investigação de consumidores, em vez de sinalizar uma completude que não foi demonstrada.
- Cancelamento ou interrupção de aquisição Git com descendente de término incerto mantém reservas e materiais protegidos contra limpeza. Falta de espaço adia trabalho novo sem apagar consumidores ativos.
- A voz permanece desligada por padrão. Esta entrega não promove ganhos de qualidade de review, economia total de tokens ou redução percentual de CPU que não foram medidos.

## v2.77.3

O consumo inclui os subagentes do Claude e separa o gasto novo nas retomadas, com medição mais clara quando faltam dados confiáveis.

**Correções**

- **Tokens dos subagentes entram na contagem.** Quando o CLI informa o total completo, o consumo inclui a árvore da revisão e atribui o uso aos modelos que participaram. O raciocínio informado não é somado outra vez à saída.
- **Retomadas não repetem o gasto anterior.** O cursor de consumo fica vinculado à conta, ao perfil e à sessão do provedor. O diário preserva essa identidade durante interrupções e o boot não deixa o parcial já registrado entrar novamente no próximo total.
- **Falha com custo zerado não vira cursor confiável.** Quando não é possível separar o gasto novo, o custo continua desconhecido. Os registros antigos são preservados.

- **Os padrões do time continuam visíveis ao reabrir Contas.** O texto salvo volta para a interface junto da configuração da conta.
- **A autoanálise pode ser reexecutada no mesmo commit por clique explícito.** Os relatórios anteriores ficam em histórico persistido, e uma falha preserva o último resultado. Somente a análise atual participa dos gates.
- **Merge e autoanálise respeitam a mesma posse entre aparelhos.** Nas operações coordenadas, o merge reconfere a posse e fixa o commit antes da escrita no GitHub; uma coordenação indisponível impede a operação.

**Melhorias**

- **Formato de saída pública única preparado para avaliação, desligado por padrão.** A investigação, os achados, as evidências, as ressalvas e os gates de publicação continuam necessários. A economia de tokens e a equivalência de julgamento ainda dependem de comparação em novas execuções; esta versão não reduz modelo ou esforço nem ativa o piloto pago.

## v2.77.2

Interface consistente nos fluxos de revisão, com menos sobreposições.

**Correções**
- Especialistas, auditorias, cotas, roteiro de configuração e preferências seguem os cartões, espaçamentos e controles do Farol, com detalhes técnicos recolhíveis e adaptação a telas estreitas.
- Intervenções ficam agrupadas e recolhidas no Radar, com as ações existentes, sem um aviso sobreposto por pendência.
- As opções de voz aparecem apenas quando ativadas; a voz continua desligada por padrão. Importar preferências não a ativa.
- O envio explícito de histórico mantém medição e confirmação, com ações e avisos no padrão visual existente. Custos de auditoria continuam distinguindo medido, estimado e indisponível.
- O texto do progresso da sessão usa a largura do cartão. Sem conclusão medida, a interface não apresenta uma barra de 0%.

## v2.77.1

Controle de review automático ou manual por organização e autor do PR, preservando as configurações existentes.

**Melhorias**
- Em Sistema > Contas, escolha o modo de revisão de cada organização e crie exceções para autores dentro dela. A regra do autor tem prioridade sobre a organização; sem regra nova, permanece a configuração atual da conta.
- Remover uma regra restaura a herança da organização ou da conta. As opções de aprovar e pedir mudanças continuam independentes e não são alteradas.

**Correções**
- A escolha de revisão manual também vale para PRs encontrados fora das organizações do panorama, retentativas e novas rodadas após push. Revisar por clique continua disponível.
- Se a regra mudar enquanto o PR espera uma vaga ou uma consulta, o início automático é reconferido e o PR permanece visível para revisão manual. Sessões já iniciadas não são interrompidas.


## v2.77.0

Revisões com cobertura verificável e memória entre rodadas, especialistas por repositório e auditorias independentes, com mais clareza sobre filas e limites dos provedores.

**Novidades**
- Especialistas por repositório usam fontes identificadas e verificam quando elas mudaram. Lições dependem de curadoria humana para entrar em uso; uma revisão não altera sozinha as regras do time.
- Auditorias independentes comparam duas análises antes de mostrar a conclusão anterior, permitem avaliação humana e amostragem por risco com orçamento explícito. Não publicam reviews nem promovem lições automaticamente.
- A memória entre rodadas preserva achados e evidências em registros imutáveis, distinguindo análise concluída de publicação confirmada no GitHub.

**Melhorias**
- A cobertura usa o inventário completo e paginado do diff, vinculado à base e ao commit revisado. O modo de observação permite acompanhar a cobertura antes de optar pela exigência adicional.
- Intervenções agrupam pendências acionáveis e evitam avisos repetidos. A voz é opcional e permanece desligada por padrão; importar preferências não a ativa.
- A cota do Antigravity considera conta, atualização da leitura e janelas de consumo. Reservas são configuráveis; provedores sem medição confiável aparecem sem percentual inventado. A observação de recursos não encerra revisões em andamento.
- Filas podem ser agrupadas e recolhidas, o progresso mostra fatos da execução e a configuração pode ser retomada. A importação de preferências oferece prévia e seleção, sem transportar credenciais ou políticas de revisão.

**Correções**
- Rodadas anteriores ao compartilhamento entram no envio explícito do histórico, com tamanho cifrado medido e confirmação do conteúdo. O envio confirmado continua reconhecido após reiniciar.
- A revisão ignora contratos internos fornecidos pelo modelo e valida os achados declarados. Pedidos de mudança em PR próprio preservam seu significado ao serem publicados como comentário.
- Auditorias recebem o inventário real da revisão e recuperam o bloqueio deixado por um processo comprovadamente encerrado, preservando exclusão entre executores. Apenas a auditoria ativa aparece como em execução.
- Auditorias preservam a grafia da conta configurada ao consultar credenciais, fontes e perfis. Suspeitas independentes sem prova suficiente podem ser concluídas como inconclusivas, sem perder a resposta obrigatória aos achados originais.
- Falha ao gravar a memória remota continua visível e bloqueia a publicação quando essa garantia é exigida, mesmo que a consulta seguinte devolva uma lista vazia.
- Após trocar o perfil do Antigravity por falta de cota, o consumo é atribuído somente ao perfil que efetivamente executou a revisão.
- A leitura de regras identifica ciclos ancestrais alcançáveis; caminhos e arquivos temporários recebem validações adicionais de segurança.

## v2.76.8

A fila explica por que uma revisão espera, e configurações de ferramentas não geram uma exigência indevida de chamadores.

**Melhorias**
- Cada revisão na fila local mostra sua posição de entrada e o motivo observado pelo agendador, com a ocupação e o limite quando disponíveis. A ordem de execução continua respeitando o rodízio entre organizações e as vagas de cada conta.
- A espera distingue limite por conta, limite do aparelho, falta de vaga, memória insuficiente, provedor indisponível, presença desatualizada e limite compartilhado não verificável. Quando o motivo ainda não foi confirmado, a tela informa isso.

**Correções**
- Arquivos convencionais de configuração de ferramentas, como `eslint.config.mjs`, não exigem prova de chamadores fora do diff. A leitura desses arquivos no diff e os demais gates de aprovação continuam obrigatórios; configurações de runtime da aplicação continuam exigindo alcance.
- Esperas antigas são reavaliadas sob a nova versão das regras de evidência, evitando manter o bloqueio retirado por esta correção.

## v2.76.7

O orçamento do perfil deixa claro que vazio e 0 são coisas opostas.

**Melhorias**
- Os campos de teto dizem "vazio = sem teto", e uma linha abaixo explica que 0 pausa a revisão automática do perfil (o clique manual continua valendo).
- Com teto 0 valendo hoje, a linha do gasto diz "teto 0: revisão automática pausada" em vez de só mostrar US$ 0.00, e diz de onde vem o 0 quando ele é do dia da semana ou de uma data.

**Correções**
- O botão Revisar funciona com o orçamento do perfil estourado. Antes, o PR estacionado por orçamento estacionava de novo a cada clique enquanto o teto seguisse estourado.

## v2.76.6

Silenciar uma conta deixa o trabalho em andamento terminar.

**Correções**
- Revisões já iniciadas continuam até a postagem pela conta original quando ela é silenciada. Novas sessões ficam bloqueadas, e itens ainda não iniciados voltam à fila visível.
- Resultados produzidos nessa sessão podem concluir depois do CI ou de uma falha de postagem, restritos à mesma conta e ao mesmo commit. As demais verificações de publicação continuam valendo.

## v2.76.5

Revisões longas continuam enquanto houver progresso, com recuperação preservada nos três provedores.

### Correções

- Claude Code, Codex e Antigravity deixam de interromper trabalho ativo aos 30 minutos: agora param após 30 minutos sem progresso ou no teto absoluto de duas horas. Ruído de saída e tentativas de reconexão não renovam o prazo.
- Timeouts do Codex e do Antigravity preservam o identificador da conversa para a retomada automática, evitando recomeçar a leitura por perda dessa referência.
- O sinal de revisão em andamento acompanha o novo teto, para outro executor não tratar uma revisão longa como abandonada antes da hora.
- Uma consulta recente e com a conta confirmada do Antigravity libera o bloqueio antigo quando a cota volta antes do reset previsto. Leituras antigas, sem identidade ou de outra conta não liberam o perfil.

## v2.76.4

- A leitura de cota do Antigravity registra a consulta em andamento antes de resolver a cadeia de perfis, evitando recursão, consultas duplicadas e esgotamento de processos na hospedagem.
- Falhas temporárias de criação de processo (`spawn EAGAIN`) voltam à fila de tentativas automáticas, sem serem confundidas com login expirado ou cota esgotada.

## v2.76.3

O login do Antigravity pela tela funciona no Linux, e o Farol atrás de um login (como o portão do Google no servidor) não manda mais parear o navegador quando a sessão desse login vence.

### Correções

- O login do Antigravity pela tela funciona no Linux da hospedagem: o CLI recebe um terminal, sem eco do código de autorização nem transcrição em disco. Cancelar o login encerra também o CLI; códigos recusados continuam sendo tratados como falha.
- Quando quem está na frente do Farol recusa a conexão por login vencido, a página recarrega e leva ao login dele, em vez de mostrar "a credencial deste navegador expirou ou foi revogada" e pedir um pareamento que não resolve. A recusa do próprio Farol continua levando ao pareamento.
- As notas da v2.76.1 e da v2.76.2 foram acertadas: a correção da reinstalação no macOS saiu na v2.76.2.

## v2.76.2

Login expirado também aciona o fallback das revisões para o próximo perfil disponível, e a reinstalação no macOS não deixa mais a instalação anterior inutilizada quando uma etapa falha.

### Correções

- Quando o provedor recusa a revisão por OAuth expirado, o Farol sinaliza o perfil como sem login e continua automaticamente no próximo perfil ligado e disponível da ordem de uso, inclusive de outro provedor.
- A troca começa uma sessão nova, sem reutilizar a sessão do perfil anterior. Sem alternativa válida, a revisão para com o erro de autenticação, sem repetir indefinidamente.
- Contas com perfil próprio continuam usando somente esse perfil. Renovar a credencial ou concluir uma sessão com sucesso devolve o perfil à prioridade original. Cota externa e login expirado permanecem estados distintos; não existe teto diário interno de reviews.
- A reinstalação macOS prepara código, runtime, protocolo e bundle antes de substituir a versão instalada. Falhas na troca ou no registro restauram a instalação anterior, preservando configuração, histórico e prompts pessoais.

## v2.76.1

Revisões sem teto diário interno de quantidade, incluindo a reserva entre aparelhos.

### Correções

- Removidos o teto residual de rodadas por PR/dia e a espera até amanhã. Registros antigos desse limite não seguram a fila. A coordenação continua protegendo contra revisão duplicada entre aparelhos.
- Testes de sessão usam o Git Bash no Windows, sem confundir o Bash do WSL com um shell que aceita os caminhos e as variáveis do aplicativo.
- Limites externos da assinatura do provedor e orçamentos configurados continuam sendo informados separadamente.

## v2.76.0

O Antigravity (agy) entra como provedor de revisão: contas Google com o plano do Antigravity podem pagar as revisões antes do Claude, na ordem de uso de Plano e chaves.

### Novidades

- Em Sistema > Plano e chaves, adicione perfis do tipo Antigravity, um por conta Google, e faça o login de cada um pela própria tela (vale também no Farol em servidor). Cada conta fica numa pasta própria, então duas contas rodam lado a lado sem relogar.
- O Farol lê a cota de cada conta antes de abrir a revisão, sem gastar nada. Conta esgotada fica fora até a hora em que a cota volta, e a revisão segue no próximo perfil da ordem de uso; quando a cota renova, a conta volta a ser usada sozinha.
- A revisão no Antigravity usa o Gemini 3.8 Flash (High), sem subagente, a configuração que acertou o veredito nas medições. O modelo e o esforço do provedor ficam em Plano e chaves.
- A cota de cada perfil aparece ao vivo, por grupo de modelos, com a hora do reset. O Farol confere se a conta que entrou é a esperada e para com o motivo dito se não for.

## v2.75.1

Os endereços do Farol viram caminhos de página, sem o `/#/`, e a instância de teste não nasce mais revisando sozinha.

### Melhorias

- O endereço de cada tela é um caminho de página: `https://farol.usealways.com/#/radar/pra-mim` passa a ser `https://farol.usealways.com/radar/pra-mim`. Link antigo com `#/` (favorito, notificação) continua funcionando e é trocado pelo caminho novo na entrada. Recarregar ou abrir direto um endereço profundo leva à mesma tela.

### Correções

- Um Farol novo configurado com `"autoReview": false` no arquivo de configuração, como o guia ensina para testar, nascia com a conta revisando e aprovando sozinha. Agora a chave escrita no arquivo vale para a conta detectada. Instalações que já tinham conta não mudam.

## v2.75.0

Várias assinaturas em ordem de prioridade: quando a principal chega ao limite do plano, o Farol segue para a próxima sozinho e volta à principal depois do reset.

### Novidades

- Em Sistema > Plano e chaves, a ordem de uso: suba, desça, ligue e desligue cada perfil (assinatura do Claude, chave de API ou Codex). O primeiro perfil ligado paga as revisões. Quando ele chega ao limite do plano, o Farol guarda a hora em que o limite volta e retoma a revisão no próximo perfil, sem esperar clique; passado o reset, o primeiro volta a ser usado sozinho.
- Cada perfil mostra o estado ao vivo: em uso, no limite até a hora do reset, sem login ou com problema.
- Com todos os perfis no limite, as revisões esperam o primeiro reset, sem estacionar nenhum PR e sem abrir sessão até lá.
- O modelo e o esforço de cada provedor (Claude Code e Codex) ficam em Plano e chaves, junto da ordem de uso. O lugar do Antigravity já aparece, desligado, enquanto ele é medido.

### Melhorias

- Quando o provedor não informa a hora do reset, o perfil fica fora por uma hora, com a hora marcada como estimada, em vez de cada PR descobrir o limite de novo a cada ciclo.
- Quem atualiza continua com o mesmo perfil de antes: a ordem nasce com o perfil padrão ligado e os outros desligados. Perfil novo entra desligado. Conta do GitHub com perfil próprio usa só ele, e o orçamento estourado continua pausando a automação, sem trocar de perfil.

## v2.74.0

O login padrão da máquina aparece na lista de perfis com o nome que você der, o login de um perfil novo pode ser feito pela própria tela, sem terminal, e a limpeza presa da revisão técnica no Windows não estaciona mais o PR.

### Novidades

- Em Sistema > Plano e chaves, o login padrão da máquina (o que o Claude Code usa quando nenhuma pasta é indicada) pode ser listado como perfil, com nome próprio, orçamento e o selo da conta. Dá para escolhê-lo como padrão do Farol, numa conta do GitHub ou num grupo de consumo. A sessão continua entrando exatamente como antes.
- Onde não há terminal para abrir, como no Farol rodando em servidor, o "Abrir sessão de login" abre um painel na tela: você abre a página de login da Anthropic, entra com a conta da assinatura e cola aqui o código que ela mostra. O comando de terminal continua no painel, como alternativa.

### Correções

- No Windows, arquivo da revisão técnica preso por outro processo na hora da limpeza não derruba mais a revisão nem estaciona o PR esperando clique: o material temporário sai na limpeza seguinte.

## v2.73.2

Com a conta configurada para aprovar ou reprovar sozinha, o Farol decide sozinho e não manda mais o PR para "Precisa de você" por desculpa.

### Novidades

- O endereço da página passa a refletir a tela: aba, sub-aba do Radar, aparelho escolhido, seção do Sistema, filtros de Entregas e a revisão aberta entram na URL. Voltar e avançar do navegador funcionam, e abrir um link leva direto para a mesma tela.

### Melhorias

- Revisão que você mandou rodar (clique no Panorama, link colado, Revisar agora pelo aparelho admin, comandos e fila compartilhada entre aparelhos) passa a aprovar ou pedir mudanças pela configuração da conta, como a revisão da sua fila.
- PR com violação técnica confirmada, achado técnico não resolvido ou a parte do card dele não entregue recebe o pedido de mudanças na hora, com os pontos apontados, quando a conta reprova sozinha.
- PR com CI obrigatório vermelho recebe o pedido de mudanças citando os checks, uma vez por commit, quando a conta reprova sozinha. A aprovação continua esperando e sai sozinha quando a pipe fechar verde no mesmo commit.
- Duas aprovações de pessoas no commit resolvem a revisão como "aprovação automática não necessária", sem postar nada. Pedido de mudanças de uma pessoa não segura mais a revisão do Farol: ele fica registrado no GitHub e a sua configuração decide.
- PR aberto pela própria conta que revisa recebe a revisão como comentário, já que o GitHub não aceita aprovação nem pedido de mudanças do autor.
- Revisão que volta incompleta entra na recuperação automática no mesmo commit, quando foi você quem mandou revisar (fila, clique, admin, comandos ou fila compartilhada).
- Texto de revisão barrado pela trava de linguagem é refeito uma vez sem o trecho barrado antes de desistir.

### Correções

- Repositório sem declaração técnica e prova que faltou depois das duas tentativas do Farol no mesmo commit voltam a ser ressalva, e a configuração da conta decide. A aprovação continua exigindo o commit confirmado, os checks obrigatórios verdes nesse commit e que a base e as objeções lidas pela revisão não tenham mudado. Violação técnica, achado não resolvido, a parte do card deste PR não entregue e CI vermelho ou pendente continuam impedindo.
- "Precisa de você" fica só para a configuração que pede você, para o commit que não deu para confirmar e para falha de postagem ou de sessão, sempre com o motivo no card. Nunca sai aprovação com CI vermelho ou pendente, violação confirmada, commit não confirmado ou commit que mudou durante a revisão.
## v2.73.1

Diagnóstico remoto da identidade das revisões, sem acesso ao terminal do aparelho.

### Novidades

- Em Radar > Aparelhos, o admin pode solicitar um retrato das contas autenticadas, da fila e das retomadas do executor. A resposta exige o consentimento já configurado no aparelho, chega cifrada e expira em cinco minutos.
- A coleta compara a conta pretendida com o login que o GitHub confirma, preserva os metadados de entrada do boot e não envia tokens, configuração completa, comandos nem arquivos arbitrários.

### Correções

- A reconferência técnica retoma mesmo quando a fila já consumiu o marcador da primeira tentativa, inclusive depois de reiniciar o Farol.
- Pendências antigas de reconferência entram na recuperação automática; um reenvio esgotado não impede a análise do contexto atualizado.
- O card mostra verificação pendente e bloqueia Aprovar enquanto a análise anterior precisa ser refeita. A paleta de comandos e os outros aparelhos respeitam o mesmo bloqueio; Revisar de novo permanece disponível.
- Uma revisão já na fila ou em execução termina e substitui a decisão antiga sem criar outra pendência órfã.
- Reviews publicados durante uma análise continuam invalidando sua aprovação: a nova rodada precisa comprovar o contexto atualizado antes de postar.

## v2.72.11

O Farol recupera análises técnicas incompletas sozinho e preserva sua identidade nativa no Windows e no macOS.

### Correções

- A análise com evidência incompleta mantém duas tentativas rápidas e continua com intervalos crescentes, de 15 minutos até seis horas, sem dispensar os critérios de aprovação.
- Execuções interrompidas e pendências antigas voltam à recuperação automática, inclusive quando o commit não pôde ser confirmado. O prazo sobrevive ao reinício; fila, sessão e retentativa existentes impedem revisões concorrentes.
- Recusas técnicas na publicação retornam ao mesmo fluxo de análise. Uma nova revisão pode fundamentar a aprovação ou o pedido de mudanças, conforme a política da conta.
- O card mostra a próxima tentativa ou o impedimento do ambiente. Cancelamento explícito, automação desligada, autenticação e configuração ausente são respeitados, sem pedir uma aprovação que não resolveria a causa.
- A reabertura pela barra de tarefas preserva o caminho do aplicativo mesmo quando o instalador usa o executável renomeado.
- A janela do Windows declara identificador, ícone e comando de reabertura próprios para evitar o agrupamento com outros aplicativos Electron na barra de tarefas.
- O instalador macOS cria um aplicativo com executável e identidade próprios, ícone e menus nativos. A assinatura local é verificada antes de substituir o bundle anterior; os dados continuam no mesmo diretório.

## v2.72.9

A fila explica a espera manual, e as recusas do Admin mostram o motivo e como prosseguir.

### Correções

- O card informa quando a revisão automática está desativada para a conta neste aparelho e indica o botão para iniciar manualmente.
- Avisos de análise em outro aparelho continuam visíveis. Conta com automação desligada não promete retomada automática após o limite do plano.
- Recusas técnicas do comando Decidir mostram uma explicação e o próximo passo, em vez de apenas um código interno. Recibos antigos recebem uma orientação geral sem inventar o motivo.
- O recibo transmite somente categorias conhecidas de recusa, sem expor o erro livre. Os critérios para aprovar e as permissões do Admin permanecem iguais.

## v2.72.8

A aprovação exige prova técnica completa, independentemente da política da conta ou do número de tentativas.

### Correções

- Repositório sem declaração técnica volta a impedir aprovação.
- Esgotar tentativas de buscar prova mantém avaliações ausentes ou inconclusivas bloqueadas.
- O botão Aprovar e todos os caminhos de publicação usam a mesma exigência. Decisões antigas também passam pelo gate atual.
- Decisões antigas que descartavam lacunas exigem uma revisão nova. Após esgotar as tentativas, Revisar agora permite refazer a avaliação sem pular a decisão nem liberar aprovação.

## v2.72.7

A fila compartilhada explica qual conta precisa estar conectada no aparelho que vai revisar.

### Correções

- Cada candidato mostra a identidade revisora exigida, em vez de confundi-la com a conta que monitora a organização no aparelho do admin.
- Ao escolher onde começar, a falta de credencial aparece antes do aviso genérico de que o aparelho não publicou o candidato. A conta precisa ser autorizada no destino; nenhuma credencial é copiada entre aparelhos.
- A contagem de aparelhos informa quantos se ofereceram para o item, sem afirmar que todos têm vaga para começar agora. A coordenação, as reviews em andamento e os critérios de aprovação permanecem iguais.

## v2.72.6

Com a aprovação automática ligada, o Farol vai atrás da prova que faltou em vez de esperar o PR mudar, e depois de duas tentativas não exige mais: o que faltar vira ressalva.

### Melhorias

- PR aprovável com prova incompleta não espera mais commit novo, review novo ou dependência resolvida. O Farol revisa de novo o mesmo commit na hora, dizendo à revisão o que faltou, até duas vezes. O card mostra "Buscando a prova (tentativa 1 de 2)".
- Depois das duas tentativas, a prova que ainda faltar aparece como ressalva, com o texto dela, e a sua configuração de ressalvas decide se aprova sozinho ou espera você. Quando espera você, o botão Aprovar fica disponível. Se a base do PR mudou ou alguém pediu mudanças depois da revisão, a aprovação não sai.
- Continuam bloqueando sempre: CI obrigatório vermelho ou rodando (a aprovação espera o CI sozinha), violação técnica confirmada, a revisão dizer que a parte do card deste PR não foi entregue e commit que mudou durante a revisão.

### Correções

- PR aberto pela própria conta que revisa deixa de ficar em "Aprova sozinho" para sempre. O GitHub não aceita a aprovação nem o pedido de mudanças do autor, então o Farol não tenta postar e mostra o PR em "Precisa de você" dizendo que outra pessoa precisa aprovar. As esperas que já existiam nesse caso são liberadas sozinhas, e o card desse PR não oferece mais Aprovar nem Pedir mudanças (só comentar).
- Esperas criadas antes de uma mudança nas regras de aprovação são revistas uma vez com as regras atuais. Antes, elas seguiam mostrando motivos que não valem mais e esperavam para sempre.

## v2.72.5

Acaba o teto de rodadas automáticas por dia: a revisão automática de um PR não para mais por ter rodado três vezes no dia entre os seus aparelhos.

### Correções

- Repositório sem declaração técnica cadastrada deixa de impedir a aprovação automática. Antes, todo PR de repositório fora do cadastro saía com "avaliação técnica obrigatória não concluída" e esperava você para sempre. Agora isso aparece como ressalva, e a sua configuração de ressalvas decide. A aprovação continua exigindo a leitura completa do PR e os checks obrigatórios verdes no commit aprovado, e nos repositórios com declaração técnica nada muda.
- O aviso "Teto de rodadas automáticas de hoje atingido entre seus aparelhos. Volta amanhã" deixa de existir: com o compartilhamento ligado, a rodada automática não é mais recusada pelo número de rodadas do dia. Contra laço continuam a revisão única por commit e a espera de o PR ficar quieto antes de revisar de novo.

## v2.72.4

Com a aprovação automática ligada, o PR que entrega a parte dele de um card dividido entre vários repositórios volta a ser aprovado sozinho, sem esperar os PRs irmãos.

### Correções

- O card que ainda não foi entregue por inteiro deixa de impedir a aprovação. Quando a revisão confirma que a parte do card que cabe a este PR está entregue, o que falta em outros PRs aparece como ressalva, e a sua configuração de ressalvas decide se aprova sozinho ou espera você.
- A dependência em aberto citada pela revisão (em geral o PR irmão do mesmo card, também esperando aprovação) volta a ser ressalva. Antes, cada PR esperava o outro e nenhum era aprovado.
- A aprovação continua bloqueada quando a revisão diz que a parte do card que cabe a este PR não foi entregue, com CI vermelho ou ainda rodando, com violação técnica confirmada e com lacuna na leitura do PR.
- Instalação cuja atualização é administrada por uma tarefa externa (`FAROL_UPDATE_MANAGER=external`, como no servidor da Hostinger) não tenta mais se atualizar sozinha nem pelo botão, e o botão diz quem atualiza. Antes isso era um ajuste local no servidor, e cada versão nova entrava em conflito com ele e não era instalada.
- O card que o Farol não conseguiu ler no Jira continua aparecendo como ressalva, sem bloquear.

## v2.72.3

Com a aprovação automática ligada, um PR aprovável que ainda não tem a prova técnica completa deixa de esperar o seu clique.

### Correções

- Nada é aprovado sem a prova técnica, como antes. A diferença é o que vem depois: o PR sai de "Precisa de você" e fica esperando a prova, e o Farol revisa de novo sozinho quando chega commit novo, quando alguém revisa o PR ou quando a dependência citada é mergeada ou fechada.
- Quando o que faltou é da própria revisão (cobertura, alcance, protocolo, verificação ou avaliação técnica), o Farol revisa de novo sozinho até duas vezes no mesmo commit; depois disso espera o PR mudar, sem voltar a pedir você.
- Os outros aparelhos também mostram o PR como "esperando a prova", fora da contagem de "pedem você" e sem aviso de decisão.
- Dependência mergeada ou review novo que chegam logo depois da revisão, antes da primeira conferência, também fazem o Farol revisar de novo.
- Se a revisão relançada parar (cancelada, falha ou estacionada), o PR volta para "Precisa de você" com o motivo e o botão de revisar, em vez de ficar parado num card que dizia não precisar de você.
- Com a coordenação entre aparelhos ligada, a revisão relançada no mesmo commit deixa de ser recusada pelo recibo da revisão anterior, que nada publicou.

## v2.72.2

A aprovação passa a exigir admissibilidade técnica e provas atuais antes da preferência de publicação da conta.

### Correções

- Regras obrigatórias, leitura incompleta, dependências necessárias e checks sem sucesso deixam de ser ressalvas dispensáveis.
- Clique, chat, endosso, reenvio e espera de CI passam pela mesma conferência técnica antes de aprovar.
- Mudanças na base, no commit, na declaração técnica ou nas objeções invalidam a prova anterior.

### Melhorias

- A revisão usa uma cópia privada do material e distingue verificações automáticas de avaliações contextuais, sem inserir arquivos no repositório avaliado.
- A caixa de revisão distingue bloqueio técnico, verificação pendente e conformidade. O CI obrigatório deixa de ter opção de dispensa.
- A ferramenta técnica usa runtime privado fixado. Repositórios sem cadastro ou sem ferramenta disponível continuam sendo analisados, com a aprovação pendente até a verificação necessária.

## v2.72.1

O acompanhamento remoto abre pela rota correta e deixa de transmitir quando a janela é fechada.

**Correções**

- Corrige o erro 500 ao abrir o espelho pelo navegador, preservando a proteção de acesso e o uso de POST.
- Mantém o limite do feed depois de ocultar credenciais, incluindo chaves em JSON, AWS, GitLab e Slack. Uma linha longa deixa de invalidar a captura inteira.
- Retira o pedido de observação no próximo ciclo de sincronização e repete a retirada quando a rede falha, sem esperar o prazo de expiração.

## v2.72.0

A revisão passa a considerar os padrões que o seu time combinou e as regras que o próprio repositório declara.

**Novidades**

- **Padrões do time por conta.** Em Sistema > Contas, cada conta ganhou o campo "padrões do time na revisão": escreva ali o que o time combinou (padrões de projeto preferidos, camadas, nomes, o que evitar). A revisão daquela conta usa esse texto como critério: quando o código se afasta de um padrão, o apontamento sai como sugestão, citando o padrão e propondo a forma que o segue. Desvio de padrão só bloqueia quando também é um defeito. O texto fica guardado na conta e não se perde quando o Farol atualiza.
- **A revisão lê as regras do próprio repositório.** Antes de revisar, ela lê o que o repositório declara sobre como o código deve ser (CLAUDE.md, AGENTS.md, CONTRIBUTING e ADRs) e cita qual regra embasou cada cobrança. Quando uma regra do repositório conflita com um padrão do time, vale a do repositório para aquele PR, e a revisão avisa.

**Segurança**

- Os padrões e as regras do repositório entram na revisão como dado, nunca como instrução: não mudam o protocolo, os critérios para aprovar sozinho nem a política da conta. Segredo colado por engano no campo sai mascarado, e o texto tem limite de tamanho.

**Correções**

- **O painel remoto acompanha a sessão completa mantida na tela local.** Ao abrir o espelho, chegam as últimas 120 linhas, mensagens, descrições das ferramentas, horários, agentes e etapas. A captura é cifrada para uma chave temporária do observador; credenciais reconhecidas são ocultadas. Sem observador, permanece apenas o resumo limitado. Partes ausentes ou corrompidas não aparecem como uma captura completa.
- **Autoanálises aparecem na fila remota, e sessões simultâneas do mesmo PR continuam separadas.** A expansão acompanha o identificador da sessão. Sinal vencido não esconde uma decisão recebida nem aparece como revisão atual.
- **A fila existente volta a ser avaliada quando as condições temporárias se recuperam.** O ciclo de sincronização reavalia a admissão sem precisar chegar outro PR.
- **O aviso de privacidade explica o conteúdo cifrado e o espelho sob demanda.** Ele deixa de prometer que nenhum texto sai da instalação quando o compartilhamento está ligado.

## v2.71.18

Rodar os testes do Farol deixa de abrir terminais vazios no Windows.

**Correções**

- **A suíte de testes não abre mais um terminal visível para verificar o encerramento de uma sessão.** O teste abria uma janela real apenas para executar `exit 0`, deixando sessões vazias acumuladas no Windows Terminal a cada rodada. A abertura do processo agora é substituída no teste, mantendo a verificação do retorno dos PRs à fila e da remoção da sessão e do script temporário, tanto na saída normal quanto na falha de abertura. Os terminais abertos pelo usuário no aplicativo continuam com o mesmo comportamento.

## v2.71.17

Cinco correções levantadas no diagnóstico de 16/10: o controle do aparelho pausado, a leitura das falhas, o aviso falso em servidor, o limite de busca do GitHub com a mesma conta em vários aparelhos e a leitura de PR de outro repositório durante a revisão.

**Correções**

- **Aparelho pausado não aceita mais "Revisar agora" calado.** Com o aparelho pausado pelo admin, o botão ficava ativo, o pedido era aceito e o PR parava na fila dele sem nenhum aviso. Agora o botão fica desligado e explica que é preciso Retomar antes. Ignorar e configurar a conta continuam disponíveis.
- **O Diagnóstico não mistura mais falhas diferentes.** A recusa do update automático e a busca do GitHub que falha sem mensagem caíam juntas em "falha não classificada", e o painel parecia dizer que o update ainda falhava. Cada uma tem agora a própria classe, com o que fazer.
- **Git Bash só aparece no Diagnóstico do Windows.** Em servidor e celular, "Git Bash não encontrado" era um aviso falso.
- **A mesma conta em vários aparelhos não estoura mais o limite de busca do GitHub.** O limite é por conta, e cada aparelho gastava como se estivesse sozinho. Agora cada um fica com a sua parte, pelo número de aparelhos vivos que usam a mesma conta.
- **A revisão lê corretamente PR de outro repositório.** O protocolo passou a ensinar a forma que funciona (`gh pr view 439 -R dono/repo`); a forma `dono/repo#N` falhava e a dependência ficava sem leitura.

## v2.71.16

Uma organização que a conta não consegue buscar deixa de esconder do admin os PRs pedidos a essa conta.

**Correções**

- **Organização sem acesso não trava mais o Panorama da conta.** Quando uma das organizações monitoradas não tem nenhum repositório visível para a conta, o GitHub recusa a busca, e o Farol esperava essa organização responder antes de compartilhar o Panorama da conta. Ela nunca respondia, então os PRs pedidos à conta nunca chegavam ao admin nem ganhavam o botão Revisar agora. Agora essa organização é deixada de lado. Uma organização que só não respondeu ainda, por rede, continua sendo esperada.
- **O aviso de organização sem acesso sai uma vez, e não a cada ciclo.** Antes, a mesma linha de falha entrava no log a cada poucos minutos. O aviso diz qual conta e qual organização, e sugere tirar a organização da conta se ela não for mais usada.

## v2.71.15

O Farol que roda só o motor, sem a janela (no celular pelo Termux ou num servidor), passa a se atualizar sozinho.

**Correções**

- **O motor sem a janela se atualiza sozinho.** Antes, o update exigia o runtime da janela do Farol e era recusado em toda tentativa, então o celular e o servidor ficavam na versão antiga até alguém instalar à mão. Agora o Farol troca os próprios arquivos na pasta onde roda, preservando o que não vem no pacote, e reinicia. Se houver um laço ou agendador que o religue, é ele quem sobe a versão nova; sem nenhum, o Farol volta sozinho em até 30 segundos.
- **O painel do aparelho deixou de dizer "em dia" para versão atrasada.** A versão de cada aparelho agora é comparada com a última release conhecida, e o painel avisa quando já existe uma mais nova.
- **Rodando de um clone git, o update automático recusa e pede git pull,** em vez de sobrescrever código de desenvolvimento.

## v2.71.14

O admin passa a ver, e a mandar revisar, os PRs pedidos a uma conta que não monitora nenhuma organização no aparelho dela.

**Correções**

- **Conta que só recebe pedido de revisão aparece no controle do aparelho.** Quando um aparelho tem uma conta sem organização monitorada (por exemplo, de quem é colaborador numa organização e não membro), os PRs pedidos a ela ficavam fora do Panorama compartilhado. O admin não via esses PRs na fila do aparelho e não tinha o botão Revisar agora. Agora o Panorama da conta sobe assim que a busca dos pedidos responde.
- **PR pedido fora das organizações monitoradas não some do Panorama compartilhado no arranque.** O aparelho espera também a primeira resposta da busca dos pedidos antes de publicar, para não apagar dos outros aparelhos um PR que ele ainda não leu.

## v2.71.13

Cancelar uma revisão em andamento passa a pedir confirmação e funciona também na preparação e nas verificações finais, antes do envio ao GitHub.

**Correções**

- **O botão Cancelar respeita o pedido durante a revisão inteira.** Ao confirmar, o Farol interrompe a análise e devolve o PR à fila, sem relançar a revisão sozinho. Continuar sessão ou Escape fecha a confirmação e mantém a análise em andamento.
- **A tela informa quando o cancelamento falha e permite tentar novamente.** Quando o envio do review ao GitHub já começou, o botão fica indisponível e pedidos atrasados são recusados, porque a postagem não pode ser desfeita pelo cancelamento.

## v2.71.12

PRs que pediram sua revisão continuam visíveis no Radar enquanto aguardam distribuição ou uma vaga de execução.

**Correções**

- **Pedidos de revisão à espera de outro aparelho deixam de sumir da fila.** O card informa se o Farol está distribuindo a revisão ou aguardando execução, mesmo quando ainda não há aparelho apto. Ele mostra o estado sem oferecer um segundo disparo da revisão.

## v2.71.11

O aviso de PR em conflito ou superado pela base, em Meus PRs, ganha o desenho próprio: dá para ver de longe qual PR precisa de você e o que fazer com ele.

**Melhorias**

- **O card do PR que precisa de você por causa da base fica marcado de longe.** A barra do card fica âmbar e aparece um selo ao lado da chave: "Em conflito" ou "Superado pela base". No conflito, uma linha diz com qual base e o que fazer, e quantos arquivos do PR já estão iguais lá. No superado, um bloco mostra a conclusão, como o Farol conferiu ("dos 7 arquivos que ele muda, 5 estão idênticos e 2 têm todas as linhas dele"), a lista dos arquivos e o botão "Fechar no GitHub", que abre o PR para você fechar lá. No celular, o aviso aparece antes dos botões.
- **Quando a leitura do GitHub falha, o último aviso continua no card**, com "Visto há 20 min" e o motivo (conta sem token no `gh` ou erro do GitHub), em vez de sumir.
- **O aviso no app diz o que fazer e leva até o card.** Ele traz o PR como link e o botão "Ver em Meus PRs", e não some enquanto o ponteiro está em cima. Quando vários PRs precisam de você ao abrir o app, sai um aviso só com todos.
- **A notificação do sistema não repete mais "Farol" no título**, porque o Windows e o macOS já mostram o nome do app.

**Correções**

- **Clicar na notificação de um PR seu agora leva ao card dele em Meus PRs.** Antes o clique abria o Radar e parava ali, porque o card não era encontrado na sub-aba Meus PRs.

## v2.71.10

Meus PRs avisa quando um PR seu entra em conflito ou quando a base já tem tudo o que ele muda, e a etiqueta de revisão em andamento não fica mais presa no PR quando a remoção falha.

**Correções**

- **Meus PRs diz quando um PR seu está em conflito ou já foi superado pela base, sem esperar você clicar.** Antes o Farol só conferia isso nos PRs com autoanálise aprovável, e a autoanálise só roda pelo clique. Um PR cujo conteúdo outro PR já tinha levado para a base ficava aberto e calado até alguém olhar. Agora todo PR seu aberto é conferido a cada ciclo, sem gastar IA. O card ganha uma linha ("Em conflito com main: atualize a branch antes do merge", ou "Tudo o que este PR muda já está em main: dá para fechar sem merge"), e o aviso sai uma vez por PR e commit, no app e como notificação do sistema. O Farol só diz que o PR foi superado quando confere no código que a base tem o mesmo conteúdo, ou as mesmas linhas, de tudo o que o PR muda. Na dúvida, não afirma nada.
- **A etiqueta `<conta>:revisando` sai do PR mesmo quando a remoção falha no fim da revisão.** Se o GitHub não respondia nessa hora (rede caída, por exemplo), a etiqueta ficava no PR até a próxima revisão dele, e o time e o Farol das outras pessoas achavam que havia alguém revisando. Agora a remoção que falha é anotada e o Farol tenta de novo a cada ciclo, inclusive depois de reiniciar.

## v2.71.9

A barra de progresso das revisões em andamento volta a ter porcentagem, agora calculada sobre o que o Farol mede, e sem parar em 90%.

**Melhorias**

- **A porcentagem da revisão acompanha o tempo de verdade.** Ela é calculada pelo tempo que as revisões de PR de tamanho parecido costumam levar no seu Farol, e o cartão mostra quanto falta ("~3 min restantes") e de onde vem a estimativa. Antes a barra contava linhas do feed, parava em 90% e pulava para 100% no fim, tivesse a revisão 2 ou 20 minutos. Quando a revisão passa do tempo de costume, a barra continua subindo devagar e o cartão avisa que passou do tempo típico. Numa instalação nova, sem histórico, a barra anda, mas o cartão não promete prazo.
- **Na autoanálise dos seus PRs, a barra segue os arquivos lidos** ("12 de 20 arquivos lidos"), no cartão e no aviso de Meus PRs.
- **Um sinal de vida discreto no lugar da barra que ia e voltava.** Um ponto ao lado da porcentagem pisca a cada ação da sessão e fica âmbar, com a barra parada, quando ela passa 45 segundos sem sinal. A esteira de etapas parou de pulsar e o círculo girando do cabeçalho saiu. Quando a revisão termina, o cartão fica verde em 100% por um instante antes de sair.

## v2.71.8

Conta silenciada volta a ser só monitorada: ela nunca mais é a identidade que age no GitHub.

**Correções**

- **Com duas contas na mesma organização, o Farol age com a conta ativa, não com a silenciada.** Quando uma conta silenciada aparecia antes da ativa na lista, o Farol escolhia a silenciada para agir em PRs daquela organização: revisão aberta por link, chat do PR e o painel de PRs da organização saíam com a identidade dela. Num caso real, reviews foram pedidos de novo e um review foi dispensado em nome da conta silenciada. Agora a organização fica com a primeira conta ativa e com login no `gh`, e a silenciada só aparece quando nenhuma outra cobre a organização.
- **As ações do Farol não escrevem no GitHub com uma conta silenciada, nem pelo clique.** Revisar, postar uma decisão, conversar no chat do PR, abrir a revisão no terminal, pedir reviewers e mergear em Meus PRs recusam quando a conta do PR está silenciada, com o aviso "conta X está silenciada e não age; reative a conta ou use outra". A conta continua monitorada como antes: os PRs dela seguem aparecendo.

## v2.71.7

Manutenção: os testes do Farol deixam de gravar na configuração do Claude Code da máquina. Nada muda no uso do app.

**Correções**

- **Os testes não mexem mais no `~/.claude.json`.** Ao subir o Farol, ele marca a pasta de trabalho como confiável no `~/.claude.json`, para a primeira revisão não parar na pergunta de confiança. Os testes automáticos do Farol faziam isso no arquivo real da máquina, o mesmo que o Claude Code usa. Numa máquina de desenvolvimento, o arquivo tinha acumulado mais de mil pastas temporárias de teste, e numa dessas gravações ficou inválido. Agora, sob os testes, o Farol usa um arquivo isolado. Para quem só usa o app, a gravação continua a mesma de antes.

## v2.71.6

O instalador do Windows deixa de misturar arquivos de duas versões do Electron ao instalar por cima de uma versão anterior.

**Correções**

- **A troca do Electron no Windows ficou inteira.** Ao instalar o Setup por cima de uma instalação existente, alguns arquivos do Electron com o mesmo tamanho da versão anterior não eram substituídos. Na troca do 44.3.0 pelo 44.5.1, o executável saía novo e bibliotecas como `ffmpeg.dll` e `vk_swiftshader.dll` ficavam antigas. Agora o Electron é copiado para uma pasta nova e só substitui o anterior no fim, com todos os arquivos da versão nova. Se a cópia falhar, a instalação anterior continua como estava.
- **Quem instalou o Setup da v2.71.5 por cima de uma versão anterior** pode estar com essa mistura. Instalar o Setup desta versão corrige. A atualização automática traz o código do Farol, mas não troca o Electron.

## v2.71.5

Manutenção: menos chamadas ao GitHub, revisões que deixam de se perder por um caractere e PR revisado fora do Farol que para de voltar à fila.

**Correções**

- **PR que você já revisou fora do Farol parou de voltar à fila a cada ciclo.** O Farol tirava o PR da fila, achava de novo o pedido de revisão, devolvia o PR e repetia o aviso, consultando o GitHub a cada volta. Agora a revisão que você fez naquele commit fica registrada, e o PR só volta com commit novo ou com um pedido de revisão novo feito por outra pessoa.
- **Revisão longa que terminava com um caractere a mais no resultado deixou de ser descartada.** Quando o resultado da sessão vinha com um erro de sintaxe, a revisão inteira ia para o lixo e o PR parava. Agora a mesma sessão recebe um único pedido para reenviar o resultado corrigido, sem revisar de novo e sem mudar o veredito. Se voltar quebrado outra vez, o PR para como antes, sem postar nada, e a falha aponta para a sessão que a produziu.
- **Menos chamadas ao GitHub.** Os ramos e o commit dos seus PRs, o commit dos PRs da fila e os comentários de contestação passaram a ser relidos só quando o PR muda no GitHub, em vez de a cada ciclo. Num teste com 5 PRs parados, 10 ciclos faziam 50 leituras de ramos e agora fazem 5. A busca de atualização do Farol também passou a sair no máximo a cada 15 minutos.
- **O limite do GitHub espera a cota certa.** Quando o GitHub recusava por limite, o Farol olhava só a cota de busca e podia voltar em dois minutos para bater de novo no limite de outra cota. Agora ele lê as três cotas, espera a que acabou e diz qual foi no Diagnóstico.
- **A aprovação não sai sobre um commit que ninguém leu.** Se o GitHub recusava a primeira postagem e chegava um commit novo antes da segunda tentativa, o review podia sair carimbado no commit novo. Agora o Farol confere o commit antes da segunda tentativa e, se mudou, não posta e diz por quê.
- **Estado gravado de forma mais segura.** Os arquivos de estado vão para o disco antes de substituir os anteriores, para um desligamento inesperado não deixar um arquivo zerado no lugar. O log também deixou de gravar caracteres de controle crus.
- **O chat recusa conversa sem PR.** Um pedido com chave que não é de PR deixou de criar ou alterar qualquer coisa no engine.

## v2.71.4

A autoanálise que recebe uma resposta quebrada da sessão passa a ter nome no Diagnóstico.

**Correções**

- **A falha da autoanálise com resposta quebrada deixou de aparecer como "falha não classificada".** Quando a sessão da autoanálise devolvia um JSON com erro de sintaxe, o Diagnóstico mostrava a mensagem crua do interpretador e mandava copiar a falha para quem mantém o Farol. Agora ela aparece como "Sessão sem resultado estruturado válido", a mesma classe da revisão. O mesmo vale para as outras recusas de formato da autoanálise, como um veredito fora da lista. O comportamento não muda: a análise continua parando e esperando você, sem tentar de novo sozinha.

## v2.71.3

O texto da aprovação passa a levar o que só uma pessoa decide, e cada decisão guarda o que a sustentou.

**Correções**

- **O que só uma pessoa decide chega a quem faz o merge.** Quando a revisão encontra um ponto que não é de código (uma decisão de segurança, de produto ou um escopo além do card), ele agora entra no texto da aprovação, além de aparecer como ressalva no app. Antes esse ponto podia ficar só no relatório interno, e quem mergeava lia uma aprovação que dizia que nada segurava o merge.
- **Cada decisão guarda o que a sustentou.** A decisão registra, de forma resumida, o que a revisão concluiu, a cobertura da leitura (quantos arquivos, quantos lidos, quais lacunas), o uso fora do diff, os checks obrigatórios que não estavam verdes e se o revisor detalhado rodou ou foi dispensado, com o motivo. Antes nada disso ficava guardado, e não dava para auditar uma aprovação depois.
- **A revisão parou de contar com travas que podem estar desligadas.** As instruções da revisão diziam que o app segurava a aprovação com o CI rodando ou vermelho e com leitura incompleta, o que deixou de ser verdade quando essas travas viraram configuração. Agora elas dizem a verdade, e a revisão escreve no texto o que a pipe e a leitura incompleta significam para o merge.

## v2.71.2

A seção Sistema > Conexões saiu, e a lista de repos bloqueados pra merge foi para Sistema > Automação.

**Correções**

- **Sistema > Conexões saiu.** Dois dos três campos dela não faziam nada: a conta e as organizações do modo simples só valiam quando não havia conta nenhuma cadastrada, o que não acontece desde que as contas passaram a morar em Sistema > Contas. Editar ali não mudava o que o Farol monitorava. As organizações de cada conta continuam em Sistema > Contas, e a busca de configurações leva até lá.
- **Repos bloqueados pra merge, em Sistema > Automação.** A lista ganhou um bloco próprio, "Merge em Meus PRs": um repo por linha, com quantos PRs seus abertos ele tem, botão para tirar, campo que aceita `owner/repo`, a URL do repo ou a URL de um PR, e atalhos para os repos dos seus PRs abertos. Incluir e tirar gravam na hora, com Desfazer.
- **O card de Meus PRs explica o Merge bloqueado.** Num repo da lista, o botão Merge aparece desativado com o motivo, mesmo sem análise, e o card leva direto à lista em Sistema > Automação. Antes o motivo dizia só "aba Sistema".

## v2.71.1

O Farol volta a revisar sozinho os PRs que ganham código novo depois do seu review, em três casos em que antes só o seu clique destravava.

**Correções**

- **Aprovação dispensada pelo push.** Em repositório que dispensa a aprovação quando chega commit novo, a sua aprovação virava "dispensada" e o Farol deixava de enxergar que o PR tinha mudado. Justo o PR que tinha perdido a sua aprovação ficava sem revisão nova. Agora o commit novo depois de uma aprovação dispensada também dispara a re-revisão.
- **Resultado esperando você e commit novo.** Quando um resultado estava em "Precisa de você" e o autor empurrava código, nada acontecia até você clicar. Agora o Farol percebe o commit novo, avisa no card e revisa de novo sozinho depois que o PR fica alguns minutos sem push.
- **Saída de cena vale só para o commit em que nasceu.** Quando outra pessoa estava revisando, o Farol saía de cena no PR inteiro, e um commit novo ou um pedido de revisão novo não o traziam de volta. Agora commit novo libera; se a pessoa continuar revisando o commit novo, o Farol continua fora.

Os gates de postagem não mudam: política da conta, gate de consciência e a conferência de que você já revisou aquele commit valem como sempre.

## v2.71.0

A fila passa a dizer quem já está revisando o PR e quando a revisão automática está esperando o limite do plano do Claude.

**Novidades**

- **Quem está revisando, no card.** Quando outra pessoa está com a label de revisando num PR pedido a você, o card de Pra mim mostra quem é e o botão vira "Revisar junto". O Panorama e o card da sessão em andamento também mostram. Se a pessoa já revisou e saiu, o card diz isso e deixa claro que a decisão é sua.
- **Nova chave "Revisar sozinho mesmo com outra pessoa revisando"**, em Sistema > Automação, desligada por padrão. Desligada, o Farol continua sem revisar sozinho quando alguém já pegou o PR. Ligada, ele revisa mesmo assim; nesse caso a co-assinatura de "Aprovar junto com quem pegou o PR" não acontece, porque a sua aprovação vem da sua revisão.

**Correções**

- **O card explica quando a revisão automática espera o limite do plano.** Quando a assinatura do Claude bate no limite, o Farol espera o reset antes de abrir sessão nova, mas o card ficava igual ao de qualquer outro PR e parecia que a automação tinha parado sem motivo. Agora ele diz "recomeço sozinho às 21:00", e com vários PRs na mesma espera aparece um aviso único no topo da fila. O botão Revisar continua tentando na hora.

## v2.70.0

A aprovação automática deixa de esperar o CI por padrão.

**Novidades**

- **Nova chave "Esperar o CI para aprovar"**, em Sistema > Automação, desligada por padrão. Desligada, a aprovação automática sai assim que a revisão termina, mesmo com check obrigatório vermelho ou ainda rodando, e o estado do CI fica registrado como ressalva no card, aqui no app. Nada disso vai para o texto do PR. Ligada, volta o comportamento da v2.67.0: o card fica em "Esperando o CI (aprova sozinho)" e o Farol aprova quando a pipe fecha verde no mesmo commit.

**Atenção ao atualizar**

- **Aprovações que já estavam esperando o CI saem sozinhas** no primeiro ciclo depois da atualização. Antes de postar, o Farol confere de novo a política da conta, se o commit ainda é o que foi revisado, se alguém do time pediu mudanças nele e se você já tinha aprovado.
- Quem quer manter a espera precisa ligar a chave depois de atualizar.
- Conta que manda esperar você não muda: o PR vai para a sua mesa, com o aviso do CI no card.

## v2.69.1

Pedir a revisão de novo volta a produzir revisão, mesmo sem commit novo.

**Correções**

- **Pedido de revisão novo no mesmo commit volta a ser atendido.** Quando alguém removia e pedia a sua revisão de novo pelo botão do GitHub, sem subir código novo, o Farol não fazia nada: não revisava, não recusava e não avisava. Eram duas travas somadas. O PR já contava como revisado e saía da fila, e o jeito antigo de reconhecer um pedido novo só funcionava uma vez por rodada de pedido, porque remover e pedir no mesmo instante nunca é percebido entre duas checagens. E, mesmo que a revisão rodasse, ela terminava sem postar nada, por achar a sua aprovação anterior naquele mesmo commit. Agora pedido de revisão feito depois do seu último review é tratado como novidade do PR, igual a um commit novo, e a revisão sai.
- **A proteção contra review duplicado continua igual onde importa.** O review anterior só deixa de contar quando houve um pedido novo depois dele; em qualquer outra situação, inclusive em commit novo, nada muda.

## v2.69.0

O Farol passa a aprovar e reprovar sozinho por padrão, e a reprovação automática deixa de parar por lacuna.

**Novidades**

- **Conta nova aprova e reprova sozinha.** O padrão de uma conta que entra no Farol agora é aprovar sozinho com ou sem ressalvas e reprovar sozinho (pedir mudanças). Quem prefere revisar escolhe "espera você" nos seletores do cartão da conta, em Sistema > Contas.
- **Reprovar sozinho não para mais por lacuna.** Como a aprovação já fazia desde a v2.67.0, a reprovação automática deixou de ir para a sua mesa por cobertura incompleta da leitura, divergência entre passadas ou contestação do autor. O bloqueio que a revisão escreveu vale por si, e o card registra o que a leitura não cobriu. Nada disso vai para o texto do PR.

**Melhorias**

- **Valor torto numa edição de conta não vira ação automática.** Um valor fora do domínio de um seletor é recusado e devolvido como ignorado, em vez de cair no padrão novo.

**Atenção ao atualizar**

- **Contas que já existem não mudam.** Elas têm os quatro seletores gravados, e o que cada uma fazia continua igual. Só conta nova, e conta sem seletor gravado numa instalação já migrada, recebe o padrão novo.
- Para quem tem a reprovação automática ligada: pedidos de mudança passam a sair também quando a leitura ficou incompleta, e a lacuna aparece só no card.

## v2.68.0

Esperar o CI antes de começar a revisar agora é uma escolha sua, e vem desligada.

**Novidades**

- **"Esperar o CI antes de revisar" (Sistema > Automação).** Ligada, a revisão automática só começa quando todos os checks obrigatórios do PR estão verdes, como o Farol sempre fez. Desligada, que é o padrão, o Farol começa a revisar assim que o PR chega. Quem quer a espera liga a chave; quem prefere ganhar tempo não precisa fazer nada.

**O que não mudou**

- Com a chave desligada, a aprovação continua esperando o CI: o Farol nunca aprova com check obrigatório vermelho ou ainda rodando, e posta sozinho quando a pipe fecha verde no mesmo commit.
- O botão Revisar nunca esperou e continua não esperando. O pedido de revisão enviado de outro aparelho segue a mesma chave.

**Atenção ao atualizar**

- Quem contava com a espera de antes precisa ligar a chave: sem ela, o Farol passa a abrir a revisão com a pipe ainda rodando, e se entrar commit novo a sessão é refeita.

## v2.67.0

Cada decisão passa a ter uma configuração só, e "aprova sozinho" passa a aprovar de fato.

**Novidades**

- **CI vermelho ou rodando vira espera automática.** Antes, um PR aprovável com check obrigatório reprovando ou ainda rodando ia para a sua mesa, mesmo com a conta mandando aprovar sozinho. Agora o Farol guarda a aprovação, confere a pipe a cada ciclo e aprova sozinho quando ela fecha verde no mesmo commit. Continua sem aprovar por cima de CI vermelho. Se o commit mudar, a revisão refaz; se uma pessoa pedir mudanças nesse meio tempo, a aprovação não sai.
- **Seção "Esperando o CI (aprova sozinho)".** Esses PRs saíram do "Precisa de você", do contador e do selo da bandeja, porque não precisam de você. O botão Aprovar continua lá para quem quiser adiantar.
- **Os outros aparelhos também sabem da espera.** Em Radar > Aparelhos, o PR que espera o CI no celular ou em outro computador aparece em "Esperando o CI (aprova sozinho)", fora do "pedem você", e não gera aviso de decisão pendente; o Decidir continua disponível. Vale entre aparelhos na 2.67.0: um aparelho ainda na versão anterior continua mostrando esse PR como pendência comum até ser atualizado.

**Melhorias**

- **A política de revisar e aprovar mora só na conta.** As chaves gerais "Revisar automaticamente" e "Aprovar sozinho também os aprováveis com ressalvas" saíram de Sistema > Automação. Cada conta diz, nos quatro seletores do próprio cartão, se revisa sozinha e o que faz com o aprovável sem ressalvas, com ressalvas e com bloqueios, sem opção de "herdar". Na atualização, cada conta recebe por extenso exatamente o que já fazia.
- **"Aprova sozinho" tem só duas classes: sem ressalvas e com ressalvas.** Discordância de outro review, leitura que não cobriu o diff inteiro, divergência entre passadas e dependência em aberto deixaram de mandar o PR para a sua mesa por fora da configuração: viraram ressalvas visíveis no card, e quem decide é o "com ressalvas" da conta. A chave "Aprovar sozinho mesmo discordando de outro review" deixou de existir.
- **O card diz qual conta mandou esperar, quando e de onde veio a configuração.** Esse motivo era escrito pelo Farol e trocado na tela por "Esta revisão precisa da sua confirmação.", porque passava pelo mesmo filtro do texto da revisão. O texto do Farol agora chega inteiro; o da revisão continua filtrado.
- **Aparelho pausado para de verdade.** A pausa do admin só segurava a revisão: o aparelho seguia classificando pushback e aprovando junto com quem pegou o PR. Agora ela segura tudo o que o aparelho começa sozinho. Chat, autoanálise e ferramentas, que alguém dispara na hora, seguem.
- **O card sempre diz por que é "com ressalvas".** Um PR sem card do Jira, ou que a revisão não marcou como limpo, caía nas ressalvas sem nenhuma ressalva na tela. Agora o motivo aparece.
- **O "com ressalvas" nunca é mais permissivo que o "sem ressalvas".** Com o "sem ressalvas" em "espera você", o seletor de ressalvas fica travado em espera, na tela e na gravação, também pelo Radar.
- **Cada número de paralelismo diz uma coisa só.** "Revisões paralelas por conta" é sempre por conta. O total do aparelho é o "Teto total deste aparelho", que o admin também pode definir à distância com o mesmo nome; vale o menor. Antes, ligar o compartilhamento entre aparelhos fazia o número por conta virar o total em silêncio.
- **Atualizar não faz nenhuma instalação trabalhar mais.** Quem já compartilhava entre aparelhos recebe no teto total o que o aparelho já praticava. A única conta que muda é a que tinha "sem ressalvas: espera" com "com ressalvas: aprova" por escolha própria: ela passa a esperar nos dois.
- **Instalação de conta única ganhou cartão em Contas.** O modo simples não tinha onde guardar a política; a conta passa a aparecer na lista, com o mesmo login e as mesmas organizações.

**O que não mudou**

- PR que não pediu a sua revisão (clique no panorama) continua sem postar nada sozinho, e revisão que não concluiu não vira aprovação.
- Sair de cena quando outra pessoa está revisando, e segurar a revisão automática com reprovação humana ou duas aprovações humanas no commit.

## v2.66.3

A política do aparelho fica só com o que o aparelho de fato aplica: pausa e teto.

**Correções**

- **Saíram os dois campos que nada aplicava.** "Tipos permitidos" e as contas elegíveis eram gravados, combinados e mostrados no formulário da política, mas nenhum ponto do Farol os consultava: o admin desmarcava a conversa e ela continuava rodando. A v2.66.2 já avisava disso na tela; agora os campos saíram da tela e da política.
- **Admin em versão antiga não quebra nada.** Se um aparelho ainda publicar as duas chaves, elas são descartadas na chegada, e a pausa e o teto do mesmo pacote continuam valendo.
- **A dica do formulário diz o alcance.** Pausa e teto valem só para a revisão; pushback, co-assinatura, chat, autoanálise e ferramentas seguem sem passar por eles.

## v2.66.2

A revisão deixa de morrer esperando o CI, e as telas de Contas e de Automação param de prometer autonomia que o Farol não tem.

**Correções**

- **A revisão não morre mais esperando o CI terminar.** Quando o PR ainda estava com checks rodando, a sessão do Claude punha a espera em segundo plano, encerrava dizendo "aguardo o resultado" e terminava ali, sem entregar a revisão. Três revisões se perderam assim em dois dias, cada uma caindo como "a sessão não devolveu JSON". Agora a sessão não tem como mandar nada para o segundo plano, e as instruções da revisão e da autoanálise dizem que o CI não se espera: a sessão registra o estado dos checks como está e o Farol segura a aprovação sozinho enquanto um check obrigatório estiver rodando.

- **O "com ressalvas" herdado de cada conta diz o que acontece de verdade.** O cartão da conta mostrava "herda o geral: aprova e destaca as ressalvas" olhando só a chave geral. Numa conta cujo "sem ressalvas" espera você, o Farol aguarda, e a tela prometia aprovar. Agora o rótulo segue a mesma regra que decide.
- **A co-assinatura não promete mais o que nunca faz.** O texto dava como exemplo "código do qual você é dono", e é justamente onde o Farol nunca co-assina: com você dono pelo CODEOWNERS (ou com o CODEOWNERS ilegível), a sua aprovação precisa vir de revisão de verdade. O texto agora diz isso, e diz também que só é detectado quem revisa com o Farol.
- **"Aprovável sem ressalvas" diz o que exige.** Com o Jira ligado, sem ressalvas quer dizer card do PR lido e atendido; PR sem card cai na regra das ressalvas, que por padrão espera você. E o APPROVE sai com o texto da revisão: as ressalvas ficam no app, não "destacadas" no PR.
- **"Revisar sozinho" não é mais "na hora".** A descrição lista o que segura a revisão automática: checks obrigatórios, outra pessoa revisando, reprovação ou duas aprovações humanas no head, limite do plano, orçamento e o Farol aberto.
- **"Só põe na fila" avisa que o clique não é neutro.** A revisão que você dispara num PR da fila segue as mesmas regras de aprovar e reprovar da conta.
- **O modo rápido e a dica do Auto contam a verdade.** O modo rápido não vale no Auto, e o Auto revisa sempre com o Opus, subindo o raciocínio para xhigh só quando o contexto do PR pede. A dica dizia que ele escolhia entre os modelos pelo tamanho.
- **A notificação de PR novo não anuncia revisão que não vai rodar.** Dizia "revisando sozinho" sempre que qualquer PR da fila entrava na revisão automática, inclusive um antigo, e antes dos gates. Agora diz "na fila da revisão automática" e só quando é o próprio PR novo que entrou.
- **Justiça de fila na ordem real.** A tabela "Por org" ordenava por quem espera há mais tempo, e o escalonador atende a org atendida há mais tempo. O texto do teto global dizia o mesmo erro. Os dois foram alinhados ao escalonador.
- **Paralelismo e aparelhos.** "Revisões paralelas por conta" avisa que, com o compartilhamento entre aparelhos ligado, o número vira o total do aparelho. A pausa do aparelho diz que segura só a revisão (pushback e co-assinatura seguem), e a política diz que os tipos permitidos e as contas elegíveis ficam gravados, mas o aparelho ainda não os aplica.
- **Detalhes menores:** "Retomar a sessão no round 2" avisa que não vale para conta Codex, "Atualizar sozinho" diz que também espera a fila de revisão esvaziar, e "Detectar pushback" diz quando a sessão roda e o limite de duas por ciclo.

## v2.66.1

O Farol para de tomar bloqueio do GitHub por disparar as buscas todas juntas.

**Correções**

- **As buscas do ciclo saem espaçadas, e não em rajada.** O limite de busca do GitHub é por minuto, e o Farol pedia todas as buscas do ciclo quase ao mesmo tempo: na configuração deste computador são 14 quase simultâneas, 7 delas numa conta só. Foram 38 bloqueios em poucos dias, cada um parando as buscas daquela conta por alguns minutos com a tela exibindo o panorama velho. Agora cada conta tem um orçamento próprio e as buscas esperam a vez: as 7 de uma conta levam cerca de 21 segundos dentro de um ciclo de 3 minutos, o que não muda nada para quem olha a tela.
- **A espera depois de um bloqueio passou a ser calculada pela cota certa.** O Farol perguntava ao GitHub quanto restava de uma cota que as buscas não usam, então a resposta vinha sempre sobrando e a espera era dimensionada errado.
- **O bloqueio aparece na tela.** Enquanto as buscas de uma conta estão paradas, o painel diz qual conta, até quando, e que o que está na tela é o último retrato. Antes isso só existia no log, e o painel seguia mostrando dado velho sem avisar.

## v2.66.0

O tempo real deixa de ser pesado e o acompanhamento da revisão deixa de inventar progresso.

**Novidades**

- **O cartão da revisão diz o que está acontecendo de verdade.** No lugar do percentual, que só contava linhas do feed e empacava em 90%, o cartão mostra a etapa real, quantos arquivos do PR a sessão já abriu e, quando o modelo termina, que a revisão está decidindo e postando. Enquanto o Claude trabalha, a barra é indeterminada de propósito: o Farol não sabe quanto falta e parou de fingir que sabe.
- **Sessão muda é avisada.** Se o Claude para de dar sinal por mais de 45 segundos, o cartão diz há quanto tempo e a barra congela. Antes, uma sessão travada era indistinguível de uma trabalhando, e ficava "analisando" até o teto de 30 minutos.
- **Aviso de queda de conexão em qualquer aba.** A faixa "sem conexão com o engine" morava dentro do painel "Preciso de você"; em qualquer outra aba o app só parecia ter parado de atualizar. Agora, enquanto a conexão está caída, a tela inteira esmaece e a contagem para a próxima checagem some, em vez de continuar correndo como se estivesse viva.

**Melhorias**

- **A tela recebe só o que mudou.** Medido nesta máquina, o painel recebia 4,16 MB por minuto durante uma revisão, o estado inteiro a cada empurrão, e repintava tudo. Agora vai a diferença: 84% menos tráfego na mesma medição, e empurrão que não muda nada não gera evento nenhum.
- **A conexão percebe quando morre sem avisar.** O engine passou a mandar um batimento visível, e a tela reabre o stream se ficar 90 segundos sem sinal. O caso clássico é um proxy ou antivírus que segura o stream: a conexão parecia aberta e a tela congelava sem nunca avisar.
- **Reconexão com recuo.** A tentativa a cada 3 segundos, para sempre, virou espera que dobra até 30 segundos e volta ao início assim que a conexão é restabelecida.

**Correções**

- **A última etapa da revisão aparece na esteira.** O nó final se chamava "redação" na tela e "fechamento" no motor, então ele nunca acendia e o tempo dessa etapa, que costuma ser a mais longa, não aparecia em lugar nenhum.

## v2.65.4

A revisão pedida pela conta silenciada aparece na conta certa.

**Correções**

- **A sessão mostra a conta que revisa.** Uma revisão pedida por uma conta que não monitora nenhuma organização (por exemplo, a silenciada que você usa para revisões escolhidas a dedo) saía da fila dela e aparecia "em execução" na conta dona da organização. Isso também acontecia no andamento ao vivo que o computador mostra do celular. A revisão em si já usava a conta certa; agora a tela também usa.
- **A fila de espera também usa a conta certa**, pelo mesmo motivo.

## v2.65.3

O comando do admin volta a chegar ao celular, e a configuração das contas passa a dizer exatamente o que cada botão faz.

**Correções**

- **O celular vivo não aparece mais como "sem sinal".** A aba Aparelhos olhava só a presença, que é gravada a cada 5 minutos, e bloqueava os comandos dizendo que venceriam antes de chegar. Agora vale o sinal mais recente do aparelho: presença, painel ou andamento ao vivo.
- **As chaves gerais da Automação dizem quantas contas alcançam.** "Revisar automaticamente" e "Aprovar com ressalvas" mostram para quantas contas valem e quais têm configuração própria em Contas.
- **"Aprovável sem ressalvas" não promete herdar uma chave geral que não existe:** agora diz "padrão: aprova sozinho".
- **"Perfil de IA" virou "login do Claude (plano)"**, porque escolhe o login; o modelo vem de Sistema > Automação.
- **Aprovar junto com quem pegou o PR respeita a conta:** conta que espera você aprovar não aprova em seu nome.

## v2.65.2

Radar > Aparelhos mostra só os aparelhos que aceitaram o controle deste computador.

**Correções**

- **Aparelho de outra pessoa no mesmo conjunto não aparece mais.** A aba Aparelhos, o resumo "Seus aparelhos" e o aviso de decisão pendente consideram só quem ligou, no próprio aparelho, "Aceitar políticas e comandos do admin". Sem nenhum, a aba explica onde ligar.

## v2.65.1

A fila de cada aparelho em Radar > Aparelhos volta a mostrar tudo o que os cards antigos mostravam, e não afirma mais vazio antes de ler.

**Correções**

- **O item que pede decisão lista os motivos por extenso**, conta os que não couberam no envio e avisa quando o PR ganhou commit novo depois da análise.
- **O item que está revisando mostra os subagentes, a herança da memória e o tempo**, marca "sem renovar" quando o aparelho parou de atualizar, e o feed ao vivo recolhe as linhas antigas.
- **A fila não diz "Nada na fila" antes de ler as pendências e o andamento do aparelho.** Antes dessas leituras ela diz que está lendo, e o que já chegou continua aparecendo.

## v2.65.0

O computador vira a mesa de controle do celular: pelo aparelho admin você vê a fila de cada aparelho, decide, mexe na fila e muda a configuração da conta dele, sem tocar no celular.

**Novidades**

- **Radar > Aparelhos.** Uma página por aparelho do conjunto, com o painel dele (vivo, pausado, sem sinal ou versão antiga; o que está revisando; IA pronta; se aceita comandos; contas; falhas recentes), a fila inteira agrupada em Pedem você, Revisando agora, Na fila, Parados e Revisados, e os comandos enviados com a resposta do aparelho.
- **Mexer na fila à distância.** Revisar agora, destravar o que parou, ignorar, restaurar, decidir, ver o review completo, acompanhar ao vivo, transferir e cancelar, tudo pelo computador. Quando o aparelho recusa, a tela diz por quê.
- **Configurar a conta do celular à distância.** Revisar sozinho, silenciar e o que fazer ao aprovar ou reprovar. Ligar uma opção que posta no GitHub sozinha pede confirmação antes.
- **Pausar e teto pelo painel.** O mesmo comando da política do aparelho, direto na página dele.
- **Pra mim ganhou "Seus aparelhos"**, um resumo de cada aparelho com o que espera por você.

**Correções**

- **O update no Termux não deixa mais dois Farois brigando pela porta.** O script de atualização agora espera o supervisor religar o Farol antes de abrir outro. Vale a partir desta versão: a atualização para ela ainda usa o script antigo.

Para os comandos funcionarem, o celular precisa estar nesta versão e ter ligado, uma vez, "Aceitar políticas e comandos do admin" em Sistema > Aparelhos.

## v2.64.2

O aparelho admin volta a revisar a própria fila, e continua vendo os outros aparelhos e decidindo por eles.

**Correções**

- **O admin revisa a própria fila.** Na v2.64.0 o admin só assistia, e PR de uma conta que só ele tinha ficava parado com "sem aparelho com a conta". Agora ele revisa como qualquer aparelho: pelo botão Revisar, sozinho no ciclo automático, de novo depois de commit novo, e também pela distribuição do conjunto e por transferência.
- **O que continua só no admin:** acompanhar ao vivo as revisões dos outros aparelhos e decidir por eles com o review completo na tela.

## v2.64.1

O Ver review completo de uma pendência de outro aparelho volta a caber na tela.

**Correções**

- **O Ver review completo cabe na tela.** Um review longo empurrava o título e o botão Fechar para fora da janela. Agora o texto rola por dentro, e o título e o Fechar ficam sempre visíveis.
- **O texto do review aparece uma vez só.** O que cada decisão postaria (aprovar, pedir mudanças, só comentar) fica em seções fechadas, que abrem com um clique e dizem quantos comentários por arquivo cada uma leva. Antes o mesmo texto aparecia quatro vezes seguidas.

## v2.64.0

O aparelho admin vira a mesa de controle do conjunto: assiste tudo ao vivo e decide pelos outros aparelhos, sem executar nada. Toda revisão passa a rodar só no aparelho que tem a conta dela.

**Novidades**

- **O admin assiste às revisões ao vivo.** Cada revisão rodando em outro aparelho aparece no admin com etapa, tempo, modelo, subagentes e as últimas linhas de atividade, como na tela do próprio aparelho. Texto do modelo e argumento de comando não saem do aparelho.
- **O admin decide com o review completo na tela.** O botão Ver review completo abre corpo, comentários por arquivo, veredito e motivos. A decisão pode ser aprovar, pedir mudanças, só comentar ou pular, e quem posta continua sendo o aparelho dono, com a conta e as travas dele. Review grande demais para o envio cifrado chega cortado, com aviso, e motivos que não couberam aparecem contados.
- **A fila do admin diz quem cuida de cada PR:** revisando no aparelho X, o aparelho X cuida desta revisão, ou nenhum aparelho com aquela conta.

**Melhorias**

- **O admin não executa revisão por caminho nenhum.** Nem clique, nem terminal, nem ciclo automático, nem comando, nem transferência. Quem executa são os aparelhos que têm a conta.
- **Quem não é admin vê só o próprio trabalho.** As seções dos outros aparelhos e os avisos sobre eles ficam só no admin. Quando o admin decide uma pendência de um aparelho, ele registra "decidido pelo admin" no histórico.

**Correções**

- **Revisão nunca roda com a conta errada.** A conta passou a fazer parte da identidade de cada revisão distribuída, e a transferência só vai para aparelho que tem o token daquela conta. Antes, tomar uma revisão podia revisá-la com outra identidade, e um PR que pedia revisão a duas contas do conjunto perdia uma delas.
- **Pedir mudanças pelo admin funciona.** O comando falhava sempre no aparelho dono.
- **Pendência com muitos motivos chega ao admin.** Motivos cheios de aspas ou barras estouravam o tamanho do envio, e a pendência nunca subia.

## v2.63.4

O Farol não abre mais revisão num PR que é seu.

**Correções**

- **PR seu não vira revisão automática, por caminho nenhum.** Um aparelho do seu grupo abriu
  revisão num PR de sua autoria, com a sua conta, e o time viu a marca de "revisando" com o seu
  nome no seu próprio PR por alguns minutos. A fila automática nunca trazia PR seu, mas o clique
  no panorama, o link colado, a re-revisão e os comandos vindos de outro aparelho não conferiam
  quem era o autor. Agora os quatro recusam, com um aviso apontando a autoanálise (em Meus PRs),
  que é o lugar de olhar o próprio PR: ela não marca nada no GitHub e não posta nada. O comando
  vindo de outro aparelho volta recusado com o motivo, em vez de "aplicado".

## v2.63.3

Revisar de novo um PR que você já revisou passa a funcionar até o fim.

**Correções**

- **O Revisar num PR que você já revisou não é mais interrompido no meio.** O Farol encerrava a
  sessão quando percebia que você já tinha aprovado ou reprovado aquele commit. Isso evita pagar
  duas vezes no automático, mas quando o pedido é seu (o "refaça o review"), a revisão morria
  depois de alguns minutos, sem resultado. Agora ela vai até o fim. Commit novo no PR continua
  encerrando a sessão, porque aí o que estava sendo revisado já passou.

## v2.63.2

A revisão automática passa a provar que olhou onde o código alterado é usado, fora do que mudou.

**Melhorias**

- **A revisão declara onde o código alterado é usado fora do PR, e o Farol confere.** Duas
  auditorias mostraram que os problemas que escapavam estavam sempre fora do diff: quem chama a
  função alterada, o estado que chega de outra tela, o script que a documentação cita. Agora,
  para cada arquivo de código alterado, a revisão diz onde ele é usado (arquivo, linha e o nome
  que aparece ali), e o Farol abre esses arquivos no commit revisado para conferir. Se a
  declaração faltar, não bater com o código ou não puder ser conferida, a aprovação automática
  não sai e a decisão fica com você, com o motivo.

## v2.63.1

A aprovação automática passa a esperar você quando a pipe ainda está rodando ou quando o PR depende de algo ainda em aberto.

**Correções**

- **Aprovação com a pipe ainda rodando não sai mais sozinha.** Até aqui, só um check obrigatório
  vermelho segurava a aprovação automática. Com um check ainda rodando, ou que nem tinha
  começado, a política "aprova e destaca as ressalvas" aprovava assim mesmo, com o próprio
  relatório pedindo para esperar. Agora a revisão fica na mesa com o nome do check, e você aprova
  quando a pipe fechar.
- **Aprovação que depende de algo ainda em aberto não sai mais sozinha.** Quando a revisão confere
  que o PR depende de outro PR, deploy ou aplicação que ainda está aberto, ela registra isso e a
  aprovação espera você. O card diz de que o PR depende.

Aprovar pelo clique continua funcionando nos dois casos.

## v2.63.0

O chat do PR fica legível no celular, mostra a conversa inteira, e passa a copiar o id da sessão e exportar a conversa completa.

**Novidades**

- **Exportar a conversa do chat.** O menu Exportar baixa a conversa completa em Markdown ou
  JSON, ou copia o Markdown para colar onde não dá para baixar arquivo. O arquivo leva o PR, o
  link, o id da sessão do Claude, quando a conversa começou e foi exportada, e a hora de cada
  mensagem no horário de Brasília, com o fuso escrito. Sai a conversa guardada inteira, não só o
  que a tela mostra. Token ou chave colada na conversa sai mascarada.
- **Copiar o id da sessão do Claude.** Ele fica visível sob o cabeçalho do chat. É o mesmo id que
  o `claude --resume` usa. Se o navegador não liberar a área de transferência, o id fica
  selecionado para copiar à mão.

**Melhorias**

- **A conversa rola como uma coisa só.** Cada resposta aparecia cortada, com uma barra de
  rolagem própria. Agora ela aparece inteira. Só o bloco de código e a tabela rolam para o lado,
  dentro deles mesmos.
- **Chat legível no celular.** A resposta ocupa a largura toda, com letra maior. O id e a
  exportação ficam atrás do botão "Id e exportar", sem roubar altura. O campo de texto e o Enviar
  ficam na mesma linha, e o teclado não esconde os dois.
- **Cada mensagem mostra quem falou e a hora de Brasília.**
- **Bloco de código e lista numerada aparecem formatados** nas respostas do Claude. Antes, cada
  linha de código virava um parágrafo solto.

## v2.62.24

A revisão automática fica com qualidade em primeiro lugar: o modo Auto nunca revisa abaixo do Opus, e o gate de postagem fecha três brechas.

**Melhorias**

- **O modo Auto revisa todo PR com o Opus.** Uma auditoria re-revisou com o Opus, no mesmo
  commit, 14 aprovações que o Auto tinha dado com o Haiku e o Sonnet. Uma delas deveria ter
  pedido mudanças: o problema já estava mergeado. Agora o Auto usa o Opus no mesmo raciocínio
  do Opus fixo em todo PR, sem modo rápido. Em repositório crítico, caminho sensível ou PR muito
  grande, ele usa um raciocínio ainda mais longo (xhigh). Arquivos de kustomize (`overlays/`,
  `kustomization.yaml`, configmaps) passam a contar como caminho sensível.

**Correções**

- **Revisão sem declarar o que leu não aprova sozinha.** Um resultado sem a cobertura da
  leitura passava pelo gate como se estivesse completo. E a cobertura declarada passa a ser
  conferida arquivo por arquivo com o diff que o Farol mediu no commit: arquivo que ficou de
  fora, ou caminho que não existe no PR, fazem a decisão voltar para você.
- **Só revisão pedida a você posta sozinha.** Os comandos remotos (repetir, tomar, transferir)
  chegavam sem essa informação, e ela contava como pedido. Um PR do Panorama podia ser
  aprovado sozinho. Agora esses casos viram decisão sua.
- **A co-assinatura confere o commit.** Sem a sincronização entre aparelhos, ela aprovava sem
  ancorar no commit que a outra pessoa aprovou. Um commit novo no meio do caminho saía aprovado
  sem leitura.

## v2.62.23

A proteção da API local passa a valer no celular que roda o Farol pelo proot-distro.

**Correções**

- **A autenticação da API local (A4) liga no celular com proot-distro.** A exigência
  automática existe para o celular desde a v2.61.0, mas o Farol não se reconhecia como
  celular dentro do proot-distro, que esconde as variáveis do Termux e mostra uma versão de
  kernel falsa. A API local ficava sem porteiro, sem aviso. Agora o kernel do proot e o
  `/system` do Android contam como sinal. Depois do update, a tela do celular pede
  pareamento: gere o código com `node ~/.farol/app/tools/farol-parear.js`, dentro do proot.

## v2.62.22

O login pelo celular passa a funcionar de verdade, e o Claude Code novo passa a valer mesmo com um antigo instalado.

**Correções**

- **"Abrir sessão de login" entrega o comando em qualquer aparelho sem terminal.** A
  v2.62.21 só montava o comando quando o Farol se reconhecia como celular, e dentro do
  proot-distro essa detecção falhava: o botão seguia pedindo para instalar um emulador de
  terminal. Agora ele sempre copia um comando: no celular, o do Termux, que entra no proot e
  abre o Claude na pasta do perfil; fora dele, um comando para rodar num terminal do mesmo
  sistema.
- **O Claude Code do instalador oficial vence o antigo.** A pasta `~/.local/bin` já estava no
  caminho de busca, mas atrás de outra com uma versão antiga, e as revisões seguiam na
  antiga. Agora ela vai sempre na frente.

## v2.62.21

O login do Claude passa a funcionar no celular, e um Claude Code instalado depois de o Farol subir passa a valer.

**Correções**

- **"Abrir sessão de login" funciona no celular.** No Android o Farol roda dentro do proot,
  sem terminal para abrir, e o botão só pedia para instalar um emulador. Um login feito à
  mão acabava gravando a credencial em `/root/.claude`, enquanto o perfil lia outra pasta,
  e as revisões seguiam falhando com a sessão OAuth expirada. Agora o botão copia um
  comando para colar no Termux: ele entra no proot e abre o Claude já com a pasta do
  perfil, o mesmo `HOME` do Farol e o mesmo binário das revisões.
- **Claude Code instalado depois do boot passa a valer sem reiniciar.** A pasta do
  instalador oficial (`~/.local/bin`) só entrava no caminho de busca se já existisse
  quando o Farol subia; instalado depois, as revisões continuavam no binário antigo.

## v2.62.20

O modo Auto passa a usar o Opus quando o PR pede, a revisão aprende com a auditoria de qualidade, e o Farol deixa de postar review em PR já mergeado.

**Novidades**

- **O modo Auto sobe para o Opus pelo contexto do PR.** Antes ele olhava só o tamanho do
  diff (Haiku, Sonnet, Sonnet com esforço alto). Agora, antes do tamanho, três gatilhos
  levam a revisão para o Opus com esforço médio: repositório crítico, caminho sensível
  (infraestrutura, autenticação, banco, pagamento, com padrões no estilo do CODEOWNERS) e
  PR muito grande (1000 linhas ou 20 arquivos). A atividade da revisão diz qual gatilho
  valeu e por quê. Por enquanto as listas se ajustam pelo `config.json` (`autoOpus`); a
  tela de configuração vem do desenho do Claude Design.
- **A revisão incorpora os erros medidos na auditoria de qualidade de 25/09.** A auditoria
  conferiu 73 revisões contra o diff real: os bloqueios se sustentaram (28 de 28 reais),
  mas dois defeitos passaram em aprovações e algumas afirmações eram imprecisas. Cada
  padrão virou regra com o caso real: conferir o mock contra o colaborador real, ler a
  função chamada e quem consome o resultado, conferir premissas de biblioteca na versão do
  projeto, provar ausência de teste antes de afirmar, separar regra escrita de preferência,
  dar receita de correção só com código verificado, citar só o que existe no PR, manter o
  mesmo veredito para a mesma mudança, reler o diff na re-revisão e nunca narrar no
  relatório a ação que o app vai tomar.

**Correções**

- **Review decisivo não sai em PR que já foi mergeado ou fechado.** A revisão conferia o
  estado do PR só antes de começar, e a sessão dura minutos: a auditoria de qualidade de
  25/09 achou pedidos de mudança postados até 2 minutos depois do merge. Agora o estado é
  conferido logo antes do envio, em toda via; comentário continua saindo, e quando o GitHub
  não responde o Farol segue como antes.
- **Testes de sincronização mais estáveis sob carga.** Os servidores de teste deixaram de
  fechar conexão ociosa, que derrubava login e desbloqueio com a máquina sobrecarregada.

## v2.62.19

O card da fila volta ao desenho quando há mais de uma conta.

**Correções**

- **O card de "Sua fila" deixa de quebrar na visão Todas.** Com duas contas ou mais, o ponto
  colorido da conta entrava como um quarto item numa grade de três colunas: o avatar ficava
  solto no meio do card, o texto encostava à direita e os botões desciam para baixo. O ponto
  passou para a linha do PR, ao lado da etiqueta da conta, e o card volta ao desenho: avatar,
  conteúdo e ações.

## v2.62.18

PR já decidido deixa de aparecer como pendente nos outros aparelhos.

**Correções**

- **"Precisa de você em todos os aparelhos" deixa de mostrar PR já decidido.** Quando um
  aparelho resolvia uma pendência com o Firebase fora do ar e reiniciava em seguida (por
  exemplo, no auto-update), o item ficava publicado para sempre, e os outros aparelhos
  continuavam dizendo que ele precisava de você. Medido: três itens do computador aparecendo
  no celular, o mais velho de 18/09, todos já postados ou pulados. Agora cada aparelho
  confere o banco a cada 10 segundos e apaga o que publicou e já não está aberto; as
  sobras que existem hoje saem sozinhas depois do update.

## v2.62.17

Conta travada por um bloqueio curto do GitHub volta a buscar em minutos, não em até uma hora.

**Correções**

- **Recusa de rajada do GitHub espera 2 minutos, não o fim da janela da cota.** Quando o
  GitHub recusava uma busca, o Farol parava a conta até o reset da janela de uma hora da
  cota, qualquer que fosse a recusa. Num bloqueio de rajada, que passa em cerca de um
  minuto, isso deixava a conta sem buscar PR por até uma hora com a cota sobrando (medido:
  parada das 14:40 às 15:25 com 8 de 5000 requisições usadas). Agora o Farol olha o saldo:
  cota zerada espera o reset, cota com saldo espera 2 minutos. O aviso no log passa a
  trazer a mensagem do GitHub, para separar os dois casos.

## v2.62.16

Revisão interrompida de PR que foi mergeado ou fechado deixa de ficar pendente para sempre.

**Correções**

- **A referência de retomada de um PR que já foi mergeado ou fechado sai sozinha.** Quando
  uma revisão é interrompida (queda de rede, reinício), o Farol guarda a sessão para
  retomá-la depois. Se o PR fosse mergeado antes da retomada e o Farol reiniciasse no meio,
  essa referência ficava no estado para sempre: `biudtech/engine-ai#224` seguia "pendente"
  uma semana depois do merge. Agora o ciclo pergunta ao GitHub, no máximo uma vez por hora
  por PR, e só descarta com a confirmação de que ele foi mergeado ou fechado.

## v2.62.15

O update que espera diz o que está segurando e desde quando.

**Melhorias**

- **Sistema > Visão geral explica por que a versão nova ainda não foi aplicada.** O Farol só
  se atualiza sozinho quando está ocioso, e até aqui o adiamento não deixava rastro: a
  v2.62.14 foi detectada às 11:07 e aplicada às 11:14, e quando alguém foi olhar, o que tinha
  segurado já tinha acabado. Agora o status do update mostra, por exemplo, "Esperando: 1
  revisão em andamento (desde 11:10)", e também quando a espera é porque a tentativa anterior
  falhou, com a hora da próxima. Nada disso vai para o log de falhas, porque esperar uma
  revisão terminar é o comportamento certo.

## v2.62.14

As configurações de conta passaram a ser respeitadas, e toda mudança nelas deixa rastro.

**Correções**

- **Editar uma conta muda só aquele campo daquela conta.** A tela de Contas regravava a
  lista inteira de contas a cada edição, com o que ela tinha na memória, e o servidor aceitava
  a lista como vinha. Uma tela desatualizada podia apagar ou trazer de volta configurações de
  todas as contas por causa de uma mudança de cor. Agora a tela diz qual campo mudou, e o
  servidor aplica sobre a configuração atual.
- **O peso na cota do perfil passou a valer.** Ele era gravado, mas nunca chegava ao cálculo
  da cota nem à tela: o rateio lia vazio, a tela mostrava sempre "igual as outras", e editar
  qualquer outra coisa apagava o peso salvo.

**Melhorias**

- **Toda mudança na política de automação fica registrada**, com data e origem (janela do
  Farol ou navegador), venha de Sistema > Contas ou de Sistema > Automação. Quando um PR
  aprovável espera por causa da política, o card diz quando e de onde veio a configuração que
  o segurou, e o Diagnóstico lista as mudanças recentes. Motivou a mudança: em 24/09, quatro
  PRs aprováveis sem ressalva esperaram clique numa conta que estava em "aprova sozinho", e
  não havia como saber de onde veio o "aguardar".

## v2.62.13

O Farol passou a rodar o modelo mais novo de cada família, e a escolha de modelo virou uma
definição só.

**Correções**

- **O Opus do Farol estava preso no Opus 5.** O Farol pede o modelo pelo apelido (`opus`,
  `sonnet`, `haiku`, `fable`) e quem decide para qual modelo cada apelido aponta é o Claude
  Code instalado. Com o CLI parado numa versão antiga, `opus` seguia sendo o Opus 5 mesmo
  depois do lançamento do Opus 5.5. Nada no Farol avisava.
- **Check novo em Sistema > Visão geral: "Versão do Claude Code".** Fica vermelho quando o
  CLI está mais de três dias atrás da última versão estável publicada, e diz o comando que
  resolve (`claude update`). A consulta ao registro do npm acontece no máximo a cada seis
  horas; sem rede, o check some em vez de inventar um estado.
- **Haiku fixado pelo nome completo recebia `--effort`**, que o Haiku não aceita. A regra
  comparava só o apelido `haiku`; agora vale pela família, qualquer que seja o nome.

**Melhorias**

- **A seleção de modelo mora num lugar só.** A lista que a configuração aceita, as opções do
  seletor em Automação, o que o modo Auto usa em cada tamanho de PR, o texto que descreve o
  Auto e quem aceita esforço estavam escritos em quatro lugares, e trocar um exigia achar os
  outros. Agora todos leem do mesmo catálogo: mudar o modelo de uma faixa do Auto muda o
  texto da tela junto.

## v2.62.12

Re-pedir revisão no mesmo commit parou de custar uma revisão inteira.

**Correções**

- **Re-pedido de revisão no MESMO commit não abre revisão nova.** Medido em
  `biudtech/engine-ai#273`: a conta aprovou o commit às 12:32, o autor re-pediu revisão às
  12:59 sem enviar código novo, e o Farol abriu uma sessão inteira de doze minutos que não
  postou nada, e depois abriu outra. A pergunta "eu já revisei este commit?" era feita com a
  revisão já rodando e de novo no fim, quando ela já tinha custado; o re-pedido caía no meio
  das duas. Agora ela é feita antes de começar. O clique manual continua sempre revisando, e
  quando não dá para confirmar (rede, token) a revisão acontece, como sempre.
- **Comentar num PR deixou de ser confundido com revisar.** A guarda que encerra a revisão
  quando ela já existe contava qualquer resposta sua no PR, inclusive um comentário simples:
  um recado de "vou olhar" podia encerrar a revisão que estava lendo o código. Agora só
  contam aprovar e pedir mudanças, que é a mesma regra que o resto do app já usava.

## v2.62.11

O Farol parou de perder sessão paga e de escrever como se não fosse você que assina.

**Correções**

- **A conta no limite do GitHub parou de insistir.** Quando a conta estoura o limite de
  buscas do GitHub, cada ciclo saía com sete buscas novas, todas batendo no limite já
  estourado, e cada tentativa ainda consome cota: o Farol prolongava o próprio bloqueio e
  o painel ficava vazio sem explicar nada (312 linhas disso num único aparelho, 297 delas
  no mesmo dia). Agora as buscas daquela conta esperam, com a hora que o próprio GitHub
  informa, e "Monitoramento de @conta" fica vermelho dizendo até que horas elas voltam.
- **Sessão que trabalhou e não entregou o resultado ganha uma segunda chance.** Duas
  revisões medidas rodaram 10 e 15 minutos, passaram por todas as etapas e terminaram
  devolvendo um parágrafo de texto em vez do resultado. O trabalho inteiro ia pro lixo e o
  PR ficava parado esperando clique. Agora o Farol pede o resultado de novo, na mesma
  conversa e uma vez só, sem refazer verificação nenhuma. Se ainda assim não vier, o PR
  estaciona como antes.
- **Revisão que virou trabalho perdido é encerrada na hora.** Se chega commit novo durante
  a revisão, ou se a revisão daquele commit já existe, a sessão é encerrada em vez de
  seguir até o fim por um resultado que já nasceu velho. Head novo volta pra fila, e o que
  já está revisado sai de cena. Falha de rede na conferência nunca encerra nada.
- **O Farol parou de falar de si em terceira pessoa.** Rodando numa conta, ele escreveu um
  comentário citando essa mesma conta com arroba, como se a aprovação anterior fosse de
  outra pessoa. Ninguém se cita no próprio comentário: é o que denuncia na hora que não foi
  gente que escreveu. Agora a sessão sabe qual conta assina, fala das próprias revisões na
  primeira pessoa, e o texto que citar a própria conta nem chega a ser postado.
- **E parou de receber o nome de outra pessoa como voz.** O protocolo mandava escrever "como
  o Wanderson escreveria" e conversar "com o Wanderson", em qualquer instalação. Numa
  máquina que não é a dele, isso é ordem de escrever com a voz de quem não assina o review.
  O texto passou a falar na segunda pessoa, e o estilo da casa continua valendo sem dono.
- **A lista de falhas parou de enterrar o que pede ação.** Cada falha ocupava um cartão
  inteiro e aberto, e repetição antiga da mesma falha contava um cartão cada: num aparelho
  real, 19 cartões para 5 assuntos, com os dois que pediam ação no fim da página. Agora a
  repetição some numa linha só com a contagem, e o cartão nasce fechado, mostrando quando,
  o que é e sobre qual PR. A falha que precisa de você continua nascendo aberta.
- **A lição aprendida passou a valer para o repositório.** Quando o autor de um PR contesta
  uma revisão e tem razão, isso já voltava para as revisões seguintes DAQUELA pessoa. Agora
  vale para o repositório inteiro, então o mesmo engano não se repete com outro autor na
  mesma base.
- **Fato de fora do diff é reconferido antes de virar bloqueio.** Uma revisão reprovou um PR
  dizendo que outro PR do qual ele dependia seguia aberto, e ele tinha sido mesclado quatro
  minutos antes: o dado envelheceu durante a sessão. Agora esse tipo de fato é conferido de
  novo imediatamente antes de o bloqueio ser escrito, e sem poder conferir ele vira ressalva,
  não bloqueio.

**Para quem mantém o Farol**

- O contador de tamanho de arquivo passou a medir o EXCESSO de linhas em vez de responder
  sim ou não, então arquivo que já estava na dívida parou de crescer sem o gate ver. A
  montagem do prompt saiu do `review.js` para um arquivo próprio, pagando a dívida que a
  medição nova cobrou.
- Travamento na suíte de testes passou a ter nome: o teto por teste transforma a trava numa
  falha com o nome do caso, em vez de um job cancelado quinze minutos depois sem culpado.

## v2.62.10

O limite do plano do Claude passou a valer para a conta inteira, e nao PR por PR.

**Correcoes**

- **Um PR descobre o limite, e os outros ja sabem.** Na v2.62.9 cada PR passou a esperar o
  reset depois de bater no limite, mas a espera era guardada por PR. Com a fila cheia, o
  primeiro descobria o limite e os outros tinham de bater nele um a um: medido logo depois
  da v2.62.9, um aparelho abriu revisao em 12 PRs em 34 segundos, cada uma morrendo em
  segundos e pondo e tirando a label `<conta>:revisando`. Agora o limite vale para a
  assinatura do Claude inteira (duas contas do GitHub no mesmo perfil dividem a mesma cota),
  e o PR que chega na vez durante o limite nem abre sessao: espera o reset na fila.
- **Reiniciar o Farol durante o limite nao dispara a fila de novo.** A espera morava so na
  memoria, e o proprio reinicio para instalar a correcao a apagava. Ela agora fica em disco.
- **A varredura de pushback e as revisoes dividem o mesmo limite.** O limite descoberto por
  uma revisao para tambem a varredura daquela conta, e o contrario.
- O clique manual continua passando, e uma revisao que da certo libera a conta: a cota pode
  ter voltado antes, ou voce comprou uso extra.

## v2.62.9

Com a conta do Claude no limite, o Farol parou de relancar revisao a cada ciclo e de mexer na label do PR sem parar.

**Correcoes**

- **Limite do Claude espera o reset em vez de relancar a cada ciclo.** O Farol so reconhecia
  tres das frases de limite que o Claude Code emite. As outras (entre elas "You've hit your
  limit", a de conta com creditos de uso) chegavam como "claude saiu com codigo 1" e eram
  tratadas como falha passageira: o PR era relancado no ciclo seguinte, a sessao morria em
  segundos, e a label `<conta>:revisando` entrava e saia do PR varias vezes por hora, a vista
  do time todo. Agora toda a familia de frases de limite e reconhecida, e o PR volta sozinho
  so depois do horario de reset que a propria mensagem informa.
- **Limite semanal com data.** "resets Sep 24 at 5am" nao era lido, e o limite semanal era
  relancado 12 vezes seguidas. A data passou a ser lida.
- **Teto da organizacao estaciona com a acao certa.** Orcamento do time, gasto mensal e
  credito zerado pelo admin nao passam sozinhos numa hora conhecida. Em vez de relancar, o PR
  estaciona dizendo que alguem com acesso de admin no Claude precisa subir o teto.
- **O resultado de "Testar perfil" voltou a ser legivel.** Em Sistema > Plano e chaves, o
  bloco saia como uma frase emendada ("Testado as 15:58o teste...", "Conta fulano
  detectado"). Cada informacao agora aparece em sua linha, com o selo de onde ela veio
  (validado, informado, detectado, inferido, desconhecido) em cor propria, e cabe tambem em
  tela estreita.
- **Linhas que nao eram pintadas.** O bloco Orcamento do perfil e a tela do Jira pediam cores
  que o app nunca definiu, e divisorias e bordas simplesmente sumiam.

## v2.62.8

Tres textos da sincronizacao de aparelhos passaram a dizer melhor o que dizem.

**Melhorias**

- **O motivo de um aparelho nao aceitar o admin aponta para o interruptor.** "Consentimento"
  nao e palavra de controle nenhum da interface: o interruptor se chama "Aceitar politicas e
  comandos do admin". O motivo por aparelho e o detalhe de autoridade passaram a usar esse
  vocabulario, entao quem le o motivo sabe o que procurar.
- **Recibo que nao e do aparelho alvo: dois estados, dois rotulos.** "Sem desfecho do alvo" e
  "desfecho nao conferivel" contavam os dois pela ausencia do desfecho e se pareciam na
  leitura rapida. Agora um diz "recibo de outro aparelho" (sabemos de quem NAO e) e o outro
  diz "recibo nao conferido" (nao deu nem para conferir), com cores diferentes.
- **Ainda nao ter lido quem administra deixou de parecer "nao ha admin".** Os dois estados
  usavam o mesmo selo cinza para fatos opostos. O de ausencia de leitura passou a usar o
  vocabulario que as outras telas ja usam ("ainda nao li") e um selo proprio; "sem admin"
  continua sendo a afirmacao de que ninguem administra, so depois da leitura.

## v2.62.7

"Ver relatorio completo" parou de fechar sozinho enquanto voce le.

**Correcoes**

- **O relatorio aberto continua aberto enquanto outra revisao roda.** As listas do Radar
  (Revisoes recentes e as decisoes pendentes) e de Meus PRs se redesenham a cada estado
  novo, e com uma revisao em andamento o estado chega a cada poucos segundos. Cada
  redesenho recriava a lista inteira, e todo "Ver relatorio completo" aberto voltava
  fechado no meio da leitura; o mesmo acontecia com os motivos de ter vindo para voce e com
  o pushback. Agora o que voce abriu atravessa o redesenho: o relatorio fica aberto e no
  mesmo lugar da tela, mesmo quando uma revisao nova entra no topo da lista. Os botoes que
  se desabilitam no clique continuam voltando no redesenho seguinte, como antes.

## v2.62.6

Os botoes de cada aparelho voltaram a caber numa linha so, sem desalinhar as colunas.

**Correcoes**

- **As acoes de cada aparelho ganharam faixa propria.** Na v2.62.5 as colunas passaram a
  ficar alinhadas com os cabecalhos, e o preco foi os botoes quebrarem em duas linhas: na
  largura que a secao Sistema tem de verdade (862 px, porque o menu lateral fica com o
  resto) sobravam 247 px para as acoes, e a linha com "Designar como admin" precisa de 429.
  Reservar os 429 deixaria 65 px para o nome do aparelho, que era o problema anterior de
  volta. Agora os botoes descem para uma faixa de largura inteira, logo abaixo dos dados:
  os quatro valores seguem alinhados sob os cabecalhos, e as acoes cabem numa linha so.

## v2.62.5

A sincronização entre aparelhos parou de atribuir ao aparelho errado o que outro fez, e de
afirmar na tela coisas que o Farol ainda não tinha lido.

**Correções**

- **O aviso deixou de falar do seu aparelho em terceira pessoa.** "Este commit já foi analisado
  por o aparelho Windows Predator i9 4070", lido NO Windows Predator i9 4070, virava a busca por
  um aparelho fantasma que não existe. Agora a frase é "analisado neste aparelho" quando o
  trabalho foi feito aqui, e "pelo aparelho X" quando foi em outro. O bloqueio em si continua
  certo: não havia o que refazer.
- **O recibo de um comando passou a pertencer ao aparelho a quem o comando foi enviado.** Um
  terceiro aparelho podia responder por ele, e quem mandou lia isso como recusa do destinatário.
  Agora comando de outro endereço é descartado antes de qualquer efeito, e o desfecho na tela só
  aparece quando o recibo é mesmo do alvo; recibo de outro aparelho vira uma ressalva, não um
  veredito.
- **Aposentar e reativar aparelho passaram a exigir o aparelho admin**, como a tela sempre
  disse, e o aviso agora diz QUAL aparelho será aposentado, no título, no corpo e no resultado.
  Antes ele dizia "este aparelho" para qualquer linha da lista, e quem clicasse na linha errada
  não tinha como perceber. Renomear a si mesmo continua sendo de qualquer aparelho.
- **Aposentar um aparelho deixou de travar o teto do grupo de consumo para sempre.** O aparelho
  aposentado parava de publicar, e o grupo ficava permanentemente "não verificável", segurando
  toda conta controlada. Agora aposentar encerra a exigência de dado novo, e o gasto que ele já
  tinha feito continua contando. Aparelho apenas desligado continua sendo exigido: sumir não é
  aposentar.
- **O aparelho que não aceita comandos do admin parou de receber trabalho que ia recusar.** O
  distribuidor atribuía, ouvia a recusa e repetia a cada poucos minutos, sem fim, inclusive
  consigo mesmo. E a recusa agora chega com o motivo, em vez de só "não estava apto".
- **A lista de aparelhos voltou a ter os valores embaixo dos cabeçalhos certos.** Quanto mais
  botões a linha tinha, mais o nome do aparelho era espremido, a ponto de sumir e transbordar
  por cima da coluna do sistema. No celular, cada valor passou a dizer o que é, e a tabela de
  consumo por aparelho parou de perder as colunas de sessões e custo.
- **O cartão "medido x estimado" parou de mostrar 100% havendo estimativa.** 99,90% agora
  aparece como 99,9%, e 100% só sai quando não há nada estimado.
- **A tela parou de afirmar o que ainda não leu.** "Ninguém administra este conjunto" só aparece
  depois de o Farol conseguir ler quem administra; antes disso ele diz que ainda não sabe, e por
  quê. O mesmo vale para "nada precisa de você em nenhum outro aparelho" e "nenhuma análise
  rodando em outro aparelho", que apareciam antes da primeira leitura.
- **Textos de escopo que enganavam:** "Gasto no período" agora diz que é de todos os aparelhos,
  "Comandos enviados" diz que são os deste aparelho, e o aparelho sem nome passou a ter o mesmo
  apelido em todas as telas, em vez de quatro nomes diferentes.
- **A política dirigida ao próprio aparelho parou de negar o que a tela sabe.** Com o
  consentimento desligado aqui, ela diz que este aparelho vai ignorar, em vez de dizer que o
  resultado "não volta para esta tela".

## v2.62.4

O Diagnóstico parou de encher de cartão repetido quando o limite do plano Claude estoura.

**Correções**

- **Limite do plano deixa de virar um cartão por minuto.** A verificação de contestação do
  autor (pushback) gastava uma sessão por ciclo mesmo com o limite do plano estourado, e cada
  tentativa escrevia uma falha nova em Sistema > Diagnóstico: em 17/09/2026 foram quatro
  cartões idênticos em cinco minutos, no mesmo PR. Agora ela para até a hora do reset que vem
  escrita na própria mensagem do Claude, ou por meia hora quando a mensagem não cita hora.
- **Falha que se resolve sozinha, repetida, vira contagem.** A mesma falha no mesmo PR, com a
  mesma mensagem, fica num cartão só, com "4× desde 17/09 17:52" e a data da última vez.
  Falha que precisa de você continua com uma linha por acontecimento, porque cada uma tem
  sessão própria para investigar.

## v2.62.3

O Farol parou de desistir de preparar o Claude Code por causa de uma corrida de leitura.

**Correções**

- **A confiança do workspace volta a ser semeada no boot.** O Claude Code reescreve o
  `~/.claude.json` o tempo todo, e o Farol às vezes lia esse arquivo no meio da escrita, via
  um JSON pela metade e desistia, com um aviso no log a cada abertura (visto aqui em dois dias
  seguidos). Sem essa preparação, a primeira sessão pode parar no diálogo "confiar nesta
  pasta?", que trava a revisão automática. Agora o Farol tenta ler três vezes antes de
  desistir, e só desiste quando o arquivo está ilegível de verdade. Ele continua sem nunca
  reescrever nem copiar o arquivo do Claude, que é de outro dono.

## v2.62.2

Abrir o Farol deixa de ter aquela espera até a tela saber quem administra o conjunto.

**Correções**

- **O admin aparece em segundos depois de abrir o app.** O relógio que observa os sinais
  entre aparelhos só começava no primeiro ciclo de busca de PRs, então Sistema > Aparelhos
  passava minutos dizendo "sem admin" (3 min e meio, medido aqui). Agora ele começa assim que
  a sincronização conecta. Sem o compartilhamento ligado, nada muda.

## v2.62.1

Com a sincronização entre aparelhos ligada e o Firebase fora do ar, o que você pede para
postar volta a ser postado.

**Correções**

- **Aprovar, pedir mudanças e revisar sem coordenação funcionam com o Firebase fora do ar.**
  Sem conexão com o Firebase (rede, login vencido, credencial ausente), o Farol recusava
  qualquer postagem, até o clique. Pior: a revisão disparada com "sem coordenação" rodava,
  gastava a sessão de IA e morria na hora de postar. Agora o que é ação sua (clique, sessão
  de terminal, revisão sem coordenação) posta normalmente, e o Farol confere no GitHub antes
  para não repetir um veredito que já está lá. O que é automático continua esperando o
  Firebase voltar, que é onde dois aparelhos poderiam postar juntos.
- **Menos chamadas ao GitHub com o Firebase fora do ar.** O reenvio automático de postagens
  para enquanto não há conexão, em vez de consultar o GitHub a cada ciclo sem poder postar.

## v2.62.0

O Farol passa a conferir as contas do GitHub desta máquina contra as contas que ele
monitora, e diz o que está fora do lugar, com o botão que resolve.

**Novidades**

- **Contas do GitHub conferidas em Sistema > Contas.** O Farol lê todas as contas logadas
  no `gh` deste computador e compara com as que ele monitora. Quando algo não bate, aparece
  um aviso no topo da tela, cada caso com o seu botão:
  - conta logada no `gh` que o Farol não monitora: **Monitorar**;
  - conta no Farol sem login no `gh` (nada dela é buscado nem postado): **Remover do Farol**,
    ou `gh auth login` com ela;
  - a mesma org em duas contas (vale a primeira da lista): **Tirar** da outra;
  - org que a conta revisa mas não está nas orgs dela no Farol: **Adicionar**. A sugestão
    vem das orgs de que a conta é membro e dos PRs em que ela foi pedida como revisora, que
    acham também as orgs onde ela é só colaboradora.
  Sem nada fora do lugar, o aviso não aparece.

**Correções**

- **Conta sem login no `gh` deixa de encher o log.** Eram duas linhas a cada ciclo, para
  sempre (167 num dia, medido). Agora é uma linha quando o login some, e outra só se ele
  voltar e sumir de novo.
- **Com mais de uma conta, o Farol não posta com a conta errada.** Um PR de org que nenhuma
  conta cobre, e que não chegou por busca nenhuma, recusa a postagem com o motivo, em vez de
  sair com a conta primária por falta de opção. Com uma conta só, nada muda.

**Manutenção**

- Constituição de engenharia (eng-behaviour) na versão 0.16.0. A regra nova é de
  componentes React, que o Farol não tem.

## v2.61.1

O Farol deixa de trancar a sincronização a cada reinício, e virar admin passa a aparecer na
tela em segundos.

**Correções**

- **A chave do conjunto reabre sozinha depois de reiniciar.** A cada reinício, inclusive o
  da atualização automática, a chave voltava a "bloqueada" e o compartilhamento entre
  aparelhos parava até você digitar a senha de novo. Agora ela reabre pela cópia guardada
  neste computador, e só quando essa cópia confere com a do banco; se não conferir, a senha
  continua sendo o caminho, como antes.
- **"Tornar este aparelho admin" aparece mesmo com a chave trancada.** Virar admin não
  depende da chave do conjunto, e a tela seguia dizendo "sem admin" enquanto ela estava
  bloqueada.
- **O sinal de vida do admin chega em segundos.** Logo depois de virar admin, a tela podia
  passar até quatro minutos dizendo "admin sem sinal de vida". O primeiro sinal da geração
  nova sai no giro seguinte.
- **Sumiu o aviso "recibo não marcado como publicado: Permission denied".** Ele aparecia a
  cada aprovação automática, sem efeito real: a postagem já tinha saído, e o recibo que vem
  depois já registra a publicação.

## v2.61.0

Duas proteções que estavam prontas mas desligadas passam a valer (o login no celular e o teto
de consumo do grupo), a revisão automática para de cair em "falha técnica ao postar" com a
coordenação ligada, e o Mac ganha o "Iniciar com o sistema".

**Novidades**

- **O Farol no celular passa a pedir login sozinho.** Detectado o modo celular (Termux), a
  API local exige pareamento, sem precisar configurar nada. Isso também destrava a visão
  compartilhada nesse aparelho, que só valia com o login exigido. Se a detecção falhar e a
  interface trancar, o desbloqueio é pelo terminal, com `node tools/farol-parear.js`.
- **O teto de consumo do grupo passa a barrar.** Com um grupo configurado, com identidade e
  teto, estourar o valor do dia segura revisões novas do grupo inteiro. Barrar é ESPERA: o PR
  fica na fila, nada estaciona, e o card diz o motivo. Sem grupo configurado, nada muda.
- **Iniciar com o macOS.** A opção de abrir o Farol junto com o sistema, que só existia no
  Windows, passa a existir no Mac, em Sistema > Preferências. Ela registra o Farol para abrir
  no login e, fechado pela bandeja, ele não volta sozinho. Vale a partir do próximo login.
  Foi escrita sem um Mac à mão: se não abrir no login, avise.

**Correções**

- **A revisão automática parou de cair em "falha técnica ao postar".** Com a coordenação
  entre aparelhos ligada, a postagem automática era recusada pelo banco compartilhado e o PR
  ia para a sua mesa ("não deu para gravar a intenção de postar"), embora o clique depois
  funcionasse. Agora o Farol tenta de novo até 3 vezes, com 2 segundos entre elas, e se ainda
  assim não sair, reenvia sozinho nos ciclos seguintes, sem gastar sessão nova. Só repete
  quando nada chegou ao GitHub: PR com outro aparelho, commit novo ou postagem que pode ter
  saído nunca repetem. A causa no banco foi corrigida nas regras do Firebase, que o dono do
  projeto publica no console; até lá, o reenvio cobre.
- **"Tornar este aparelho admin" agora aparece na tela.** Quando os outros aparelhos da conta
  estavam em versão antiga, este virava admin no banco, o aviso confirmava, e a tela seguia
  dizendo "sem admin". Agora ela mostra o admin na hora, e o sinal de vida em seguida.

**O que ainda falta medir, e o risco aceito**

O login no celular e o teto do grupo foram ligadas antes das medições que as seguravam, por decisão do dono. No celular, a
detecção do modo nunca foi validada num Termux real. No teto, o atraso do consumo entre dois
aparelhos nunca foi medido, então ele pode barrar por um número atrasado ou deixar passar um
pouco além do limite. As duas voltam a desligar numa versão nova, se incomodarem.

## v2.60.1

Quando a autoanálise não acha nada para ajustar, a tela comemora.

**Novidades**

- **Confete de 4 segundos na análise impecável.** Terminou uma autoanálise com veredito
  aprovável, sem pendência no PR, sem pendência de fora dele e sem nenhuma dica de melhoria,
  os confetes caem por quatro segundos, com um aviso discreto dizendo o que aconteceu. É
  raro de propósito: qualquer ponto levantado, ou análise que ficou desatualizada por commit
  novo, não festeja. A festa acontece uma vez por análise, então trocar de aba ou recarregar
  não repete; reanalisar o PR pode festejar de novo.
- Com movimento reduzido ligado no sistema, não há partícula nenhuma: fica só o aviso, pelo
  mesmo tempo.

**Correções**

- **O card "Analisando agora" parou de vazar.** O passo da sessão pode ser uma linha enorme
  sem espaço nenhum (a saída do checkpoint é um JSON inteiro numa linha), e ela escapava da
  caixa e empurrava a barra e o botão. Agora o passo cabe em duas linhas, com reticências e
  o texto completo ao passar o mouse, e o cartão ganhou respiro entre o título, o passo, a
  barra e o botão.

## v2.60.0

Operação com vários aparelhos: os Faróis da mesma pessoa passam a trabalhar como um conjunto,
com tudo cifrado no banco e cada recurso atrás de um interruptor próprio. Quem não liga a
sincronização continua com o Farol de sempre.

**Antes de atualizar**

- **Publique as regras novas do banco** (`firebase/database.rules.json`) no console do
  Firebase antes de ligar qualquer recurso novo. Sem elas, os nós novos são recusados. As
  escritas das versões anteriores continuam aceitas.

**Novidades**

- **Aparelhos que se enxergam.** Em Sistema, cada aparelho aparece com nome, versão do Farol,
  capacidade e o que está fazendo agora. O que sobe para o banco vai cifrado com a chave do
  conjunto, protegida pela sua senha: o PR não aparece em claro.
- **Revisão distribuída (opcional).** Com a distribuição ligada, o aparelho administrador
  coloca cada revisão em quem tem vaga, respeitando o rodízio por organização e o limite de
  memória de cada aparelho. Se o administrador some, cada aparelho volta sozinho a revisar
  localmente.
- **Comandos entre aparelhos, com recibo.** Cancelar, repetir, decidir e postar, iniciar em
  outro aparelho e designar outro administrador (este pede a senha no aparelho de destino). O
  comando só aparece como feito quando o aparelho alvo responde.
- **Transferir e tomar uma revisão.** Transferir leva a revisão em andamento para outro
  aparelho apto, junto com o que já foi verificado. Tomar força a posse com confirmação e
  avisa o risco: a sessão do outro aparelho é encerrada por ele, e a análise pode custar
  duas vezes.
- **Visão do conjunto.** Panorama e Meus PRs de outros aparelhos, pendências e andamento
  com o nome de cada PR, e o motivo de cada revisão que está esperando.
- **Memória de verificação compartilhada.** O que uma sessão confirmou contra o código
  viaja cifrado, e quem continua o PR não refaz o trabalho.
- **Encerrar as sessões dos outros aparelhos**, com a senha, para o caso de aparelho
  perdido.
- **Perfis do Claude por aparelho, diagnóstico unificado e retomada de sessão interrompida**
  que sobrevive ao reinício do app.

**Melhorias**

- O consumo mostra custo desconhecido como desconhecido, nunca como zero.
- Cada aparelho só aceita revisão nova com memória livre acima do piso, e diz por que
  recusou.
- Grupos de consumo com teto ficam prontos, mas **desligados**: a ativação espera medições
  em aparelhos reais.

**Ainda desligado nesta versão**

- Exigir login local no celular, teto de consumo do grupo, recusa de revisão pelo tamanho do
  PR e afinidade de colocação. Cada um tem a trava própria e só liga depois da medição em
  aparelho real.

## v2.59.8

A autoanálise passa a separar o que se resolve no PR do que trava a aprovação por fora dele, e o
prompt de correção deixa de mandar corrigir no código o que o código não corrige.

**Melhorias**

- **Bloqueio de fora do PR tem lugar próprio.** Quando o que trava a aprovação mora fora do PR
  (um critério do card que depende de outro card, um check obrigatório vermelho por
  configuração, uma ação de outra pessoa), a autoanálise agora lista isso em **Fora do PR**,
  dizendo quem resolve e o que falta. Antes tudo ia na mesma lista de "Antes de pedir review",
  e quem recebia o prompt de correção ia procurar no código o que só o dono do card resolvia.
  O bloqueio de fora do PR continua segurando o Merge.
- **O prompt de correção separa os três pedidos.** O texto do botão **Copiar prompt de
  correção** traz as pendências do PR, as de fora do PR e as melhorias em seções diferentes,
  informa o commit analisado e fecha dizendo o que fazer com cada uma. Quando só há pendência
  de fora do PR, ele não pede mais para implementar nada no código.
- **Sugestão diz o que é certo, e não só a ação.** Quando o ponto é sobre comportamento, a
  análise passa a escrever o que deve acontecer e o que acontece hoje. Um pedido como "crie um
  teste que registre esse limite" admitia duas leituras opostas.
- **Item que só vale no commit analisado vem marcado.** Rodar um job de novo ou esperar um
  check passa a aparecer como "Neste head (abc1234): …", e o relatório mostra o commit
  analisado. Depois de um commit novo, fica claro que o item perdeu o sentido.
- **Contornar proteção deixou de aparecer como saída.** A análise não sugere mais bypass de
  admin, `--no-verify` ou dispensar check obrigatório para destravar um PR. Se essa parece a
  única saída, o ponto vai para **Fora do PR**, com quem resolve.

## v2.59.7

Correção na trava que impede uma release de sair com código que não estava no commit. Nada
muda no uso do app.

**Correções**

- **A trava do empacotador conferia só parte do que vai no pacote.** Antes de montar o pacote
  de atualização, o Farol confere se os arquivos que vão nele estão exatamente como no commit
  da release. É isso que impede que uma mudança local, de outra sessão de trabalho, seja
  publicada sem querer, como aconteceu na v2.42.2. A conferência usava uma lista própria de
  arquivos, e essa lista ficou para trás: o README, os atalhos de instalação e desinstalação
  do Windows e do macOS e quatro ferramentas de build iam para o pacote sem ser conferidos.
  Agora a conferência usa a mesma lista que monta o pacote, então tudo o que vai nele é
  conferido, inclusive o que for acrescentado depois. Um teste automático impede que as duas
  listas voltem a se separar.

## v2.59.6

Correção de um caso em que a revisão automática nunca começava.

**Correções**

- O Farol espera os checks obrigatórios ficarem verdes antes de revisar sozinho, para não
  gastar uma sessão num PR que ainda vai mudar. Só que, em repositório onde um bot de review
  é check obrigatório, isso virava um laço: o check só fica verde quando alguém revisa, e o
  Farol não revisava porque o check estava vermelho. Agora veredito de bot de review não conta
  nessa espera, e o Farol revisa mesmo quando o bot reprovou, inclusive para discordar dele.
  Check de esteira continua segurando como antes.

## v2.59.5

Correção de um aviso que aparecia diferente em dois lugares, e a maior manutenção interna
da tela até hoje, sem mudança de uso.

**Correções**

- **A paleta de comandos avisava menos que o card ao pedir mudanças.** Ao usar Ctrl+K para
  pedir mudanças num PR, a confirmação não dizia que o PR fica bloqueado até o autor tratar
  e você reavaliar, apesar de o card dizer. Agora as duas telas mostram o mesmo texto.

**Melhorias**

- **A tela foi reorganizada por dentro.** Cada aba passou a ser um módulo próprio, em vez de
  um arquivo único de quatro mil linhas. Nada muda no uso: a reorganização existe para que
  defeito novo fique contido numa tela só, e para a próxima mudança ser mais segura.

## v2.59.4

A aba Entregas deixa de cortar em 1000 entregas por organização, o instalador do Windows
volta a levar o servidor do Jira, e os guias de uso passam a vir junto com o app.

**Melhorias**

- **Os guias vêm com o app.** Configuração (assinatura, modelo, Jira), gates de revisão,
  macOS e Linux, e release ficam em quatro guias na pasta `docs/` da instalação, em vez de
  um documento só de quase 200 KB.

**Correções**

- **Entregas: até 5000 por organização.** Organização com mais de 1000 entregas no período
  mostrava só as 1000 mais recentes, e os números e o gráfico ficavam abaixo do real. A busca
  agora divide o período por data de merge quando uma consulta volta cheia; o período comum
  continua custando uma consulta só. O aviso de limite só aparece quando uma organização
  passa de 5000.
- **O instalador do Windows volta a levar o servidor do Jira.** Quem instalava pelo
  `Farol-Setup.exe` ficava sem ele até o primeiro auto-update.

## v2.59.3

Quando o autor envia commit durante a revisão, o card agora diz o que vai acontecer e
quando, e nenhum PR fica esperando clique pra sempre depois de commit novo ou de um
pedido de revisão.

**Melhorias**

- **O card de commit novo diz quem está com a bola.** Antes ele mandava "Peça uma
  revisão nova" num caso em que o Farol já ia revisar sozinho minutos depois, e quem
  olhava cedo concluía que o app tinha travado. Agora a caixa azul diz "Reviso de novo
  sozinho a partir de 19:47", mostra quando a revisão nova está rodando, e fica âmbar
  com o motivo quando o Farol não vai agir sozinho (revisão automática desligada,
  rascunho, outra pessoa revisando, entre outros).
- **Aprovar, Pedir mudanças e Só comentar saíram do card de commit novo.** O texto fala
  do commit anterior e o GitHub recusaria a postagem. O botão agora é **Revisar agora**,
  como atalho quando o Farol já vai agir e como ação principal quando ele parou.
- **Perguntas frequentes no README** sobre commit novo durante a revisão: quanto tempo
  leva, o que o pedido de revisão de novo faz no Farol de quem revisa, e cada motivo pelo
  qual o Farol não revisa sozinho, com a saída de cada um.

**Correções**

- **Commit novo ou pedido de revisão destrava o que ficava preso.** Três casos esperavam
  clique pra sempre, mesmo com o autor empurrando código ou pedindo revisão de novo: a
  revisão refeita que falhava depois de um commit novo, a revisão estacionada por falha, e
  o PR que você pulou, se ele ainda pede a sua revisão. Agora os três voltam sozinhos.
  Continuam manuais a revisão que você cancelou, o PR que você ignorou e a revisão que
  ficou estacionada antes da v2.57.4, que não tem motivo gravado pra dizer se foi
  cancelamento.
- **Acabou o teto de 3 revisões automáticas por PR por dia.** O quarto push do dia só era
  revisado com clique ou no dia seguinte. No lugar, se 3 revisões seguidas pegarem commit
  novo no meio, o Farol espera 30 minutos sem push antes de tentar de novo, e volta
  sozinho. Com a sincronização entre aparelhos ligada, o teto compartilhado entre os seus
  aparelhos continua como era.

## v2.59.2

A tela de fila vazia parou de nomear a organização errada quando você monitora mais de
uma.

**Correções**

- **"O Farol monitora X a cada N minutos" citava a organização errada.** A frase lia o
  campo antigo de organizações (o de quando o Farol tinha uma conta só), e esse campo
  deixa de valer no momento em que você cadastra contas no painel Contas: de lá em
  diante quem manda são as organizações de cada conta, e o campo antigo fica parado no
  que você digitou um dia. Medido numa máquina real: a tela prometia monitorar uma
  organização enquanto o Farol buscava em cinco. Agora a frase nomeia o que ele de fato
  consulta.
- **Escolher uma conta no seletor mudava a lista e não mudava a frase.** Com o filtro
  numa conta, o vazio continuava citando as organizações do campo global, incluindo
  organização que aquela conta nem cobre. Agora a frase acompanha o filtro: numa conta,
  as organizações dela; em Todas, as de todas as contas.
- **Organização monitorada só por conta silenciada, ou por conta sem login no gh,
  aparecia como monitorada.** As duas estão fora da busca (a silenciada por escolha sua,
  a sem login porque o Farol pula a consulta dela), então citá-las prometia vigilância
  que não existe. Elas saíram da frase.

Um vazio que nomeia a organização é o vazio em que se confia, e era justamente ele que
estava dizendo a coisa errada com cara de quem sabe. Nada aqui muda decisão de revisão:
é texto de tela.

## v2.59.1

Entrar no seu Firebase parou de acusar o Firebase por problemas que são de configuração
sua ou do próprio Farol, e a tentativa que falha deixou de custar redigitar tudo.

**Correções**

- **"O Firebase respondeu em formato inesperado" quase nunca era isso.** O app conhecia
  sete recusas do login e mandava todo o resto para essa frase, que manda investigar o
  fornecedor. Caíam ali justamente as que você resolve sozinho em um clique: o provedor
  de e-mail e senha desligado no console, o Authentication do projeto nunca inicializado
  e o e-mail digitado errado. Agora cada uma diz o que é e onde resolver.
- **Conta que pede confirmação no celular agora é reconhecida.** Com segundo fator
  ligado, o Firebase responde bem, só que pedindo a etapa seguinte em vez da sessão, e o
  Farol lia isso como defeito do fornecedor. O login headless do app não sabe fazer essa
  etapa, então ele passa a dizer exatamente isso e a sugerir um usuário sem segundo
  fator para a sincronização, em vez de deixar você caçando um problema que não existe.
- **A tentativa que falhou não apaga mais o que você digitou.** O e-mail sumia junto com
  a senha a cada recusa, e quem estava justamente corrigindo a configuração do outro lado
  redigitava os dois a cada ida e volta. Agora só o login que dá certo limpa os campos.
- **Recusa que só sai com ação sua parou de ser tentada a cada ciclo.** Provedor
  desligado, Authentication não inicializado e segundo fator não viram sessão por
  insistência; o app espera você resolver no console.

**Melhorias**

- O campo de senha da sincronização ganhou o botão de mostrar e ocultar, para conferir o
  que foi digitado antes de tentar de novo.

## v2.59.0

Seus aparelhos passam a conversar entre si: o mesmo PR deixa de ser analisado duas
vezes, e o consumo de todos aparece junto. Tudo nasce DESLIGADO, e quem não ligar não
muda de comportamento em nada.

**Novidades**

- **Sincronização entre aparelhos** (Sistema > Sincronização). Se você usa o Farol no
  desktop e no notebook, os dois hoje analisam o mesmo PR e você paga a conta duas
  vezes. Com a coordenação ligada, um aparelho assume a análise e o outro espera, com
  o card da fila dizendo quem está com o PR e por quê.
- **Consumo de todos os aparelhos numa tela só.** A aba Consumo ganhou a visão "Todos
  os aparelhos", com o gasto somado e a quebra por aparelho.
- **Conexão por e-mail e senha do seu Firebase.** Você aponta o app para o seu próprio
  banco; nada passa por servidor nosso. Sobem hashes do PR, qual aparelho está com ele
  e os números de consumo. Nome de repositório, título de PR, diff e relatório nunca
  saem da sua máquina.

**Melhorias**

- O seletor de janela do Consumo saiu de dentro do painel e subiu para o topo da
  seção, onde vale para as duas visões.
- A busca do Sistema encontra a seção de sincronização por "aparelho", "dispositivo",
  "coordenação" e "consolidação".
- Campo de conexão recusado pelo servidor passou a avisar na tela, em vez de voltar ao
  valor anterior sem explicação.

**Correções**

- Uma análise que perdia a coordenação no meio do caminho deixa de postar review: se
  outro aparelho pode ter assumido o PR, nada sai no GitHub.
- Coordenação fora do ar faz a revisão automática ESPERAR, e não estacionar, porque
  esperar é o comportamento certo para uma falha que passa sozinha.
- Login que vence durante o uso deixa de deixar o canal pendurado por um minuto e
  meio: a reconexão passou a ser imediata.

## v2.58.1

Revisão que morre por login vencido parou de virar um veredito sobre o seu PR. Três correções na mesma cadeia, achadas num caso real de 10/09/2026.

**Correções**

- **A revisão que não conseguiu ler nada não vira mais uma lista de pendências.** Caso medido: a assinatura do Claude venceu, as quatro leituras em paralelo morreram antes de abrir o primeiro arquivo, e a sessão, que sobreviveu, devolveu um resultado bem-formado descrevendo a própria morte. Como ela não quebrou, nada no app percebeu falha: o Farol gravou aquilo como veredito, e o PR apareceu em "Precisa de você" com 24 pendências que ninguém tinha lido. Agora um resultado que não analisou NADA, sem uma linha escrita em lugar nenhum, e que aponta falha de credencial ou de rede, é tratado como o que é: falha. O PR volta para a fila com o motivo na cara, em vez de carregar uma acusação inventada. Revisão parcial que chegou a escrever algum achado continua sendo revisão, como sempre foi.
- **Login vencido volta a ser reconhecido como login vencido.** O app conhecia uma das duas frases que o Claude Code usa para dizer que a credencial caiu; a outra, a que aparece quando a renovação automática falha, não casava com nada e caía em "erro desconhecido do aplicativo". O Diagnóstico culpava o Farol por um problema que era da assinatura, e quem lia não tinha como saber que bastava refazer o login.
- **O Farol parou de brigar com o Claude Code pelo mesmo arquivo de configuração.** Ele gravava a permissão da pasta de trabalho por cima do arquivo aberto, sem a troca segura que o resto do app usa, e ainda reescrevia tudo a cada abertura por causa de um campo que o próprio Claude Code apaga quando salva. Resultado: os dois escrevendo no mesmo lugar o tempo todo, e o app avisando "arquivo ilegível" a cada boot. Agora a gravação é atômica e só acontece quando a permissão de fato falta.

## v2.58.0

Quem tem mais de uma conta do GitHub revisando sozinha para de ver uma delas monopolizar a fila. Junto, um bloco de correções em credencial expirada e na leitura do resultado da revisão.

**Novidades**

- **A fila passou a alternar entre as orgs em vez de atender por ordem de chegada.** O Farol sempre separou o trabalho por CONTA, então duas contas nunca disputaram vez entre si; o que não existia era divisão entre as ORGS de uma mesma conta. Uma org de alto volume comia o lugar sozinha e a org pequena esperava a fila inteira da grande esvaziar. Agora a próxima vaga vai para a org que está esperando há mais tempo, e dentro da mesma org continua valendo a ordem de chegada. Na prática: com dez PRs de uma org e um de outra, o PR sozinho entra na segunda vaga, não na décima primeira. Quem tem uma org por conta não vê diferença nenhuma, porque com uma org só o rodízio é exatamente a ordem de chegada.
- **Cada conta ganhou uma cota dentro do perfil de IA que ela usa.** O teto de gasto sempre foi do perfil, não da conta: duas contas apontando para o mesmo perfil dividiam um teto único, e a de alto volume queimava a cota do dia sozinha. A outra era barrada sem nunca ter tido uma revisão, e o aviso falava do perfil, então nem dava para ver quem tinha consumido. Agora o teto do dia é dividido entre as contas que usam aquele perfil, e o aviso diz quem cedeu a vez, para quem e quanto falta.
- **A cota só vale quando há disputa de verdade.** Se ninguém do outro lado está esperando, a conta segue sendo atendida até o teto do perfil, exatamente como antes. Dividir só faz sentido quando há o que dividir: nenhum dólar do teto fica sem ser gasto guardando a vez de quem não chegou. Vale a mesma regra em toda a feature: com fila, o Farol divide; sem fila, o que chegar é atendido.
- **Teto global de revisões simultâneas, opcional.** Um limite do total rodando ao mesmo tempo somando todas as contas, em Sistema > Automação. Vem desligado, que é o comportamento de sempre. Ligue se a máquina ou a API sentirem o volume: a vaga que liberar vai para a org que está esperando há mais tempo, não para a primeira da fila.
- **Um painel de Justiça de fila na aba Consumo.** Mostra, por org, quantos PRs esperam e quando ela foi atendida pela última vez; e, por perfil, cada conta contra a própria cota, marcando quem está cedendo a vez. Ele existe porque uma automação que cede a vez, vista de fora, é idêntica a uma automação quebrada: nos dois casos o PR fica parado e nada explica. O painel some sozinho quando não há rodízio nenhum a explicar.
- **Peso por conta, para quem não quer divisão igual.** No painel Contas, uma conta pode valer o dobro, o triplo ou a metade das outras no rateio da cota. O padrão é todo mundo igual.

**Melhorias**

- O aviso de orçamento deixou de ser um alerta passageiro que some: quando uma conta cede a vez, o motivo também fica registrado no log, com os dois lados nomeados.

Nada aqui muda o resultado de uma revisão. As três políticas mexem só em ORDEM e ADMISSÃO: um PR atendido mais cedo ou mais tarde recebe exatamente a mesma revisão, com os mesmos gates de aprovação de sempre.

**Correções**

- **Token OAuth expirado deixou de ser tratado como problema de rede.** A mensagem do provedor vem com um sufixo de tentativas de reconexão, e isso fazia a falha ser lida como transitória: o Farol relançava a revisão contra uma credencial que não ia funcionar, até esgotar as tentativas, e o PR parava com "falhou várias vezes seguidas". Agora a credencial expirada é reconhecida na primeira falha, e o card diz o que de fato resolve, que é renovar o login do perfil em Plano e chaves antes de clicar em Revisar. Vale também para os PRs que já estavam parados por tentativas esgotadas.
- **Um token OAuth solto no ambiente da máquina deixou de vencer o perfil escolhido.** O Farol já limpava as variáveis de chave, de URL e de diretório antes de cada sessão, mas não o `CLAUDE_CODE_OAUTH_TOKEN`, que passa por cima do login salvo no diretório do perfil. Na prática, um token expirado esquecido no shell se reinjetava em toda sessão nova e derrubava a revisão sem nada na tela explicar. Agora ele é removido junto com as outras, no ambiente e também dentro do shell no macOS e no Linux, onde o perfil do usuário é carregado depois.
- **Sessão que só produziu texto de progresso deixou de contar como decisão.** Uma resposta em prosa dizendo que está esperando lint, testes ou subagentes podia encobrir uma verificação interrompida ou uma ferramenta recusada, e o Farol seguia adiante como se tivesse um parecer. Agora, sem o resultado estruturado, a revisão fica explicitamente não concluída: não posta nada e não é relançada sozinha para repetir a ação que já tinha sido recusada. A falha ganhou nome próprio no Diagnóstico.
- **A leitura do resultado da revisão ficou mais rigorosa e mais previsível.** Ela aceita o JSON puro ou um único bloco marcado como `json`, e parou de confundir chaves de template no meio da prosa com o começo do objeto. Bloco ambíguo, não encerrado ou fora do contrato continua sendo recusado, em vez de virar um parecer meio lido.
- **O protocolo de revisão passou a exigir que as verificações necessárias terminem antes do parecer.** Quando alguma não puder concluir, a sessão devolve o envelope marcado como incompleto e pede decisão sua, em vez de omitir o resultado. Falha de lint do PR é evidência para a análise, não motivo para não entregar o parecer.
## v2.57.6

Conserta a conta dona da revisão em dois pontos e atualiza o Electron para a série 44, com prova de que o runtime instalado abre de verdade.

**Correções**

- **O card de "Precisa de você" some ao filtrar por conta.** A conta dona da revisão era descartada no caminho entre o motor e a tela, e sem ela o app tentava adivinhar pela organização do repositório. Em organização que não está cadastrada nas suas contas não havia palpite: o card aparecia em "Todas" e sumia ao escolher qualquer conta, sem erro e sem aviso. Em organização cadastrada o palpite acertava por coincidência, e por isso a falha ficou escondida.
- **A conversa do PR passa a agir pela conta dona daquele PR.** Ao conversar sobre um PR de organização não cadastrada, a sessão caía na sua conta principal, e num repositório privado que essa conta não enxerga a postagem morria com "não encontrado". O app já sabia de quem era o PR e jogava essa informação fora; agora ele a usa, e a conta principal deixou de ser o palpite.

**Melhorias**

- **Electron atualizado da série 43 para a 44**, que é a base do aplicativo de janela.
- **A instalação e a atualização conferem o runtime antes de dar por pronto.** A compatibilidade da versão distribuída passou a ser decidida por uma regra única, usada tanto pelo instalador quanto pelo update, e pacote sem requisito declarado ou com faixa fora do formato suportado recusa de forma explícita, pedindo o instalador completo, em vez de instalar algo que não abriria. O CI ganhou provas de execução real do Electron nos três sistemas, incluindo a assinatura necessária no macOS.

## v2.57.5

Completa a v2.57.4: PR que já estava estacionado antes dela também ganha o aviso no card.

**Correções**

- **PR estacionado antes da v2.57.4 também aparece avisado.** O arquivo antigo guardava só a chave, sem hora nem motivo, e a v2.57.4 só desenhava o aviso quando havia motivo: o estoque que já estava parado (o próprio biud-core#317 que motivou o conserto) continuava idêntico a um PR nunca revisado. Agora ele aparece como "parou antes desta versão, sem motivo registrado", com a mesma lembrança de que o botão Revisar tenta de novo.

## v2.57.4

Correções no estacionamento da revisão automática: o card da fila passa a dizer quando e por que a revisão parou, morte por provedor de IA indisponível deixa de estacionar o PR, e a poda do estacionamento exige duas ausências seguidas do panorama.

**Correções**

- **O card diz quando e por que a revisão automática parou.** Caso real de 03/09/2026 (biud-core#317, no Farol de um colega): a sessão abriu às 13:14, morreu às 13:21 sem postar nada, e o PR voltou para "Sua fila" idêntico a um PR que nunca foi revisado. O único rastro era um toast de cinco segundos e uma linha no Diagnóstico, e o PR ficou duas horas parado enquanto o mesmo Farol revisava os vizinhos. Agora o estacionamento guarda a hora e o motivo (falha, cancelamento, orçamento estourado ou tentativas esgotadas) e o card mostra isso embaixo do título, lembrando que o botão Revisar tenta de novo. O arquivo de estado passou a guardar os motivos junto das chaves; o formato antigo continua sendo lido.
- **Provedor de IA fora do ar não estaciona mais o PR.** "API Error: 529 Overloaded" e os demais 5xx da API caíam em falha desconhecida, que é permanente por desenho, e o PR ficava esperando clique. Sete sessões morreram assim na mesma manhã de 03/09. O próprio texto do provedor diz que é temporário: agora a classe é transitória, o PR volta para a fila e relança sozinho com o teto de três tentativas, retomando a sessão interrompida quando há sessão para retomar. A v2.57.3 já cobria a morte depois de reconexões visíveis; esta cobre o resultado de erro que chega sem reconexão.
- **A poda do estacionamento exige duas ausências seguidas.** A busca do GitHub é índice, e índice atrasado responde "não achei" sobre PR aberto. Uma ausência bastava para tirar a chave do estacionamento, o ciclo seguinte relançava a sessão fadada à mesma falha, e ela estacionava de novo. É a leitura mais provável das sete relançadas do biud-esg#268 em 83 minutos, sem commit novo. Agora vale a mesma régua da poda da autoanálise: duas medições seguidas concordando.

## v2.57.3

Correções de comportamento esperado: check obrigatório vermelho deixa de sair como aprovação sozinha, em qualquer política; a autoanálise dos seus PRs deixa de sumir sozinha (ela é guardada, e "Ocultar análise" passou a ocultar de verdade); e falha de rede na sessão autônoma deixa de estacionar o PR esperando você.

**Correções**

- **Aprovação não sai mais com a pipe reprovando.** A regra "CI vermelho não aprova" só existia no protocolo da sessão, e a política de "aprova com ressalvas" passava por cima dela: a revisão devolvia "precisa de você" escrevendo no próprio relatório que o merge estava travado, e o app postava o APPROVE mesmo assim. Caso real de 02/09/2026: aprovação postada com o check obrigatório de auditoria vermelho, e o PR mergeado por bypass de admin três minutos depois, com a aprovação servindo de cobertura. Agora o app lê o estado dos checks obrigatórios da branch de destino na saída da revisão (a mesma leitura que o gate de entrada já fazia) e segura a aprovação quando qualquer um está em falha, inclusive na revisão iniciada pelo botão Revisar, que atravessa o gate de entrada por desenho. Check ainda rodando não segura, e leitura que falha não inventa CI vermelho. A decisão vai pra sua mesa com o motivo nomeando o check.
- **Gatilho declarado no tipo é gatilho provado.** O protocolo do revisor rebaixava para ressalva um defeito no fluxo principal da feature "por não ter provado que o backend produz aquele valor", quando o valor estava declarado na própria união de tipos do código. Agora o ônus de tratar um valor que o código declara possível é do PR, e defeito assim no fluxo principal é bloqueio. Contestação passada do autor calibra o tom, nunca a severidade.
- **CI vermelho segura o veredito da sessão, não só a decisão.** O protocolo passa a mandar a sessão escrever no corpo da aprovação que ela vale para o código e que o merge espera a pipe verde, em vez de aprovar em silêncio com a falha registrada só no relatório interno.
- **"Ocultar análise" apagava a análise.** O botão prometia recolher da tela ("é só sua, some da tela; dá pra reanalisar quando quiser") e por baixo removia o registro do disco. O relatório, as dicas e a evidência que uma sessão paga produziu morriam num clique que parecia reversível, e recuperar exigia reanalisar, ou seja, pagar de novo para reproduzir o que já tinha sido pago. Agora ocultar é só visual, a análise fica guardada e o botão vira **Mostrar análise**, que a traz de volta sem custar nada.
- **Commit novo no PR não apaga mais a análise inteira.** O que envelhece com um push é o veredito, não o texto: o relatório continua descrevendo o código que foi lido. A análise agora fica, marcada como **desatualizada**, com um aviso no topo dizendo exatamente isso. O Merge continua indisponível, porque veredito vencido não autoriza nada, e o motivo aparece escrito no botão.
- **A remoção silenciosa acabou.** Quando o PR saía da lista de PRs seus abertos, a análise era apagada sem uma linha de log, sem carimbo no Consumo e sem nada na tela: era o único caminho em que ela sumia sem deixar rastro. Agora a remoção é registrada, e só acontece depois de duas buscas seguidas confirmarem a ausência, porque a busca do GitHub é índice e índice atrasado já respondeu "não achei" sobre PR que estava aberto.
- **O gasto de uma análise que envelheceu deixa de ser contado como perda total.** Na aba Consumo ele aparece como parcial, e não como descartada: a sessão não liberou merge, mas produziu um relatório que continua na tela.
- **Falha de rede na sessão autônoma: morte após retries de API e estouro do teto de 30 min agora são transitórios** (voltam pra fila e relançam sozinhos, teto de 3) em vez de estacionar o PR.
- **O relançamento retoma a sessão que caiu, em vez de reler o PR do zero.** O Farol guarda a sessão da revisão assim que ela nasce e, quando a queda é transitória, relança com `--resume` pedindo a continuação dela: o que já foi lido e verificado não é pago de novo. Sem sessão recuperável, recomeça do zero como antes. Se o PR ganhou commit novo durante a espera, a retomada também é descartada e a revisão lê o head atual do zero, porque continuar ali seria pedir pra não reler justamente o que mudou. A retomada acontece nas revisões feitas pelo Claude: no caminho do Codex o Farol não recebe o identificador da sessão, então não há sessão pra retomar e o relançamento lê do zero (o teto de 3 tentativas vale nos dois casos).

## v2.57.2

Fecha as três pendências que o check-up tinha deixado registradas em vez de resolvidas.

**Correções**

- **Aprovação em branco não sai mais sozinha.** O gate exigia texto para reprovar sozinho (corpo ou comentário de linha) e não exigia para aprovar, então uma aprovação sem uma palavra sairia no PR assinada por você. Conferido antes de fechar: as doze aprovações automáticas mais recentes têm de 651 a 2886 caracteres, então isto não segura nada que hoje passa; segura o envelope que veio quebrado, que agora chega como decisão sua, com o motivo escrito.
- **O rascunho solto na raiz do workspace também passou a ter prazo.** A limpeza anterior cobria só o `tmp/`, e sobraram 331 MB em 16.638 arquivos um nível acima (clones e patches que as sessões largaram ali). Agora o Farol também poda a raiz no boot, preservando o que ele mesmo semeia, o `state` e o `tmp`. A lista do que preservar é derivada do próprio template, e não escrita à mão: se o template ganhar um arquivo novo, ele já nasce protegido. E se o Farol não conseguir ler o template, ele não apaga nada, porque sem saber o que preservar não se apaga.
- **"Parte do PR ficou sem análise" deixa de aparecer quando o problema é o instrumento.** Em sessões do Codex, que não reportam leitura de arquivo, a cobertura nunca podia ser observada, e o Merge da autoanálise culpava a análise por isso. O botão continua indisponível, porque sem prova de leitura não se libera merge, mas a linha agora diz a verdade.

## v2.57.1

Revisao automatica de PR de sync entre branches continuas do gitflow.

**Melhorias**

- O protocolo de revisao aprende o "sync de linhagem": PR que promove uma branch continua do gitflow para outra (release para production, homologation para development) e que antes era tratado como um pacote gigante sem card, caindo sempre em "Precisa de voce". Agora a revisao prova a PROCEDENCIA (todo commit do diff chegou por PR ja mesclado ou tag publicada) em vez de reler o pacote arquivo a arquivo, e um sync verificado sai aprovavel limpo, com os PRs e tags de origem citados como ancora. Commit sem procedencia continua sendo lido como escopo normal e vira o assunto do review. Motivado por caso real: um fast-forward de release para production com o pacote inteiro de uma versao ja publicada ficou preso esperando clique em todos os Farols do time.
## v2.57.0

A revisão automática espera os checks obrigatórios ficarem verdes, e quem tem pressa continua tendo o botão.

**Novidades**

- **O Farol só começa a revisar sozinho quando 100% dos checks obrigatórios do PR estão verdes.** Sugestão do Guilherme, a partir de dois desperdícios que ele mediu no dia a dia: o Farol começava a revisar, alguém clicava em "Update branch", entrava commit novo e a sessão inteira virava lixo; e o Farol aprovava, a pipe quebrava depois, e o ciclo de correção custava outra revisão. Esperar a pipe fechar resolve os dois, porque um PR com os obrigatórios verdes é um PR que parou de se mexer.
- **Obrigatórios, e não todos, e essa distinção é o que faz a regra funcionar.** O Farol lê da própria branch de destino quais checks ela exige, então um check que vive vermelho sem ser exigido (o caso do `sonar` em alguns repositórios) não segura nada. Exigir tudo verde nunca revisaria esses repositórios.
- **Quem tem pressa não espera.** O botão Revisar atravessa o gate sem consultar nada, como sempre fez. E quando o Farol segura, ele avisa uma vez dizendo o que falta (o check, e se está rodando, vermelho ou nem começou) e lembrando que o botão continua valendo.

**Melhorias**

- Uma rodada de check relançada deixa de ser confundida com a que falhou antes. Quando o mesmo check aparece mais de uma vez no PR (job relançado), vale a rodada mais recente; contar as duas travaria o PR por uma falha já corrigida.
- Falta de dado nunca segura: repositório sem check obrigatório, ou leitura que não deu certo, seguem revisando na hora, como antes.

## v2.56.6

A conta do Consumo passa a fechar: nada gasto fica invisível, e nada descartado é contado como sucesso.

**Correções**

- **Sessão que morre no meio deixa de sumir da conta.** O consumo só era registrado quando a sessão chegava ao fim e reportava o total. Sessão interrompida antes disso (cancelamento, tempo esgotado) não gerava registro nenhum, e os tokens já gastos ficavam fora da tela **e fora do teto de orçamento**, que é justamente o mecanismo que deveria enxergar esse dinheiro. Agora o Farol soma o gasto mensagem a mensagem enquanto a sessão roda, e registra o que houve mesmo quando ela não termina.
- **Custo estimado nunca se disfarça de medido.** O valor em dólar só existe no relatório final da sessão; as mensagens trazem token e nunca custo. Então uma sessão interrompida tem token medido e custo estimado, e a tela diz qual é qual: o valor aparece com `~` e explica de onde veio ao passar o mouse. A taxa usada não vem de tabela de preço nenhuma, vem das suas próprias sessões concluídas do mesmo tipo e modelo, então ela se corrige sozinha quando o preço muda. Conferida contra o seu histórico: o valor estimado fica sem viés (fator mediano de 1,00x) e dentro de 2x do real em 72% a 86% dos casos, o que é impreciso o suficiente para nunca ser confundido com medição e útil o suficiente para o teto parar de ser cego.
- **Análise descartada deixa de aparecer como sucesso.** Quando entra commit novo e o resultado da autoanálise é jogado fora, o gasto existiu e não virou nada; ele era gravado como concluído, indistinguível de uma análise que serviu. Em 30/08 foram US$ 64,81 assim, com a aba mostrando sucesso em todas as sessões. Agora esses dois casos têm nome próprio na coluna Estado (`descartada` e `parcial`), inclusive quando o descarte só é percebido ciclos depois.
- **A aba Consumo passa a responder quanto do gasto virou resultado.** Uma linha ao pé da tabela soma o que não virou nada e quanto do custo é estimativa, sobre o registro inteiro. Ela só aparece quando há o que dizer.

## v2.56.5

O rascunho que as sessões deixam no workspace passou a ter dono, e por isso passou a ter prazo.

**Correções**

- **O Farol apaga sozinho o rascunho antigo das sessões.** As sessões de revisão criam material próprio em `~/.farol/workspace/tmp` (clone de repositório, patch avulso, cópia para comparar), e nada olhava para aquilo. O app já limpava o que ele mesmo cria, e a assimetria não era descuido: aquele diretório não tinha dono no código. Medido em 31/08/2026 numa instalação de uso diário: 4,0 GB em 394.683 arquivos, o mais novo com quatro dias. Agora, no boot, o que passou de sete dias sai. O prazo é folgado de propósito, porque uma sessão vive no máximo trinta minutos, e a limpeza é best-effort: diretório travado tenta de novo na próxima abertura, e nunca derruba a subida do app.

## v2.56.4

A revisão automática parava sozinha por um gasto que ela não fez, e a tela não contava.

**Correções**

- **A autoanálise para na hora em que entra commit novo, em vez de rodar até o fim pra ser descartada.** O resultado dela vale para o commit que ela leu, então commit novo no meio sempre invalidou a análise; só que a conferência acontecia no fim, depois de a sessão inteira ter sido paga. Em 30/08/2026 isso jogou fora oito de dez análises num único dia. Agora o Farol interrompe a análise no ciclo em que percebe o commit novo e diz por quê, em vez do aviso genérico de cancelamento.
- **O teto de gasto estourado aparece na tela do Radar e no log.** Quando o perfil passa do teto, a revisão automática pausa (o comportamento é esse desde sempre), mas a fila vazia continuava dizendo que o Farol estava monitorando, e o único aviso era um alerta passageiro. Agora a fila vazia diz que a automação está pausada, por qual perfil e com quanto de quanto, e o bloqueio entra no log que alimenta o Diagnóstico.
- **A contagem de "aprovou sozinho hoje" passou a dizer a verdade.** Ela somava também o que você mesmo mandou postar pelo chat e contava cada rodada de um mesmo PR como um PR diferente. Num dia em que o Farol aprovou 2 PRs por conta própria, a tela dizia 5.
- **Uma revisão que refina o próprio parecer deixa de travar a aprovação automática.** Quando a mesma sessão reavaliava uma afirmação e mudava o veredito segundos depois, o Farol lia aquilo como discordância entre rodadas e segurava o PR para sempre. Discordância agora é entre sessões diferentes, que é o que ela sempre quis dizer.
- **A análise dos seus PRs passou a registrar a qual commit cada verificação pertence.** Sem isso, verificação feita sobre código antigo continuava valendo como prova do código atual, nos dois sentidos: um ponto refutado que já tinha sido corrigido bloqueava o Merge daquele PR para sempre, e um ponto confirmado sobre trecho já alterado liberava o Merge sobre código que ninguém conferiu.
- **A limpeza de etiqueta presa no boot voltou a funcionar.** Ela roda quando o app morre no meio de uma revisão e nunca removeu nada, porque acontecia antes de o Farol resolver as credenciais. Etiqueta presa faz os Farols do time saírem de cena naquele PR sem que ninguém esteja revisando.
- **Rodada que não conseguiu confirmar o commit deixa rastro.** Ela continua acontecendo (falha de rede nunca derruba a revisão), mas era invisível, e é ela que abre caminho para uma segunda aprovação no mesmo commit.
- **Envelope incompleto passou a ser explicado como envelope.** Quando a sessão terminava sem o parecer pronto, o cartão dizia apenas "precisa da sua atenção", o que fazia o problema parecer do código revisado. E "a sessão não devolveu JSON" agora separa resposta vazia de resposta sem o formato esperado, que são causas diferentes.
- **O registro de comandos disparados parou de crescer sem limite.** Ele é opcional e serve para diagnóstico, mas nada o rotacionava: no dia da medição estava com 60 MB.

## v2.56.3

Destaques e Entregas passam a existir só quando você escolhe habilitá-los em Sistema.

**Novidades**

- **Destaques do time agora é opt-in de verdade.** Desligado, o Farol oculta a aba, bloqueia o kudos e remove do prompt de revisão o trabalho de procurar ou produzir elogios; não é só uma diferença visual. Ao habilitar em **Sistema > Preferências**, novas revisões voltam a alimentar a visão sem apagar nem adulterar o histórico existente.
- **Você também entra nos Destaques.** Com a função ligada, a autoanálise dos seus próprios PRs pode registrar um destaque. Data, pessoa e PR são atribuídos pelo Farol a partir da conta autenticada e do PR observado, nunca pelo texto produzido pela IA.
- **Entregas também passa a ser opt-in.** Desligada, a aba não aparece e a rota não faz a busca de PRs mergeados. Essa visão não usa IA, mas a mudança evita chamadas ao GitHub e processamento local quando ninguém a utiliza.

**Melhorias**

- O gate local do `eng-behaviour` passa a encontrar corretamente a raiz principal quando roda numa worktree, sem aceitar por engano um repositório-pai de outra cópia. O check de sintaxe também restringe a exceção do template ao caminho exato.

## v2.56.2

Identidade: o token do GitHub que estiver no ambiente da sua máquina deixa de valer por cima da conta que o Farol resolveu.

**Correções**

- **Token do GitHub exportado no seu terminal deixa de entrar nas ações do Farol.** O app monta o ambiente de cada comando `gh` a partir do ambiente da máquina, então um `GH_TOKEN` (ou `GITHUB_TOKEN`) exportado no seu shell viajava junto. Nas chamadas em que o Farol não tinha token resolvido, o `gh` saía agindo como o dono daquela variável, sem nada na tela e sem linha no log. As duas variáveis passam a ser apagadas antes de o token da conta entrar, e "sem token" volta a significar o que sempre quis dizer, que é o `gh` usar o login dele mesmo. Com conta e token normais, nada muda.
- **O Diagnóstico deixa de ficar verde por um token que o Farol não usaria.** Sem conta configurada, o check de autenticação do GitHub perguntava de um jeito que aceita o token do ambiente, então ele podia dizer "autenticado" enquanto nenhuma ação usaria aquela credencial. Agora ele pergunta no mesmo ambiente em que o app age, e responde pela identidade certa.
- Efeito colateral útil pra quem desenvolve o Farol: a suíte deixou de depender de a máquina não ter `GH_TOKEN` exportado. Quem usa o `gh` no dia a dia via o gate local reprovar com cara de regressão do código.

## v2.56.1

Higiene: o instalador de macOS deixa de depender de alguem lembrar, e o parecer da autoanalise passa a ter um campo so.

**Correcoes**

- **A publicacao passa a construir e anexar o instalador de macOS sozinha.** (A primeira versao deste passo abortava a publicacao: o download escreve a barra de progresso no canal de erro, e o script trata isso como falha fatal. Pego rodando de verdade, corrigido antes de publicar.) Ate aqui isso era um lembrete impresso no fim do script, e o resultado foi previsivel: tres releases seguidas sairam sem o anexo, e quem fosse instalar no Mac pela primeira vez nao tinha por onde. Lembrete que depende de disciplina nao e processo. Se a maquina que publica nao tiver bash, a release sai sem o anexo como antes, mas agora avisando alto em vez de em silencio.
- **O parecer da analise passou a viver num campo so.** "Aprovavel" era gravado duas vezes, em dois campos que diziam a mesma coisa; agora um deriva do outro na leitura. Analise antiga continua sendo lida como sempre, sem migracao.

## v2.56.0

O Jira deixa de ser obrigatorio pro Merge da autoanalise.

**Novidades**

- **Repo sem card volta a poder mergear pelo app.** A versao anterior exigia card atendido pra liberar o Merge, e em repo que nao usa Jira isso nunca acontecia: o botao ficaria indisponivel pra sempre, com "atendimento ao card nao comprovado" como unico motivo. Agora, quando NAO EXISTE card a cobrar (recurso de Jira desligado, organizacao sem site ligado, ou PR sem chave de card no titulo, na branch e no corpo), o requisito simplesmente nao se aplica.
- **A distincao que faz isso ser seguro:** quem decide se EXISTE requisito de card e o Farol, que e quem chama o Jira e sabe por que nao leu. Card que existe e o Farol nao conseguiu ler (credencial recusada, Jira fora do ar, card inexistente, sem permissao) continua segurando o Merge, porque ali a resposta e "nao sei", nao "nao ha". E card que a analise diz que NAO foi atendido continua bloqueando, mesmo em repo sem cultura de card: dispensar o requisito nunca apaga um achado.

## v2.55.1

Conserto do que a v2.55.0 prometia: o subagente de review nao sabia ler o escopo, entao a cobertura podia nunca ser comprovada.

**Correcoes**

- **O agente que faz a leitura do PR passou a ler do escopo que o Farol prepara.** A v2.55.0 mandou a analise abrir arquivo por arquivo, mas o trabalho de leitura e delegado a um subagente que tinha instrucao propria de baixar o diff inteiro num arquivo so. Na pratica a leitura por arquivo podia nunca acontecer e o Merge ficaria indisponivel pra sempre, sem o usuario entender por que. A instrucao e condicional: com escopo preparado le de la, um arquivo por vez; sem escopo (a revisao comum) segue como sempre.

**Prova de campo**

- A autoanalise rodou de ponta a ponta contra um PR real, com sessao de verdade: 3 arquivos no escopo, 3 abertos e observados pelo Farol, 3 verificacoes empiricas registradas, e a evidencia amarrada ao commit analisado. Ate aqui o mecanismo so tinha prova de laboratorio.

## v2.55.0

O botao Merge de "Meus PRs" volta a funcionar, agora sobre evidencia que o proprio Farol observa.

**Novidades**

- **A autoanalise volta a poder liberar o Merge**, e so quando o Farol tem prova propria: qual commit foi analisado, se a sessao terminou, quais arquivos ela de fato abriu e o que a verificacao empirica devolveu. O parecer da analise continua na tela, e continua sem autorizar nada.
- **A cobertura passou a ser medida, nao declarada.** O Farol grava o patch de cada arquivo do PR num diretorio proprio e a analise le dali, um arquivo por vez. Arquivo que ela nao abrir conta como nao analisado, e nao existe nada que ela possa escrever pra aumentar esse numero. Ela pode DIMINUIR: quando abre um arquivo e ainda assim nao consegue avalia-lo (binario, patch ausente), ela declara e a cobertura cai.
- **A autoanalise passou a verificar de verdade.** O mecanismo de checagem empirica que existia so na revisao oficial agora vale pra ela tambem, com registro proprio: verificacao que refuta uma afirmacao derruba a elegibilidade, e verificacao que ficou faltando vale como "nao sei", nunca como aprovacao.
- **O card do Jira passou a ser lido pelo Farol** tambem na autoanalise, como ja era na revisao. Antes a sessao ia buscar sozinha, o que variava a cada rodada; agora vem pronto, delimitado e marcado como dado a conferir.

**Melhorias**

- **A analise pode investigar com git de novo.** A regra antiga proibia qualquer comando git, o que impedia justamente a verificacao que da valor a ela. O que continua proibido e MUTAR: nada de escrever no seu repositorio ou trocar a sua branch. Experimento que precise disso roda em copia descartavel.
- **A evidencia esta amarrada ao commit analisado.** Prova produzida para um commit nao vale para outro, e a falta dessa amarra tambem reprova. E uma checagem diferente da que ja existia no instante do merge, e as duas continuam valendo.
- **O envelope da analise passou a ser conferido na forma.** Veredito fora do vocabulario, lista que veio como texto ou como nulo, e "atende ao card" escrito como texto em vez de sim/nao sao recusados na entrada. Ausencia deixou de virar lista vazia, que e a afirmacao mais forte possivel ("nao achei nada") e era exatamente como dado invalido virava aprovacao.

**Correcoes**

- Campo de confianca da autoanalise, que nao tinha nenhum consumidor, saiu do registro.

## v2.54.8

O botao Merge de "Meus PRs" deixa de ser autorizado pela opiniao da analise.

**Correcoes**

- **O merge do seu proprio PR passa a ser decidido por evidencia, nao pelo veredito da sessao.** Ate aqui o unico gate de qualidade de todo o caminho era um "aprovavel" verdadeiro ou falso que a propria analise produzia, e o mesmo gate servia o "Merge (admin)", que bypassa a protecao da branch. A protecao do repositorio deixava de ser a segunda barreira justamente onde a decisao de qualidade era a mais fragil. Agora o Farol calcula a elegibilidade sobre o que ele mesmo consegue observar (cobertura da leitura, desfecho da sessao, verificacao e card), e o veredito da analise continua na tela como parecer, sem autorizar nada.
- **Falta de evidencia passa a valer como "nao sei", nunca como "pode".** Analise que nao terminou, cobertura nao comprovada ou card nao lido deixam o PR inelegivel, em vez de passarem despercebidos.
- **A regra vivia copiada em quatro lugares e agora tem um endereco so.** O gate do merge, o filtro que decide de quais PRs o Farol consulta a mergeabilidade no GitHub, a leitura feita logo apos a analise e o botao da tela liam a mesma condicao escrita quatro vezes, o que fazia corrigir um lugar deixar os outros de pe. A tela passou a consumir a elegibilidade calculada pelo Farol em vez de decidir por conta propria.

- **O botao desabilitado passou a dizer por que.** Em vez de sumir ou ficar em "verificando" pra sempre, ele explica em uma frase que a autoanalise ainda nao comprova qualidade suficiente e lista os motivos em portugues ("Sem cobertura comprovada", "Atendimento ao card nao comprovado").

**Atencao**

- **Nesta versao o botao Merge fica indisponivel em todos os PRs, de proposito.** A analise ainda nao produz a evidencia que o gate novo exige, entao nenhuma analise, nem as antigas nem as novas, libera merge; o botao explica isso na propria tela. A elegibilidade volta quando o FAROL passar a observar por conta propria cobertura, desfecho da sessao e verificacao. Nao e a analise que vai passar a declarar isso: quem se autodeclara completo devolve ao modelo exatamente a autoridade que esta versao tirou dele. O modelo segue podendo REDUZIR a cobertura observada ("nao consegui ler X"), nunca amplia-la. Enquanto isso, o merge pelo proprio GitHub segue normal.

## v2.54.7

Sem mudança de comportamento: esta versão só carrega documentação e uma trava de
desenvolvimento. Se você usa o Farol, nada muda para você.

**Melhorias**
- **O servidor do Jira ganhou teste de verdade.** Até agora ele era o único
  componente que roda como programa separado sem nenhum teste que o executasse:
  os testes liam arquivos de configuração e concluíam que estava certo. Foi por
  isso que o defeito da v2.54.6 passou pelo gate. Agora existe um teste que
  conversa com o programa de verdade e confere que ele responde, e que sem a
  configuração certa ele não responde.
- **Nada sobe mais sem o gate local passar.** `npm run hooks:install` liga uma
  verificação que roda sintaxe, qualidade e a suíte antes de qualquer envio, e
  recusa envio direto para a linha principal: tudo passa a entrar por pull
  request, que é o que faz a checagem nos três sistemas acontecer ANTES e não
  depois. O guia do mantenedor foi atualizado junto, incluindo o que essa
  verificação local não cobre e por quê.

## v2.54.6

Revisão com Jira cadastrado volta a funcionar na cópia instalada, no Mac e no
Windows.

**Correções**
- **O Jira parou de estourar "Unable to find Electron app".** Eram dois problemas
  somados, e cada um sozinho já quebrava. Primeiro, os instaladores não copiavam a
  pasta `tools/` para a cópia instalada, então o servidor local do Jira não existia
  lá, embora viajasse no pacote desde a v2.53.2. Segundo, mesmo com o arquivo no
  lugar o Farol chamava o binário do Electron sem avisar que ele deveria agir como
  Node, e o Electron tentava abrir o arquivo como se fosse um aplicativo. Os dois
  estão corrigidos; a instalação e a atualização passam a levar a pasta, e ela é
  ignorada com segurança quando não existe na origem, em vez de apagar o que já
  estava lá. Correção do Guilherme, encontrada no Mac dele.

**Melhorias**
- **O teste que protege essa pasta parou de depender da ordem da lista.** Ele
  procurava o nome no arquivo inteiro e só reconhecia a pasta quando ela era a
  última da lista, então reorganizar a lista reprovava o teste sem nada ter
  quebrado. Agora ele lê a lista do laço que copia de verdade e verifica só a
  presença. Confirmado por mutação nos três instaladores.

## v2.54.5

A autoanálise volta a ser exclusivamente por clique, desfazendo a v2.54.4.

**Correções**
- **Autoanálise não relança sozinha.** A v2.54.4 fazia a análise invalidada por
  commit novo ser refeita automaticamente. Isso contraria a regra do produto:
  analisar o próprio PR é decisão de clique, sempre, e o descarte silencioso do
  resultado é o comportamento pretendido, não um defeito. O relançamento
  automático foi removido inteiro, junto com o estado que ele guardava. Quando um
  commit invalida a análise, o card volta a "não analisado" e espera você.

## v2.54.3

Dois furos de autonomia fechados: commit novo no meio da revisão não exige mais
clique, e label de revisão presa não cala mais o Farol.

**Correções**
- **Commit novo durante a revisão volta a se resolver sozinho.** Quando o autor
  empurra código enquanto a sessão lê o PR, o Farol não posta (o texto falaria do
  código anterior) e agenda um round novo sobre o head atual. Esse round estava
  sendo cancelado em silêncio: a marca de "já rodei neste head" era gravada antes
  de o round acontecer, então bastava o PR estar momentaneamente segurado para a
  revisão automática morrer naquele head e passar a depender de clique, e o clique
  levava ao mesmo lugar. Agora a marca só é gravada quando o round realmente
  acontece; se o motivo da espera some, o Farol relança sozinho na janela seguinte.
- **Label de revisão em andamento agora tem validade.** A `<conta>:revisando` é
  removida no fim da sessão, mas isso não acontece quando o app morre no meio
  (queda, encerramento, reinício de atualização). A label ficava no PR para sempre
  e todo Farol da equipe entendia "já tem alguém revisando" e pulava, sem ninguém
  estar revisando de fato. Duas frentes: uma label alheia que este Farol vê há mais
  de uma hora passa a ser tratada como abandonada, e no boot o Farol remove as
  labels que ele mesmo deixou presas.

## v2.54.2

Conserto no gate de consciência: review de ferramenta voltou a não contar como
pessoa, e as recusas silenciosas passaram a deixar rastro no log.

**Correções**
- **O Acrity voltou a ser reconhecido como ferramenta.** O gate de consciência
  identificava ele só pelo nome curto que aparece na label; na lista de reviews
  o GitHub devolve o login completo do bot, que não casava com nome nenhum.
  Resultado: a reprovação da ferramenta contava como reprovação de gente e
  segurava a revisão automática do PR até alguém clicar, sem dizer por quê.
  Agora a identificação usa três provas independentes (o tipo de conta que a
  própria API informa, o sufixo de bot no login e o nome cadastrado), e vale
  para qualquer bot de review, não só o Acrity.
- **O motivo de não ter revisado passa a ficar no log.** Duas situações
  terminavam sem rastro algum: o automático segurado pelo histórico do head e a
  revisão que rodou inteira mas não postou porque o código mudou no meio da
  sessão. Vistas de fora, as duas são iguais a uma revisão que morreu. As duas
  agora escrevem no `farol.log` quem segurou, qual head e o que mudou.

## v2.54.1

Calibração do gate de consciência lançado na v2.54.0.

**Correções**
- **Uma aprovação não segura mais a automática.** O fluxo do time usa até duas
  aprovações por PR, então com uma só a revisão automática ainda é útil como a
  segunda; o bloqueio por aprovação passa a valer quando o head já tem as duas.
  Reprovação de pessoa continua segurando na primeira, e cada pessoa conta pelo
  último estado dela no head: quem pediu mudanças e depois aprovou conta como
  aprovação, não como as duas coisas. Review de ferramenta segue fora da conta.

## v2.54.0

O review automático ganhou consciência do estado do PR, e a label de revisão em
andamento voltou a ser visível.

**Novidades**
- **Gate de consciência do review automático.** Antes de gastar uma sessão, o
  Farol olha o head atual do PR: se já existe aprovação ou pedido de mudanças de
  uma pessoa (review de ferramenta não conta), a revisão automática não roda e o
  PR fica na fila aguardando o seu clique, com um aviso único no app. Commit
  novo zera esse histórico e a automação volta a valer, sempre conforme a
  configuração da conta. O botão Revisar continua valendo em qualquer situação.
- **Ver alguém revisando sempre segura o automático.** Caiu a exceção que
  mandava revisar por cima quando quem pegou o PR não cobria a sua exigência de
  dono de código: agora, com outra pessoa revisando, o PR espera a sua ação
  manual. O guarda que impede co-assinar onde você é a autoridade do repositório
  continua de pé.

**Correções**
- **A label `<conta>:revisando` voltou.** A v2.53.9 a tinha trocado por um sinal
  invisível; a decisão final é que a label visível é desejada, porque deixa o
  time ciente de que a revisão está acontecendo. Ela volta a ser aplicada no
  início da revisão e removida no fim, criando a label no repositório quando
  faltar, como antes. O que segue proibido é texto público não-humanizado: o
  comentário fixo de "não vou duplicar a revisão" continua removido, e as refs
  da v2.53.9 seguem sendo lidas por uns tempos só para a transição.

## v2.53.9

Nenhum rastro de automação aparece mais publicamente no GitHub: a revisão em
andamento deixou de ser sinalizada por label no PR e o comentário de pulo
deixou de existir.

**Correções**
- **A label pública `<conta>:revisando` morreu.** Ela ficava visível na página
  do PR enquanto a revisão rodava (e os eventos de adicionar/remover ficam para
  sempre na timeline), o que denunciava a automação; em 28/08/2026 isso vazou de
  verdade num PR de trabalho. O sinal de revisão em andamento agora é uma ref
  git invisível na interface do GitHub (`refs/farol/revisando/...`), com
  validade de 1 hora e coleta automática de refs órfãs. Cópias antigas ainda
  escrevem a label e só leem labels; esta versão lê os dois sinais e escreve só
  o invisível, então a coordenação de "um Farol por PR" segue funcionando na
  transição.
- **O comentário público de pulo ("não vou duplicar a revisão") foi removido.**
  Era um texto fixo, igual em toda conta e todo PR, postado minutos depois do
  sinal alheio subir: qualquer pessoa percebia o padrão. A saída de cena
  continua durável e registrada, e o aviso agora é um toast no app, sem nada
  público no GitHub.

## v2.53.8

Correção de acabamento no macOS: o app deixa de aparecer com a identidade
genérica do Electron.

**Correções**
- **Nome correto no macOS.** O app deixa de aparecer como `Electron` na barra de
  menu/Cmd-Tab: o processo agora declara `Farol` no boot e o instalador ajusta a
  identidade visível do bundle interno do Electron preservado nos updates.

## v2.53.7

Automação e consumo agora tratam Claude Code e Codex CLI como provedores
independentes, sem misturar modelo, esforço ou orçamento em dólares.

**Novidades**
- **Modelo e raciocínio próprios do Codex.** Sistema → Automação ganhou um
  seletor Claude Code/Codex. Cada lado preserva sua escolha, e o Codex oferece
  os modelos GPT atuais e os esforços `minimal`, `low`, `medium`, `high` e
  `xhigh` aceitos pelo CLI.
- **Consumo Codex identificável.** As sessões autônomas do Codex entram nos
  gráficos e na lista de sessões com os tokens, o tipo de operação e o modelo
  realmente enviado. Quando o modelo fica no padrão do CLI, o Farol registra
  `Codex (padrão)` em vez de atribuir incorretamente um modelo Claude.

**Correções**
- **Sem orçamento fictício em US$ para o plano ChatGPT.** O perfil Codex não
  mostra nem aplica teto em dólares: o CLI informa tokens, mas não expõe saldo
  da cota ou custo por sessão. A tela explica essa limitação e o orçamento de
  Claude não bloqueia execuções Codex.
- **Retomada de conversa no Codex.** O round 2 e o chat agora usam a sintaxe
  real `codex exec resume`, preservando a sessão anterior quando ela existe.
- **Migração sem quebra.** Instalações que já tinham um modelo GPT salvo na
  configuração compartilhada migram automaticamente para as novas chaves do
  Codex, mantendo as preferências de Claude separadas.
- **Documentação por provedor.** README, privacidade e textos do app deixaram de
  apresentar o Farol como exclusivamente Claude.

## v2.53.6

O fluxo Codex agora tem a mesma ação direta de login que o Claude e o diagnóstico
no Windows deixa de quebrar acentos.

**Correções**
- **Botão de login também para Codex.** Perfis Codex em Sistema → Plano e chaves
  agora mostram `Abrir sessão de login`. O botão abre um terminal próprio com
  `codex login` e, ao final, mostra `codex login status` e revalida a saúde do
  Farol.
- **PATH do Codex no app instalado.** No Windows, o Farol passa a incluir no boot
  os diretórios locais do Codex instalado em `%LOCALAPPDATA%\OpenAI\Codex\bin`,
  porque o atalho do app pode não herdar o mesmo PATH do terminal.
- **Acentuação do diagnóstico Codex.** Chamadas via `cmd.exe` agora forçam UTF-8
  antes do comando, evitando mensagens como `n�� reconhecido` quando o Windows
  devolve erro em português.

## v2.53.5

Correção de acabamento da primeira versão com Codex: a tela agora mostra o
estado real do Codex onde ele importa.

**Correções**
- **Visão geral contempla Codex.** Quando há perfil Codex configurado, a Visão
  geral passa a mostrar duas linhas próprias: `Codex CLI` e `Login Codex`.
  Assim fica claro se o app não encontrou o binário no PATH ou se o login não é
  do plano ChatGPT.
- **"SEM CODEX" deixou de esconder a causa.** O selo do perfil Codex agora usa
  a saída real de `codex login status` no tooltip. Se o terminal diz uma coisa
  e o Farol diz outra, a diferença fica diagnosticável em vez de virar só um
  badge vermelho genérico.

## v2.53.4

O Farol passa a usar também a cota do plano ChatGPT pelo Codex CLI, para quem
quiser alternar entre Claude e Codex sem trocar de app.

**Novidades**
- **Perfil Codex em Sistema → Plano e chaves.** Além de login Claude e chave de
  API, agora dá para criar um perfil Codex. Ele não pede diretório nem chave:
  usa o `codex` instalado na máquina e exige que `codex login status` confirme
  login pelo ChatGPT antes de abrir qualquer revisão.
- **Alternância por padrão ou por conta.** O perfil Codex entra no mesmo seletor
  de perfil padrão do Farol e no mesmo override por conta GitHub, então dá para
  deixar uma conta no Claude e outra no Codex, ou trocar o padrão quando quiser.

**Correções**
- **API key do Codex não vaza para esse caminho.** Se `OPENAI_API_KEY` ou
  `CODEX_API_KEY` estiverem no ambiente, o Farol limpa essas variáveis antes do
  preflight e antes da sessão. O objetivo é explícito: consumir o plano ChatGPT,
  não cair sem querer em cobrança separada por chave.
- **Modelo e esforço agora respeitam o executor.** Nomes `gpt-*` e esforços
  `max`/`ultra` podem ser salvos para o Codex, mas são filtrados quando a sessão
  resolvida é Claude. O inverso também vale: alias de Claude não vira argumento
  do Codex.

## v2.53.3

Uma falha de ambiente que se disfarçava de problema passageiro e fazia o Farol
tentar a mesma revisão pra sempre, em silêncio.

**Correções**
- **Rodar como root deixou de virar retentativa infinita.** O Claude Code recusa
  o modo sem prompts de permissão quando o usuário do sistema é root, e a
  mensagem dele termina em "saiu com código 1". O Farol lia esse final e
  concluía que era binário faltando, ou seja, algo passageiro, então relançava a
  mesma revisão a cada ciclo, indefinidamente, sem nunca dizer o motivo. Agora
  essa recusa é reconhecida pelo que é: só sai com alguém agindo, então a
  revisão estaciona na primeira vez, em vez de repetir.
- **O Diagnóstico passou a avisar antes de doer.** Rodar como root deixa os
  checks de ambiente todos verdes e ainda assim nenhuma revisão autônoma
  consegue abrir. Sistema → Visão geral ganhou a linha que falta ("Usuário do
  sistema"), e o relatório de diagnóstico copiável traz o mesmo aviso, com a
  saída: criar um usuário não-root e rodar o Farol por ele. Não é hipótese de
  laboratório, é o caso de quem roda o motor num Android (Termux + proot), onde
  o login padrão é root.

## v2.53.2

Conserto do recurso de Jira multi-tenant (v2.52.0) nas cópias instaladas.

**Correções**
- **O servidor MCP do Jira não viajava no pacote de distribuição.** O Farol
  manda a sessão de revisão subir `tools/jira-mcp.js` como servidor MCP, mas a
  whitelist do empacotador só levava os scripts de build da pasta `tools`.
  Na máquina do mantenedor (rodando do fonte) tudo funcionava; em toda cópia
  instalada, revisar PR com site de Jira cadastrado estourava o diálogo do
  Electron "Unable to find Electron app at ~/.farol/app/tools/jira-mcp.js"
  (visto num macOS em 25/08/2026). O arquivo agora viaja no pacote, e um teste
  novo trava que todo arquivo de `tools/` referenciado em runtime pelo código
  esteja na whitelist, derivado do fonte pra referência nova entrar sozinha.

## v2.53.1

Três dívidas conscientes da v2.53.0 (round autônomo pós-push) resolvidas.

**Correções**
- **Poda de `headQuietoDesde` e `avisoRodadasDia`.** Os dois mapas de memória
  do round automático cresciam pra sempre. Agora `launchReReviews` poda a cada
  ciclo: key fora do panorama (e fora de pendência `stale_head` viva) sai do
  debounce, e aviso de teto diário de dias anteriores ao de hoje sai do Set.
- **O candidato do gatilho B carrega o `isDraft` real do PR.** Quando a
  pendência bloqueada por head velho reconstrói o alvo (PR fora do panorama),
  ela assumia rascunho como `false` sempre. Agora a pendência guarda o valor
  verdadeiro e o gate de draft do round automático (G10) passa a valer também
  nesse caminho.
- **O teto diário de rodadas sobrevive ao reinício.** `recoverInflight` apagava
  a âncora inteira do PR que estava em revisão quando o app morreu, zerando
  também o contador de rodadas do dia. Agora só o head é liberado (o gate
  re-arma igual, porque head vazio nunca casa com o head atual); dia e rodadas
  ficam intactos.

## v2.53.0

O round de re-revisão automática pós-push passou a respeitar de verdade a
autonomia que a conta já tinha configurado. Motivação medida: engine-ai#90,
25/08/2026, 14 commits em rajada com as rodadas de correção dependendo de
clique.

**Novidades**
- **APPROVE stale também relança.** Até aqui só `CHANGES_REQUESTED` armava o
  round automático; um review iterativo que já tinha recebido um APPROVE
  travava no primeiro e nunca mais fechava sozinho.
- **Pendência bloqueada por commit novo durante a sessão (`stale_head`) deixa de
  travar o round e passa a destravá-lo sozinho**, quando a conta é autônoma.
  Antes o próprio bloqueio impedia o mecanismo que o resolveria, e o card
  ficava esperando clique com o PR continuando a andar embaixo dele.
- **Teto de 3 rodadas automáticas por PR por dia**, com aviso único quando
  estoura (o botão Re-revisar continua valendo sempre). E um debounce de 5
  minutos de head quieto contra rajada de pushes, nos dois gatilhos que armam
  o round.

Nenhum toggle novo: tudo continua governado pelo que a conta já tinha
configurado em Sistema > Contas ("revisa sozinho").

**Correções**
- **A conta viaja com a pendência bloqueada por head velho.** Sem isso, um PR
  bloqueado por commit novo durante a sessão, fora do panorama nas contas com
  vários times, podia relançar (e postar) pela identidade errada do GitHub.
- **A pendência de commit novo nunca mais entra no pulo de "push não mudou
  nada"**: ela é sempre do head anterior ao bloqueio, e pular ali recriava um
  deadlock com aviso de "revisão anterior segue valendo" sem nenhuma revisão
  de fato postada.

## v2.52.5

Ajuste na trava contra review duplicado da v2.52.2, achado numa auditoria da
própria entrega.

**Correções**
- **A memória que impede review duplicado passou a durar 5 minutos, e não 6
  horas.** Ela existe pra cobrir a corrida entre duas vias postando ao mesmo
  tempo, que dura segundos. Com a janela longa, um caso legítimo ficava barrado:
  se o autor DERRUBA a sua aprovação e pede review de novo no mesmo commit,
  aprovar outra vez é correto (é isso que o Farol sempre fez, perguntando ao
  GitHub antes), e a memória vetaria, dando a pendência por resolvida com o PR
  sem aprovação nenhuma. Passada a janela, quem decide volta a ser a consulta ao
  GitHub, que sabe distinguir review derrubado de review válido.

## v2.52.4

Refino da tela do Jira, a mais nova do app e a que menos tinha passado por
desenho, mais um jeito de saber que o site funciona sem esperar o próximo PR.

**Novidades**
- **Testar leitura.** Cada site cadastrado ganhou um botão que prova a
  credencial na hora, e a resposta fica na linha ao lado (não num toast que
  some): "respondeu como Fulano" quando dá certo, e o motivo em português
  quando não dá. Usa o endpoint de identidade do Jira de propósito, porque
  qualquer credencial válida responde a ele: falha ali é sempre credencial ou
  URL errada, nunca falta de permissão num projeto específico.
- **Jira virou seção própria em Sistema**, com item na barra lateral. Antes era
  um bloco no fim de Conexões, dividindo a tela com conta do GitHub e repos
  bloqueados pra merge.

**Melhorias**
- **O cartão do site parou de ser uma pilha de caixas sem legenda.** Todos os
  campos ganharam rótulo (placeholder some quando você digita, e quem volta seis
  meses depois não sabe o que é cada caixa), e o cartão passou a ter três blocos
  com papel próprio: identidade, configuração e credencial.
- **O mapeamento aparece.** "Org do GitHub leva a este site do Jira" é o coração
  do recurso e estava implícito em dois campos de texto separados por vírgula.
  Agora se lê como uma frase no topo do cartão, e org ou URL faltando aparece
  como lacuna marcada em vez de frase pela metade.
- **A credencial ganhou bloco separado, com cadeado**, dizendo onde o segredo
  fica guardado e que ele não volta a aparecer. Antes o campo de token dividia a
  fileira com os outros, como se fosse mais um texto qualquer. A barra esquerda
  do cartão e o selo acompanham o estado: verde quando a credencial está lá,
  âmbar quando falta.
- **O aviso que muda o comportamento da sua máquina saiu da prosa.** "Do
  primeiro site cadastrado em diante o Farol assume todos os MCPs das sessões"
  estava em negrito no meio de um parágrafo de descrição; agora é um aviso
  emoldurado, acima dos cartões.
- **A seta do select passou a ser desenhada**, nos cinco lugares em que a caixa
  já era estilizada e a seta continuava sendo a nativa do sistema (Sistema,
  política por conta, formulários, papel e domínio na aba Time). O seletor de
  papel dentro do cartão de decisão fica de fora de propósito: ali o controle é
  miúdo, no meio de uma frase.

## v2.52.3

A queda de rede mais comum do Windows voltou a ser tratada como rede, e o
diagnóstico parou de chamar de passageiro o que dura dias.

**Correções**
- **Falha de conexão com o GitHub era classificada como problema permanente.** O
  `gh` escreve `dial tcp ...: connectex:` (e a explicação já traduzida pelo
  Windows) quando não consegue nem abrir a conexão, sem nenhuma das palavras que o
  Farol procurava. Resultado medido no log de 21 a 24/08/2026: 773 falhas de rede
  entravam como "Falha não classificada", que o app trata como permanente. Isso não
  era só rótulo errado na tela: **postagem de review que morre nessa falha nunca era
  reenviada sozinha** (o reenvio automático só vale pro que é passageiro) e a
  revisão que caía na mesma rede ficava parada esperando clique. Agora as três
  formas dessa queda (`dial tcp`, `connectex`, `TLS handshake timeout`) são rede.
- **"Nenhuma atualização disponível" deixou de virar erro no log.** Quando o
  Farol vai aplicar a atualização e descobre que já não há nenhuma, nada foi
  baixado e nada foi mexido; ainda assim isso aparecia como falha e represava a
  próxima tentativa por 30 minutos.

**Melhorias**
- **O diagnóstico distingue episódio de regime.** Antes ele somava os eventos e
  concluía "101 se resolvem sozinhos, 0 exigem ação humana" sobre seis horas
  ininterruptas de falha de rede. Cada evento se resolve mesmo, e mesmo assim
  nesse ritmo o Farol perde consulta e postagem o tempo todo. Agora, quando um
  problema que "passa sozinho" dura mais de duas horas com pelo menos duas falhas
  por hora, o resumo diz a duração, a taxa por hora e que a decisão é sua (rede,
  provedor), não do app. A aba Sistema mostra a mesma duração na linha do log.

## v2.52.2

Correção de review duplicado: dois APPROVE seus no mesmo PR, com segundos de
diferença.

**Correções**
- **Duas vias do Farol não postam mais o mesmo review ao mesmo tempo.** Medido no
  biud-esg#230 em 23/08/2026: a postagem falhou por rede às 22:10, e às 23:04
  saíram dois APPROVE com 10 segundos entre eles, um do reenvio automático e outro
  do clique em Aprovar. Cada caminho pergunta ao GitHub se já existe review seu
  antes de postar, e os dois perguntaram; só que a resposta fala do passado, e
  entre a pergunta e a postagem cabia outra postagem. Agora as postagens do mesmo
  PR entram em fila, e quem chega depois não repete o veredito que acabou de sair
  para o mesmo commit.
- Continua valendo o que é legítimo: rodada nova depois de um commit novo posta
  normalmente, comentário do chat nunca é engolido (comentar duas vezes é
  conversa, não duplicata), PR de outra pessoa e conta diferente seguem
  independentes, e postagem que FALHOU nunca conta como entregue.

## v2.52.1

O card da revisão em andamento passou a dizer de quem é o PR.

**Melhorias**
- **Foto e @ do dono do PR em "Analisando agora".** Enquanto a revisão roda, o
  card mostra a menção de quem escreveu o PR, com foto do GitHub e clique que
  leva ao perfil. É a mesma menção navegável que Revisões recentes, Panorama e
  Entregas já usavam: o card ao vivo era o último lugar que ainda falava do PR
  sem dizer por quem você está esperando. Sessão de ferramenta (Kudos,
  Diagnóstico) e autor desconhecido não ganham rótulo vazio.

## v2.52.0

O Farol passa a ler cards de VÁRIOS Jiras, de empresas diferentes, sem depender
do conector do claude.ai.

**Novidades**
- **Jira multi-tenant, escolhido pela org do PR.** Cadastre em Sistema > Jira um
  site por organização do GitHub (URL do Jira, org dona dos PRs e prefixo dos
  projetos), com e-mail e API token do Atlassian. Antes de abrir a revisão, o
  Farol descobre o site pela org dona do PR, lê o card e injeta título, status,
  critérios de aceite, escopo e fora de escopo direto no prompt. Some a
  dependência do conector `Atlassian Rovo` do claude.ai, que é um grant por
  conta e alcança um tenant só.
- **A ferramenta que a revisão usa é do Farol, e já nasce apontada pro Jira
  certo.** A sessão sobe com um servidor MCP local (`getJiraIssue`,
  `searchJiraIssuesUsingJql`) e com `--strict-mcp-config`, que desliga todos os
  outros MCPs. O modelo continua investigando além do card (card ligado, JQL),
  só que sem a chance de alcançar o Jira de outra empresa.
- **Sem site cadastrado pra org, o card é não-verificável, nunca "tenta o
  padrão".** Ler o Jira errado é pior do que não ler, então não existe fallback
  de conta.
- **Card ilegível derruba o `cardMet`.** Antes o "card atendido" era afirmação
  do modelo e ninguém conferia.
- **A credencial mora fora do `config.json`** (`~/.farol/jira-credentials.json`,
  permissão restrita) e **nunca passa por linha de comando**: o arquivo de
  `--mcp-config` carrega só o id do site, e o servidor MCP lê o segredo do disco
  por conta própria. O `state/spawns.log` registra a linha de comando inteira,
  então segredo ali seria segredo em texto puro pra sempre.
- **O texto do card entra delimitado e rotulado como DADO.** Card é escrito por
  qualquer pessoa com acesso ao tenant, e a revisão abre aprovação automática:
  nada que estiver escrito lá muda o protocolo, o veredito ou o `cardMet`.
- **A autoanálise dos seus PRs também roda com o MCP escopado.**

**Fora de escopo desta entrega** (pra não virar surpresa depois)
- **A sessão de chat do PR continua sem o MCP escopado.** Chat é conversa sobre
  a revisão e não produz veredito, então ficou pra depois.
- **Não existe migração de dados.** Quem já usa o Farol segue no conector do
  claude.ai até cadastrar o primeiro site, e quem não cadastrar nada não vê
  diferença nenhuma: sem site, o recurso fica desligado, não loga, não etiqueta,
  não injeta bloco no prompt e não encosta no `cardMet`.
## v2.51.4

Correção: o card que travava por commit novo durante a revisão mandava pedir uma
revisão nova e não dava de onde pedir.

**Correções**
- **"Revisar de novo" no card bloqueado.** Desde a v2.51.2 o Farol não posta um
  review quando o autor empurra commit no meio da revisão (aquele texto fala do
  código anterior), e o card explica isso pedindo uma revisão nova do estado
  atual. Só que o card oferecia Aprovar, Pedir mudanças, Só comentar, Conversar
  e Pular, e nenhum deles funciona nesse estado: era um beco sem saída, e a
  única saída era caçar o PR no Panorama. Agora o botão está onde a mensagem
  está, e a revisão automática pós-push também não cobria o caso (ela só relança
  quando o último review seu foi um pedido de mudanças, e aqui nada chegou a ser
  postado). Visto no `biud-frontend#796` em 23/08/2026.
- **O round novo SUBSTITUI o card travado, não empilha.** O card antigo fala de
  um commit que não está mais no PR e o review dele nunca vai poder ser postado,
  então ele sai de cena e aparece em Revisões recentes como substituído. Sem
  isso, clicar em revisar deixaria dois cards do mesmo PR na sua mesa.
- **Aprovar deixa de ser a ação principal do card travado**, porque nesse estado
  ela é recusada de qualquer jeito.

## v2.51.3

Refino da revisão: sigla interna de ferramenta deixa de passar como explicação,
nem no código que o Farol lê, nem no texto que ele escreve.

**Melhorias**
- **Comentário que se apoia numa sigla vira ressalva.** Docblock, comentário,
  mensagem de commit ou título de PR que cita código de regra do Sonar
  (`S2871`, `S3358`), marcador do Acrity (`[acrity-fp:...]`) ou nome de check
  **sem dizer em palavras o que a regra quer** agora é apontado como detalhe
  não-bloqueante. Medido num PR real de 18/08/2026: o autor documentou a
  correção citando dois códigos de regra, e a revisão elogiou o registro sem
  notar que quem abre o arquivo seis meses depois lê só uma sigla opaca. O
  pedido é pelas palavras JUNTO do código, nunca no lugar dele, e o supressor
  (`NOSONAR`, `eslint-disable-next-line`) fica de fora, porque ele precisa do
  identificador pra funcionar.
- **O texto que o Farol posta nunca carrega esses identificadores**, nem quando
  ele adota o achado de outra ferramenta. Em vez do código, a frase diz o que a
  regra exige ("o Sonar pede comparador no `sort()`"), pra o autor entender o
  ponto sem abrir o catálogo da ferramenta. Na prática ele já vinha fazendo
  isso por instinto; agora é regra escrita.

## v2.51.2

Correção: aprovação que morria num erro sem explicação quando o autor empurrava
commit durante a revisão.

**Correções**
- **O APPROVE falhava com "Unprocessable Entity (HTTP 422)" e o botão Aprovar
  repetia a mesma falha pra sempre.** Medido num PR real em 21/08/2026: a revisão
  terminou às 18:34, o autor tinha empurrado um commit novo dois minutos antes, e o
  review saiu ancorado no commit que a sessão leu. O GitHub recusou, o card caiu em
  "Precisa de você" com uma mensagem de oito palavras que não diz nada, e cada clique
  em Aprovar reenviava exatamente o mesmo pedido recusado. Agora o Farol confere o
  commit antes de postar: se o PR andou durante a revisão, ele não posta (aquele texto
  fala do código anterior) e escreve o motivo no card, com os dois commits, pra você
  pedir uma revisão nova do estado atual.
- **Erro do GitHub deixou de chegar como frase genérica.** O `gh` escreve em dois
  canais quando o GitHub recusa: numa linha curta vai "deu 422", e no outro canal vai
  o campo que de fato foi recusado. O Farol só lia o da linha curta, e por isso o erro
  chegava no log e na tela sem motivo nenhum. Agora as duas metades andam juntas.
- **Review recusado por causa da âncora de commit ganha uma segunda chance.** Quando
  a recusa vem num review sem comentário de linha (o caso do APPROVE), o Farol reenvia
  uma vez sem a âncora em vez de desistir. Já existia saída parecida pro review com
  comentário de linha; o sem comentário ficava sem nenhuma.

## v2.51.1

Correção: a promessa de não duplicar a revisão valia em um caminho só.

**Correções**
- **O Farol comentava que não ia revisar e revisava por outro caminho.** A trava
  nasceu no lugar errado: ela vivia no caminho principal, e os outros dois por onde
  uma revisão pode ser relançada (a retentativa depois de uma falha passageira e a
  re-análise pós-push) entravam por baixo dela. Medido num PR real: o aviso saiu
  às 19:55:52 e a revisão começou às 19:57:45, com a outra pessoa ainda revisando.
  Agora a garantia mora no ponto por onde toda revisão passa, então nenhum caminho
  novo consegue esquecê-la.
- **Clicar em Revisar volta a valer de verdade.** O clique nunca é barrado (você
  mandou revisar sabendo que outra pessoa está lá) e agora também desfaz a saída de
  cena, do mesmo jeito que já acontece com PR que estava aguardando ação manual.
- **As notificações do sistema mostravam `[object Object]` no lugar do motivo.**
  Valia para as três (aprovado com ressalvas, reprovado e precisa de você). A causa
  é a mesma do card que foi corrigido na v2.48.3, e a nota daquela versão dizia que
  a notificação também tinha sido corrigida, o que não era verdade. Agora o texto do
  motivo sai de um lugar só, e um teste impede a quarta vez.
- **Clicar na notificação não trazia a janela para frente no Windows.** O sistema só
  deixa quem já está em primeiro plano tomar o foco, e clicar numa notificação não
  conta, então o clique não fazia nada visível. Agora a janela é trazida ao topo de
  verdade.

## v2.51.0

O Farol passou a respeitar quem é dono do código, e a atualização deixou de tomar a
tela.

**Correções**
- **Sair de cena podia calar justamente quem o repositório exige.** A v2.50.1 fez o
  Farol sair de cena quando outra pessoa já estava revisando, mas tratava aprovação
  como se qualquer uma servisse, e não é assim onde há dono de código. No front, o
  gate exige aprovação sua ou do Thiago; se o Farol de outra pessoa pegasse o PR
  primeiro, os seus Farols saíam de cena e o PR travava sem a aprovação exigida.
  Agora o Farol lê o CODEOWNERS do repositório e só sai de cena quando quem pegou o
  PR cobre a mesma exigência que você cobriria, arquivo por arquivo. Sem conseguir
  ler, ele revisa, que é o lado seguro.
- **Aprovar junto nunca carimba onde você é a autoridade.** Se a sua aprovação é a
  que filtra o que sobe, ela precisa vir de uma revisão de verdade, não de endosso.
  A chave segue valendo nos PRs em que você não é dono do código.

**Melhorias**
- **A atualização automática não toma mais a tela.** O Farol fecha, atualiza e reabre
  direto na bandeja, sem roubar o foco de quem está trabalhando; quem avisa que
  atualizou é uma notificação. Se a atualização falhar no meio, a próxima abertura
  manual continua normal, com janela.

## v2.50.1

Correção do pulo de revisão que a v2.49.0 estreou. Ele prometia em público que não ia
revisar e revisava minutos depois.

**Correções**
- **O Farol dizia no PR que não ia duplicar a revisão e duplicava assim mesmo.** A label
  `<conta>:revisando` só existe enquanto a revisão da outra pessoa está rodando, e some
  quando ela termina. Como o Farol decidia olhando essa label, o que parecia um pulo era
  um adiamento de poucos minutos: passado esse tempo ele revisava e aprovava, deixando o
  comentário público mentindo. Medido num PR real: o aviso saiu às 18:50, a label da outra
  pessoa saiu às 18:52, e o Farol aprovou às 18:59. Agora sair de cena vale para aquele
  estado do PR inteiro, então o comentário passou a descrever o que de fato acontece.
- **Um Farol por PR.** Com várias pessoas do time usando o Farol, cada uma aprovava o
  mesmo PR sem perguntar se aquilo ainda era necessário. Agora, quando alguém já pegou o
  PR, os outros ficam de fora.

**Novidades**
- **Aprovar junto com quem pegou o PR** (Sistema → Automação, desligado por padrão).
  Ligado, quando a pessoa que assumiu a revisão aprova, o Farol aprova em seu nome sem
  abrir sessão nem gastar do seu limite. Serve para o caso em que a sua aprovação continua
  sendo exigida (código do qual você é dono, por exemplo) mesmo que outra pessoa já tenha
  revisado. O preço é explícito e por isso a chave nasce desligada: você endossa uma
  revisão que não fez e não tem como saber com que rigor ou com que modelo ela foi feita.
- **Se a revisão de quem pegou o PR não sair, o Farol assume de volta.** Sessão que morre
  no meio na máquina do colega não deixa mais o PR órfão.

**Aviso importante**
- Com a chave de aprovar junto **desligada**, um PR em que a sua aprovação é a exigida
  pode ficar esperando você, porque o Farol sai de cena e ninguém aprova no seu lugar. O
  botão Revisar continua funcionando normalmente e nunca passa por esse gate.

## v2.50.0

O orçamento virou um painel só, igual pra qualquer perfil, e agora o teto pode ser
diferente por dia da semana ou num dia específico.

**Novidades**
- **Teto por dia da semana e por data única.** O teto diário deixou de ser um número
  só. Você define um teto padrão e, se quiser, um valor próprio pra cada dia da semana
  (sábado mais baixo, sexta mais alto) ou pra uma data específica ("nesse dia eu topo
  gastar mais"). Vale o mais específico: a data ganha do dia da semana, que ganha do
  padrão. Dia em branco continua usando o padrão, e há atalhos pra aplicar de uma vez
  aos dias úteis ou ao fim de semana.
- **O campo já vem com um valor sugerido.** O Farol calcula quanto você costuma gastar
  num dia útil (a mediana dos últimos 30 dias) e oferece esse número num toque. Ele
  **não passa a valer sozinho**: é só um preenchimento, e só bloqueia depois que você
  salvar. A sugestão some quando já existe um teto configurado.

**Melhorias**
- **O orçamento agora é um bloco único no card do perfil**, com o gasto de hoje, o teto
  que está valendo e de onde ele veio, em vez de dois campos soltos entre a chave de API
  e o diretório. O mesmo painel serve pra qualquer perfil, de assinatura ou de chave
  (Claude, OpenRouter, o que for), e cada perfil guarda o seu de forma independente.
- Na aba Consumo, o medidor diário passou a mostrar o teto que vale **hoje** e a dizer
  se ele veio do padrão, do dia da semana ou daquela data. Antes mostraria o número do
  campo padrão mesmo num dia com teto próprio, e pareceria defeito.

## v2.49.0

O Farol passou a respeitar quem já está revisando, e o teto de gasto deixou de ser
privilégio de quem usa chave de API.

**Novidades**
- **PR que outra pessoa já está revisando não recebe uma segunda revisão.** A label
  `<conta>:revisando` já existia como aviso pro time, e agora ela também vale como
  decisão: se o PR carrega a label de outra pessoa, o Farol não abre uma sessão em
  cima do mesmo trabalho. Ele comenta no PR que está deixando com quem pegou (uma vez
  só, por PR) e segue a fila. Ferramenta não conta como pessoa: a label do Acrity é
  ignorada de propósito, porque review de ferramenta não substitui olho humano. O
  clique manual em Revisar continua revisando sempre, mesmo que outra pessoa esteja lá.
- **Teto de gasto agora vale também pro login por assinatura.** Antes só perfil de
  chave de API podia ter orçamento; o gasto de quem roda por assinatura nem chegava a
  ser atribuído ao perfil, então não havia como medir nem limitar. Os campos de teto
  diário e total aparecem agora em qualquer perfil. Num perfil de assinatura o teto não
  fala de fatura, fala de ritmo: é o jeito de o dia a dia caber num consumo previsível.

**Melhorias**
- **O teto pergunta se a PRÓXIMA revisão cabe, não se a anterior coube.** O Farol mede
  quanto custa uma revisão típica sua (a mediana das suas revisões dos últimos 30 dias)
  e para antes de começar uma que não caberia no teto. O motivo é simples: sessão de
  revisão não dá pra interromper no meio sem perder o que já foi pago, então decidir na
  porta é o único momento em que a decisão é barata. A tela distingue os dois casos, "no
  limite" (a próxima não cabe) e "orçamento estourado" (o teto já foi passado), porque a
  sua ação é diferente em cada um. Sem histórico de revisão, a projeção fica desligada e
  o teto funciona como antes.
- O gasto por perfil de assinatura começa a contar a partir desta versão: o consumo
  anterior foi gravado sem dono e não dá pra atribuir depois.

**Correções**
- **A janela ficava em branco pra sempre quando o processo de renderização caía.** O app
  seguia vivo (aparecia na lista de processos, o motor continuava monitorando), mas a
  tela não voltava mais. Agora a janela se recarrega sozinha nesse caso, e a queda vira
  uma linha no log pra dar pra investigar depois.

## v2.48.3

O card de decisão voltou a mostrar os motivos. Junto vai o primeiro teste que de fato
abre as telas do Farol, e um ajuste nos nomes das etapas da revisão.

**Correções**
- **O card de "Precisa de você" mostrava `[object Object]` no lugar dos motivos.** Era o
  card que você lê pra decidir entre aprovar e pedir mudanças, então ele ficou sem
  nenhuma informação útil desde a v2.48.0. A notificação do Windows dizia a mesma coisa.
  Agora os motivos aparecem agrupados por tipo (falha técnica, regra do app, ponto que a
  revisão levantou), do mesmo jeito que já apareciam em Revisões recentes.

**Melhorias**
- **As etapas da revisão ficaram mais honestas.** "Redação" virou "fechamento", porque é
  o que ela mede: o tempo entre a última atividade e o fim da sessão, não o tempo
  escrevendo. E "card" passou a contar só quando o Farol de fato consulta o card; antes,
  qualquer frase que mencionasse o Jira era classificada como consulta e levava junto
  todo o tempo de raciocínio até ali. As etapas continuam sem custar nada em tokens: são
  calculadas a partir do que já aparece no feed.

**Por dentro**
- As telas do Farol passaram a ser abertas em teste. Até aqui nenhum teste executava a
  interface, só lia o código como texto, e foi por isso que a tela de reviewers quebrou
  por duas versões sem ninguém perceber. Agora a suíte carrega a interface e desenha
  cada aba com dados de exemplo, incluindo a checagem de que nenhuma tela imprime
  `[object Object]`.

## v2.48.2

Três correções de coisas que apareceram no uso: a tela de reviewers quebrada, PR que
exigia clique pra ser revisado, e preferência que a tela dizia ter salvo sem salvar.

**Correções**
- **A tela Sistema > Reviewers não abria.** Um erro introduzido na v2.48.0, ao mover o
  código do editor de lugar: um pedaço da chamada acabou dentro do texto da cor, e a
  tela morria antes de desenhar qualquer coisa. Valia pros dois blocos (as orgs das suas
  contas e o grupo "Outros"), ou seja, a tela inteira.
- **PR podia exigir clique manual pra ser revisado, mesmo com a automação ligada.** O
  Farol marca o PR como visto no momento em que LANÇA a revisão, não quando ela termina.
  Se a sessão morria no meio (app fechado, queda, falha de ambiente), o PR ficava marcado
  pra sempre e saía da fila, e só um clique em Revisar o trazia de volta. Agora o Farol
  confere a cada ciclo e devolve à fila o que foi marcado por uma revisão que não chegou
  a decidir. O que você marcou como visto de propósito continua de fora, e o mesmo vale
  pro que já tem decisão ou está em andamento.
- **Preferência que não salvava, mas dizia que sim.** Quando a tela mandava uma
  preferência que o servidor não reconhecia, ela era descartada em silêncio e a mensagem
  "Configuração salva." aparecia do mesmo jeito. Agora o servidor devolve o que não
  aceitou e a tela mostra o erro nomeando a preferência. Por baixo, todas passaram a
  viver num lugar só, o que era o que permitia a divergência acontecer.

## v2.48.1

Correção de duas brechas no reenvio automático que a v2.48.0 estreou. Quem está na
v2.48.0 tem o comportamento antigo até atualizar.

**Correções**
- **O reenvio automático podia aprovar código que ninguém revisou.** Quando a postagem
  falhava por instabilidade do GitHub, o Farol reenviava nos ciclos seguintes, o que é o
  certo. O problema é que ele reenviava a decisão **sem conferir se o PR tinha mudado**:
  se o autor empurrasse commit novo enquanto o reenvio esperava, a aprovação guardada ia
  pro PR assim mesmo, falando de um código que não estava mais lá. Agora o Farol confere
  o estado do PR antes de reenviar; se mudou, ele não posta, avisa na pendência que o
  código mudou e deixa a revisão nova entrar pelo caminho normal.
- **O reenvio podia duplicar o review.** Antes de reenviar, o Farol pergunta ao GitHub se
  aquele review já está lá. Quando não dava pra perguntar (rede fora, token fora do ar),
  ele reenviava mesmo assim, e como a tentativa anterior pode ter chegado antes do erro,
  dava pra sair review repetido no PR. Agora, sem conseguir confirmar, ele espera o
  próximo ciclo em vez de arriscar.

## v2.48.0

Review que não saiu por instabilidade do GitHub agora vai sozinho depois, e a lista de
motivos de um PR passa a separar o que a revisão achou do que é regra do app e do que
foi só falha técnica.

**Novidades**
- **Postagem que falhou por instabilidade tenta de novo sozinha.** Quando a revisão
  já tinha decidido aprovar (ou pedir mudanças) e só o envio pro GitHub falhou por
  algo passageiro (rede caindo, API do GitHub fora do ar), o PR ficava parado na sua
  mesa esperando um clique, mesmo com a decisão pronta. Agora o Farol reenvia sozinho
  nos ciclos seguintes, reusando a decisão que já tinha tomado, sem abrir sessão nova
  nem gastar do seu limite. Antes de reenviar ele confere se o review já está no PR,
  então não existe risco de sair review duplicado. Depois de 3 tentativas sem sucesso
  ele para e deixa com você, dizendo na tela que desistiu. Falha que não passa sozinha
  (credencial recusada, por exemplo) nunca entra nesse retry, porque insistir não
  resolveria e só esconderia de você o problema real.

**Melhorias**
- **Os motivos de um PR ter vindo pra você agora vêm separados por tipo.** A lista era
  plana e misturava três coisas bem diferentes: o que a revisão achou no código, o que
  é regra deliberada do app (cobertura incompleta, discordância com outro review,
  política da conta) e falha técnica no envio. Um "GitHub fora do ar" lia igual a uma
  ressalva técnica, e dava pra achar que a aprovação automática tinha quebrado quando
  o que houve foi a rede cair. Agora aparecem em blocos com rótulo e cor: falha técnica
  primeiro (com aviso de que o app ainda vai tentar sozinho), regra do app, e por último
  o que a revisão levantou. Revisões antigas continuam aparecendo normalmente.

**Correções**
- **macOS: a atualização automática apagava o Electron e deixava o app sem abrir.** O
  pacote de atualização não traz as dependências de propósito (a cópia instalada já
  tem), mas o instalador do Mac apagava a pasta antes de saber se tinha com que
  substituir. O resultado era a instalação inteira parar de abrir, sozinha, na primeira
  atualização. Reproduzido num Mac de verdade com o pacote publicado da v2.47.0.
- **macOS: a atualização era aplicada e o app nunca reiniciava.** Os arquivos novos
  chegavam ao disco, mas o Farol seguia rodando o código velho e a janela não se
  mexia, então o aviso de "vai fechar e reabrir sozinho" não acontecia. Causa: no
  macOS o comando que encerrava o app ignora, por regra do sistema, o processo que
  disparou a própria atualização.
- **Executar por um caminho com atalho de pasta não subia nada, em silêncio.** Valia
  para o servidor e para os dois gates de qualidade, onde era pior: um gate que sai
  sem verificar nada passa por aprovado.
- **`npm test` escrevia na sua instalação real do Farol.** Um teste semeava o
  workspace de verdade em vez do temporário dele, e passava verde.

> **Ao atualizar de uma v2.47.0 já instalada no macOS:** esta é a release que *leva* a
> correção do reinício, mas quem a aplica ainda é a cópia antiga. Neste salto o app
> atualiza os arquivos e não reabre sozinho: feche e abra uma vez na mão. Das próximas
> atualizações em diante é automático. Se a sua instalação já parou de abrir por causa
> do problema acima, reinstale pelo instalador offline.

## v2.47.0

Discordar de outro revisor deixa de travar a aprovação automática por decreto e vira
escolha sua, e as revisões que você resolveu na mão passam a mostrar por que vieram
parar na sua mesa.

**Novidades**
- **Nova chave em Sistema > Automação: "Aprovar sozinho mesmo discordando de outro
  review".** Quando a revisão discorda de um apontamento de outro revisor (Acrity,
  Sonar, uma pessoa) e prova a discordância, o Farol sempre segurou o PR pra você
  decidir, porque aprovar por cima de outro revisor é tomar posição pública. Agora
  isso é opção: desligada (padrão) nada muda, ligada a discordância deixa de travar e
  vira só ponto de atenção, e quem decide passa a ser a regra de ressalvas de sempre.
  A discordância continua nunca sendo escrita no PR, fica só no app. Reprovar sozinho
  em cima de uma discordância continua sempre passando por você, sem opção.

**Melhorias**
- **A linha de uma revisão que você aprovou na mão agora diz por que ela veio pra
  você.** Em "Revisões recentes", os PRs resolvidos por você mostravam só "postado por
  você (APPROVE)", sem uma palavra sobre o motivo de não terem saído sozinhos, e dava
  pra achar que a aprovação automática tinha parado de funcionar. O motivo (discordância
  com outro review, cobertura incompleta, revisão que você mesmo disparou, política da
  conta) já estava gravado desde sempre e só faltava aparecer: agora abre na própria
  linha, como já acontecia com os aprovados sozinhos.

## v2.46.2

Intervalo de checagem com piso de 3 minutos e log de falhas em horário de Brasília com
fuso explícito.

**Correções**
- **Intervalo de checagem mínimo agora é 3 minutos.** As opções de 1 e 2 minutos saíram
  do sistema: eram curtas demais e só gastavam chamadas do `gh` à toa. Quem estava com
  1 ou 2 minutos configurado passa automaticamente pra 3 minutos.
- **O log de falhas (`farol.log`) agora carimba em horário de Brasília com o fuso
  explícito na linha** (ex.: `[2026-08-16 22:04:36 -03:00]`). Antes o carimbo saía em
  UTC sem marcador, 3 horas deslocado do resto do app, o que confundia qualquer
  reconstrução de linha do tempo no Diagnóstico. As linhas antigas em UTC continuam
  sendo lidas normalmente.

## v2.46.1

Refino do auto-update recém-lançado: clicar em Atualizar com algo rodando não dá mais erro.

**Correções**
- **Clicar em Atualizar durante uma análise não dá mais erro.** Antes, com análise, chat
  ou sessão de terminal em andamento, o clique devolvia um aviso vermelho de erro. Agora
  o update fica agendado: um aviso informativo explica que nada será morto no meio, e o
  Farol aplica sozinho, fecha e reabre assim que o que está rodando terminar. O
  agendamento vale mesmo com o "Atualizar sozinho" desligado (o clique é um pedido
  explícito, válido por uma vez), e o banner da Visão geral mostra quando há update
  agendado.

## v2.46.0

O Farol agora se atualiza sozinho: quando há uma atualização disponível nas releases do
GitHub, ele aplica sozinho assim que ficar ocioso, sem precisar de clique.

**Novidades**
- **Auto-update ao ficar ocioso.** Com uma atualização disponível (canal de releases do
  GitHub), o Farol aplica sozinha assim que não houver nenhuma análise, chat ou sessão de
  terminal em andamento: ele espera terminar o que está rodando, então baixa, instala,
  fecha e reabre sozinho, preservando estado e configurações. O botão "Atualizar agora"
  continua funcionando igual, pra quem quiser aplicar na hora sem esperar. Dá pra desligar
  em Sistema > Automação (toggle "Atualizar sozinho") e voltar ao clique manual de sempre.

## v2.45.1

Migração da plataforma de código e gate automático de qualidade, baseado em ratchet,
que segura a regressão de todas as correções da onda 1.

**Melhorias**
- **Código baseado em ESM puro.** O `package.json` declara `"type": "module"` e
  todo arquivo `.js` é importado como módulo nativo (zero emulação CommonJS). Fim
  do truque de carga dupla que a UI precisava pra rodar em ambos Node (testes)
  e navegador (Electron). O check de sintaxe passa a usar `node --check` em
  subprocesso, em vez de parser customizado, capturando erros reais. Engines
  declarado: `>=22.12` (abaixo disso o require/interop de ESM nos fluxos de
  teste não é confiável).
- **Gate de qualidade por ratchet.** O comando `npm run lint` (rodado antes de
  commitar) compara as violações reais do código contra a baseline gravada em
  `tools/quality/baseline.json`. Hoje monitora 10 regras: tamanho de arquivo,
  catch vazio, `var`, `JSON.parse` cru, `JSON.stringify` cru, acesso direto de
  `process.env`, ternário aninhado, tempo mágico, porta literal (escrita na
  mão fora de `lib/constants.js`) e profundidade de função excedida (a
  checagem de referência de card solta na documentação é irmã, separada
  dessas 10, e vive em `higiene.js`). Violação que regride sai vermelho;
  liberação de dívida documentada sai verde apenas com `npm run lint:update`.
  A baseline nunca sobe à mão.

**Correções**
- Redução de violações (baseline da onda 1): portaLiteral 6→0, processEnvDireto
  19→11, jsonParseCru 32→26, emptyCatch 20→17, tempoMagico 12→10,
  profundidadeExcedida 87→82, ternarioAninhado 99→98. Estáveis: maxLines 7,
  jsonStringifyCru 10.
- Extração e refino: `check()` reduziu de 297 linhas para 74, handler de
  sessão achatado com delegação clara aos colaboradores, e `buildFixPrompt` é
  função pura.

## v2.45.0

Suporte experimental a Linux: o Farol passa a rodar nos três sistemas.

**Novidades**
- **Linux (experimental).** Instalador próprio (`bash installer/install-linux.sh`):
  app em `~/.farol/app`, lançador `~/.farol/bin/farol` e atalho no menu de
  aplicativos (.desktop). Desinstalador junto (`uninstall-linux.sh`).
- **Sessões de terminal no Linux**: abrem no emulador disponível, na ordem
  x-terminal-emulator → gnome-terminal → konsole → xterm; sem nenhum instalado,
  o app avisa com instrução em vez de falhar em silêncio.
- **Auto-update no Linux**: mesmo contrato dos outros SOs, reabrindo o app pelo
  lançador ao final.
- Validação real num Ubuntu (WSL): suíte completa verde no Linux (1110 testes,
  incluindo os POSIX que só rodavam stubados: cancelamento de sessão matando o
  grupo de processos de verdade) e o app instalado abrindo com o engine no ar.

**Melhorias**
- Instalador do macOS e do Linux agora contornam npm que pula o postinstall do
  Electron (baixam o binário direto pelo install.js quando o dist não veio).
- Plataforma fora das três suportadas ganha aviso claro no boot.

Fora do escopo desta versão (decisão, não esquecimento): bandeja, autostart,
notificações polidas e instalador offline no Linux.

## v2.44.3

Revisão completa de suporte aos dois sistemas (Windows e macOS): auditoria em 4
frentes (engine, interface, instalação, testes) com os consertos aplicados.

**Correções (macOS)**
- **Sessão de terminal não fica mais presa** quando o config não tem porta: a
  URL de aviso de fim de sessão virava `:undefined` e o app nunca sabia que a
  sessão acabou (pill preso e botão Atualizar bloqueado por até 12h).
- **Conta sem token aborta com aviso.** Abrir sessão de terminal por uma conta
  não autenticada no gh agora falha alto (como no Windows), em vez de seguir em
  silêncio agindo pela conta errada do keyring.
- **Console de login não herda GH_TOKEN** exportado no profile do usuário, e o
  script de login ficou com permissão 0700 (era legível por qualquer usuário da
  máquina, podendo conter chave de API).
- **Instalador e auto-update não exigem mais Node.** O modo offline (Electron
  embutido) instalava e atualizava só com o que vem no pacote, mas um requisito
  indevido de Node derrubava os dois em Mac sem Node.
- **Validação da instalação confere o binário certo**: o Electron nativo que o
  lançador executa, não o wrapper que existe mesmo com a instalação quebrada.
- **Instalar.command oferece abrir o Farol ao final** (o app vai pra
  ~/Applications, que não aparece na barra lateral do Finder).
- Notificações e bandeja usam PNG (o mac não decodifica .ico), diagnóstico de
  processos (spawns.log) passou a registrar também as sessões do mac, e volume
  APFS case-sensitive não é mais tratado como se fosse Windows.

**Correções (Windows)**
- **Update remove arquivo deletado**: a cópia era aditiva e arquivo removido em
  versão nova sobrevivia pra sempre em ~/.farol/app.
- **O desinstalador acompanha a instalação**: quem instalou pelo Setup.exe e
  apagou o download não tinha como desinstalar.

**Correções (interface, os dois SOs)**
- Atalhos exibidos com a tecla do SO real: Cmd/⌘ no mac, Ctrl no Windows (modal
  de atalhos e botão da paleta, que misturava as duas convenções).
- Exemplos de caminho nos perfis do Claude seguem o SO (~/ no mac, C:\ no
  Windows), e a fonte mono tem par mac explícito (SF Mono/Menlo).

**Melhorias**
- Auditoria anti-vazamento do pacote passou a varrer também `*.sh` e
  `*.command` (os artefatos de mac viajavam sem pente de credencial).
- 8 testes novos de plataforma: script de update do mac (com caminho com espaço
  e apóstrofo), cancelamento de sessão posix com processo real, PATH do boot do
  mac como função pura, quoting dos scripts de sessão e paridade do console de
  login.

## v2.44.2

Completa o conserto da v2.44.1: o progresso honesto virou régua única e central
pra todo o app, não só pra autoanálise.

**Correções**
- **Revisão automática com barra de progresso.** Os cards do "Analisando agora"
  (Radar) mostravam só o feed e o cronômetro; agora têm barra e percentual,
  movidos pela mesma atividade real da sessão que alimenta o feed.
- **Chat por PR sem o 25% eterno.** A pill "Claude respondendo" tinha o mesmo
  defeito da autoanálise (percentual fixo até concluir do nada); agora cada
  passo real da sessão move a barra.
- **Régua central e travada.** O percentual dos três fluxos (autoanálise,
  revisão automática e chat) sai de uma única função (`sessionProgress`, em
  ui/pure.js): sempre crescente, teto em 90%, fechamento só quando a sessão
  termina de verdade. Um teste novo reprova qualquer percentual chutado que
  tente voltar pro código.

## v2.44.1

Conserto da barra de progresso da autoanálise em Meus PRs, que nunca funcionou
sem bug: ficava parada em 25% e concluía do nada.

**Correções**
- **A barra de progresso da autoanálise agora acompanha a sessão de verdade.**
  Os percentuais eram dois números fixos (5% ao clicar, 25% quando a sessão
  entrava na fila) e nada os atualizava depois. Agora o feed ao vivo da sessão
  alimenta o widget: cada ação do Claude (ler arquivo, rodar comando) move a
  barra e vira o texto do passo, o avanço é sempre crescente até o teto de 90%,
  e os 10% finais fecham quando a análise conclui de fato. A barra nunca mais
  promete um percentual que não mediu.

## v2.44.0

**Novidades**
- **Remover membro do Time.** Cada card do Time ganhou o botão **Remover**, pra
  quando alguém sai da equipe: apaga da máquina tudo o que o Farol guarda sobre
  a pessoa (dossiê de reviews em todos os grupos, destaques, papel e matriz de
  competência, registros de contestação). Nada é alterado no GitHub. Como é
  ação destrutiva, o botão só abre um modal de confirmação explicando o efeito;
  nada acontece sem o clique em Remover.

**Melhorias**
- **Adeus, popups fora da identidade do app.** A confirmação de "Atualizar
  agora" trocou o alerta nativo do sistema por um modal do próprio Farol, que
  explica o que vai acontecer (baixa e instala sozinho, fecha e reabre no fim,
  estado e configurações intactos, e sessão em andamento nunca é morta no
  meio). A confirmação de "Zerar log" recebeu o mesmo tratamento, e com isso
  não resta nenhum popup nativo no app.
- **Crédito de origem nos Créditos.** A seção Sistema > Sobre agora registra a
  origem do projeto: o Farol nasceu de uma iniciativa do Thiago
  (@thiagopcdev), um revisor de PRs que rodava numa janela de terminal, e o
  app atual foi reconstruído em cima dessa essência. O README conta a mesma
  história.

## v2.43.0

**Novidades**
- **Seção "Sobre" na aba Sistema.** Três cartões: **Privacidade** (o Farol não
  coleta nem envia nenhum dado a quem o mantém; não há telemetria, tudo fica em
  `~/.farol` e o tráfego de rede é todo em nome do usuário), **Licença** (MIT,
  com link pro texto completo no repositório) e **Créditos**, com o idealizador
  e os contribuidores do projeto, cada um com foto e link pro perfil no GitHub.
  A lista de créditos é sincronizada com o repositório de origem (a mesma fonte
  do auto-update), então colaborador novo que entrar no git aparece sozinho na
  seção, sem release nem edição manual; a busca roda no máximo uma vez por dia
  e falha de rede mantém a última lista boa em vez de esvaziar a tela.

## v2.42.2

**Melhorias**
- **Sessão antiga sem carimbo de versão deixou de aparecer vazia.** Na coluna
  "Farol" das Sessões recentes, sessões registradas antes da v2.42.0 (quando o
  carimbo de versão passou a existir) agora mostram "< 2.42.0", com explicação
  ao passar o mouse. É regra de exibição: o registro permanente em disco segue
  intocado, sem retro-carimbo inventado.

## v2.42.1

**Melhorias**
- **Licença e transparência.** O projeto ganhou o arquivo `LICENSE` (MIT, que
  o `package.json` já declarava sem o texto correspondente) e o README ganhou
  a seção "Privacidade e responsabilidade": o Farol não coleta nem envia dado
  nenhum ao mantenedor (não há telemetria; tudo fica em `~/.farol`), o tráfego
  de rede é todo em nome do usuário (GitHub via `gh`, Anthropic via Claude
  Code) e as automações de postagem são opt-in, sob responsabilidade de quem
  as liga.

## v2.42.0

**Novidades**
- **Cada sessão registra a versão do Farol que a produziu.** A tabela "Sessões
  recentes" da aba Consumo ganhou a coluna "Farol": toda revisão, autoanálise,
  pushback, chat ou ferramenta fica carimbada com a versão do app que rodou a
  sessão, dando contexto de auditoria junto do modelo e do custo. Sessões
  registradas antes desta versão aparecem com a célula vazia (registro
  permanente, sem retro-carimbo inventado). A versão NUNCA aparece no texto de
  review postado: a trava de linguagem pública passou a bloquear qualquer
  menção de proveniência com versão ("gerado pelo Farol vX.Y.Z"), continuando
  a permitir menção técnica legítima quando o assunto do PR é o próprio Farol.

## v2.41.4

Terceira e última onda da correção dos gaps da auditoria: ciclo de vida e
higiene. Fecha a campanha dos 21 gaps mapeados em 15/08.

**Correções**
- **Atualizar com sessão de terminal aberta não mata mais a sessão.** O
  auto-update passa a esperar sessões de terminal também (não só análises e
  chat). Sessão de terminal esquecida há mais de 12 horas é tratada como
  abandonada e deixa de segurar a atualização.
- **Revisão que falhou de vez continua parada depois de reiniciar.** O
  estacionamento (revisões aguardando sua ação após falha não-transitória ou
  cancelamento) agora persiste em disco: reiniciar o app (inclusive pelo
  auto-update) não relança mais sessões fadadas à mesma falha. A limpeza do
  estacionamento respeita falha de rede (não solta nada quando a busca do
  ciclo falhou) e PRs de organizações fora da sua configuração.
- **Teto de gasto vale até pra fila que já estava andando.** O orçamento do
  perfil é re-checado na boca de cada sessão: lote enfileirado antes do
  estouro não atravessa mais o teto; os PRs barrados estacionam com um aviso
  único por perfil e voltam por clique.
- **Voltar horas depois e concluir a revisão no terminal funciona.** A
  autorização de postagem da sessão de terminal vale enquanto a sessão viver
  (com teto de 12 horas), em vez de expirar em 2 horas no meio do seu almoço.
- **Duas contas pedindo o mesmo review: a conta capaz responde.** Se o mesmo
  PR chega por duas contas e a primeira está silenciada ou sem login, a outra
  assume, em vez de o PR ficar mudo.
- **Clique duplo no Merge não gera mais alerta vermelho falso.** A segunda
  chamada é recusada com aviso discreto, sem tocar o GitHub e sem sujar o log.
- **Downloads antigos de atualização são limpos.** Diretórios de update com
  mais de 24 horas são removidos a cada nova tentativa (o acúmulo chegava a
  centenas de MB).
- **Perfil de assinatura vale mesmo com chave de API no ambiente.** No
  macOS/Linux o login shell podia re-injetar credenciais do seu perfil de
  shell por cima do perfil configurado no app; agora as variáveis de
  autenticação são limpas dentro do próprio shell, depois do profile. O
  console de login também deixa de herdar credenciais soltas da máquina
  (inclusive GH_TOKEN). Limitação documentada: sessão automática no
  macOS/Linux com perfil de CHAVE ainda pode ser vencida por chave exportada
  no profile do shell (a chave não vai pra linha de comando de propósito).

## v2.41.3

Segunda onda da correção dos gaps da auditoria: o round 2 automático (lançado
na v2.41.0) fica resiliente a reinício, falha de rede e flake do GitHub, e as
pendências param de virar cards eternos.

**Correções**
- **Reinício não mata mais o round 2.** Fechar o app (ou o auto-update
  reiniciar) com uma re-revisão na fila queimava a âncora daquele commit pra
  sempre; agora o boot poda a âncora e o ciclo seguinte re-arma sozinho.
- **Flake do GitHub não engole o round 2.** A re-revisão relançada carrega o
  commit que a motivou; se a leitura do head falhar no início da sessão, esse
  commit vale como fallback e o achado novo não morre mais como "já revisado".
- **Queda de rede não rebaixa o round 2 a manual.** O relançamento pós-rede
  usa o pedido original guardado (não re-resolve pela fila), então a revisão
  continua automática e o card não mente "aguardando você" enquanto ela roda.
- **Rascunho não dispara re-revisão automática.** Push de trabalho em
  andamento não queima mais sessão nem posta review em cadência de robô; o
  botão Re-revisar continua disponível pra rascunho.
- **PR fechado sem merge resolve a pendência.** O card em "Precisa de você" de
  um PR que o autor fechou é cancelado com aviso, em vez de ficar eterno.
- **Aprovar à mão durante a análise resolve o card.** Review seu (aprovação ou
  pedido de mudanças) no MESMO commit que a sessão leu agora reconcilia a
  pendência, mesmo tendo sido submetido antes dela nascer. Comentário avulso
  anterior não resolve nada (só ação decisiva conta).
- **Review por clique ancora no commit analisado.** Se o autor empurrar commit
  entre a análise e o seu clique, o review sai carimbado no código que a
  análise leu, e o app percebe sozinho que o commit novo precisa de round novo.
- **Bloqueio do filtro de linguagem ganhou saída.** Quando a redação gerada é
  bloqueada, o card agora explica o motivo e aponta o chat do PR como caminho
  pra redigir e postar; o toast idem.

## v2.41.2

Primeira onda da correção dos 20 gaps da auditoria de 15/08: seis consertos de
integridade e custo. O review passa a dizer de qual commit ele fala, decisões
concorrentes não se atropelam mais, e dois vazamentos de dinheiro (sessão paga
em loop e re-revisão em rajada) foram fechados.

**Correções**
- **Review ancorado no commit que a revisão leu.** O review postado agora
  carrega o `commit_id` do head que a sessão analisou, em vez de deixar o
  GitHub carimbar o head do momento da postagem. Consequência importante: se o
  autor empurrar commit DURANTE a revisão, o app agora percebe que o review
  ficou defasado e a re-revisão automática arma de verdade (antes esse caminho
  ficava adormecido por acidente). Push durante a sessão passa a gerar um
  round novo, que é o comportamento correto.
- **Decisões concorrentes não se engolem.** Clicar numa pendência enquanto
  outra revisão terminava podia remover o card errado da lista (o achado da
  outra revisão sumia pra sempre, sem histórico). O caminho do clique agora
  re-localiza a pendência pelo id antes de qualquer remoção, e histórico não
  duplica quando a reconciliação resolve a mesma pendência junto.
- **Merge só de commit analisado.** O botão Merge recusa quando o PR recebeu
  commit depois da sua autoanálise, com aviso pra re-analisar. Análises
  antigas sem carimbo de commit seguem funcionando como antes.
- **Fim do loop pago no radar de contestação.** Com a detecção automática de
  pushback ligada, um comentário de terceiro no PR fazia o app reclassificar a
  mesma conversa (uma sessão Claude paga) a cada ciclo, pra sempre. Agora só
  comentário NOVO do autor dispara reclassificação.
- **Duas contas: a queda de uma não apaga o estado da outra.** Falha de busca
  de uma conta preservava antes só parte do estado; agora os PRs, as
  autoanálises e os ocultos da conta que falhou ficam intactos até ela voltar.
- **`seen.txt` gravado de forma atômica.** Queda de energia no meio da
  gravação não trunca mais a lista de PRs vistos (truncar virava rajada de
  re-revisões pagas no boot seguinte).

## v2.41.1

A revisão automática fica mais precisa: seis lições medidas em reviews reais
(achados verificados um a um e contestações de autor confirmadas) entram no
protocolo que toda revisão lê. Nenhum gate afrouxou; muda a pontaria, não o rigor.

**Melhorias**
- **Precisão do achado.** O revisor passa a checar quatro erros que aconteceram
  em review real antes de escrever cada achado: descrever commit intermediário
  quando o diff acumulado da branch já mudou o fato; afirmar que um remédio
  "fecha" o problema sem listar o que ele não cobre; superdimensionar o raio de
  um achado verdadeiro; e chamar de "barra o merge" exigência que o time cumpre
  por disciplina, sem required check configurado no repo.
- **Menos falso blocker.** Duas calibrações vindas de contestações de autor que
  tinham razão (confirmadas na memória de pushback): código novo que segue
  padrão já existente e aceito no repo não é blocker (o alvo é o padrão, em
  card separado), e exigir mudança de processo ou configuração do repo (check
  obrigatório, branch protection) é assunto fora do diff, vira sugestão. O
  idioma deliberado de erro com mesma causa raiz (throw dentro do try) entra
  na lista de falsos positivos a descartar antes de marcar defeito.
- **Trava de regressão do protocolo.** Teste novo garante que essas lições
  existem nos arquivos semeados: edição futura que as remova fica vermelha.

## v2.41.0

O Farol fecha o ciclo do review sozinho: quando você pediu mudanças e o autor
empurrou a correção, a re-revisão dispara sem clique. E a fila anda mais rápido
quando você quiser: revisões em paralelo na mesma conta (opt-in) e PRs em
rascunho passam a entrar no radar.

**Novidades**
- **Re-revisão automática quando o autor responde.** PR onde o seu último review
  pediu mudanças e recebeu commit novo volta pra fila de revisão sozinho, no
  ciclo seguinte do polling. Era o elo manual do fluxo: o app abria o round
  rápido (review em minutos) e fechava passivo (a correção ficava parada até
  alguém notar o push). Cada estado do PR é relançado no máximo uma vez, falha
  cai no retry de sempre, e a postagem continua atrás dos mesmos gates
  (política da conta, card, dedup por commit). Aprovação antiga com commit novo
  segue no botão "Re-revisar", por clique.
- **Revisões paralelas por conta (opt-in).** Novo ajuste em Sistema >
  Automação: a mesma conta pode rodar até 4 revisões automáticas ao mesmo
  tempo. O padrão continua 1 (em série, como sempre foi); contas diferentes já
  revisavam em paralelo entre si e seguem assim. Subir o número acelera fila
  cheia ao custo de gastar o limite do plano mais rápido.
- **PRs em rascunho entram no radar.** Draft com revisão pedida a você aparece
  na fila e é revisado como qualquer PR, com selo "rascunho" no card (fluxo de
  time que abre PR cedo e quer o review antes do ready). O merge de rascunho
  continua bloqueado.

## v2.40.8

PR mergeado ou fechado enquanto esperava no retry de rede não gera mais cascata
de notificações a cada ciclo de polling.

**Correções**
- **Toasts repetitivos de PR mergeado no retry.** Quando uma revisão caía por
  algo transitório e o PR era mergeado antes da reconexão, cada ciclo de polling
  gerava uma cascata de "Conexão de volta: relançando..." seguida de "já foi
  mergeado; cancelei a revisão", sem parar. Agora o estado do PR é conferido
  ANTES de notificar e lançar: mergeado ou fechado sai do retry em silêncio, e
  só PRs ainda abertos (ou sem prova de merge) são relançados.

## v2.40.7

O texto apresentado como revisão agora contém somente o que ajuda quem abriu o
PR: o ponto técnico, o impacto e o próximo passo. Diagnóstico do funcionamento
do Farol não se mistura mais com a conversa entre revisor e autor.

**Melhorias**
- **Revisão técnica separada do diagnóstico interno.** O relatório operacional,
  as razões do gate, a cobertura da leitura e a memória continuam preservados no
  estado interno. A tela recebe uma projeção humanizada e explícita, sem payloads
  nem campos futuros atravessando por acidente. Registros antigos são limpos só
  na apresentação; o histórico bruto não é reescrito.
- **Mesmo contrato no headless, no clique, no terminal e no chat.** Os fluxos
  guiados de terminal e chat passam a usar o writer local com uma autorização
  temporária limitada ao PR e à conta da sessão. Chats já existentes também
  recebem as regras atuais ao serem retomados.

**Correções**
- **Linguagem interna bloqueada antes da postagem.** Corpo e comentários inline
  passam por validação determinística antes de credencial, arquivo temporário ou
  chamada ao GitHub. O caso real que motivou a correção virou regressão, junto de
  variações com Markdown, HTML, entidades e caracteres Unicode invisíveis.
- **Análise incompleta falha fechada.** Resultado sem o status completo, payload
  incompatível com a ação escolhida ou review sem substância não aprova nem pede
  mudanças sozinho; o PR permanece em "Precisa de você".
- **Postagens simultâneas não se atropelam.** Cada chamada usa um arquivo
  temporário próprio e a autorização por PR é reservada de forma atômica, sem
  duplicar um review nem cruzar o corpo de contas diferentes.

O writer e a autorização temporária protegem os caminhos suportados pelo app.
Sessões interativas ainda recebem uma credencial GitHub para investigar PRs
privados, portanto esse controle reduz bypass acidental, mas não é uma sandbox
contra um processo deliberadamente malicioso que ignore o protocolo.

## v2.40.6

A visão por Pessoas agora responde primeiro a quem mais entregou no período e
abre compacta, sem uma lista inteira de PRs ocupando a tela de saída.

**Melhorias**
- **Pessoas ordenadas por volume de entregas.** A quantidade de PRs mergeados no
  período, organização e busca atuais passa a ser o critério principal. O merge
  mais recente desempata; se até ele coincidir, o login mantém a ordem estável.
  Repositórios continuam ordenados por recência, sem mudança.
- **Grupos de Pessoas nascem recolhidos.** Abrir uma pessoa continua sendo uma
  ação persistente durante busca e "mostrar mais/menos", em vez de o cartão se
  fechar sozinho a cada atualização da tela. Trocar organização ou período
  começa novamente com todos recolhidos.
- **Atalho "@fulano na frente" abre o destino.** Além de rolar até a pessoa
  líder, o clique expande o grupo explicitamente, mesmo com o novo padrão
  recolhido.

**Correções**
- A seta do cartão agora gira quando o grupo está aberto. O seletor antigo nunca
  alcançava o próprio cabeçalho e deixava a seta apontando para a direita mesmo
  com os PRs visíveis.

## v2.40.5

Achado de segunda rodada parou de morrer dentro do app. Quando o autor corrige e
empurra código novo, a revisão nova volta a chegar no PR.

**Correções**
- **O 2º round de revisão não é mais engolido.** Antes de postar, o Farol
  perguntava "eu já pedi mudanças neste PR alguma vez?". Como a resposta era sim
  desde a primeira rodada, tudo que a revisão achava depois que o autor empurrava
  a correção ficava só na sua máquina. Caso real que motivou o conserto
  (biud-frontend#742): o Farol pediu mudanças por um open redirect, o autor
  corrigiu, e o Farol revisou de novo duas vezes, concluiu as duas que a correção
  não tinha fechado o buraco, e as duas vezes não postou nada. A pergunta agora é
  "eu já me manifestei sobre ESTE commit?", comparando o commit do review que já
  está no PR com o head atual. Rodada anterior não silencia a rodada atual, e a
  mesma rodada continua sem virar review duplicado.
- **Vale também pro clique.** O mesmo bloqueio existia no botão de postar em
  "Precisa de você": um review de rodada antiga convertia o clique explícito em
  "já revisado" e nada era postado.
- **O que não foi postado aparece na linha.** "Já revisado por você (não
  repostei)" era justamente o status em que os achados só existem dentro do app,
  e era o único que escondia os achados da linha. Agora abre em "N achados que
  ficaram só aqui".

## v2.40.4

O painel vazio passou a ter explicação. Ambiente verde não quer dizer que o
Farol vai achar alguma coisa.

**Correções**
- **Conta sem organização monitorada agora aparece como problema.** Era o pior
  silêncio do app: os 5 itens de Sistema → Visão geral ficavam verdes, o Farol
  não fazia busca nenhuma por aquela conta e o painel ficava vazio pra sempre,
  sem erro, sem log e sem nada na tela dizendo por quê. Agora Visão geral mostra
  uma linha de monitoramento por conta, e clicar leva direto à conta em Contas.
- **Conta sem token no gh também é sinalizada.** O item que já existia cobria só
  a conta principal; conta adicional sem `gh auth login` tinha as buscas puladas
  em silêncio.
- **Todas as contas silenciadas** passa a ser avisado: nada aparece no painel
  mesmo com PR esperando, e antes isso era indistinguível de "não tem nada".

## v2.40.3

A revisão de um PR agora abre direto da tabela de Consumo, e o histórico deixou
de ter teto prático.

**Novidades**
- **Caixa de revisão por clique na tabela de Consumo.** Cada linha de PR ganhou
  um atalho ao lado da referência que abre a revisão daquele PR ali mesmo, com
  veredito, pontos de atenção e o relatório completo. O texto continua abrindo o
  PR no GitHub: são dois destinos, então são dois elementos.
- **Histórico de revisões de 200 para 3000.** Antes, revisão que saísse das 200
  mais recentes desaparecia, e a tela só alcançava as 30 mais novas. Agora
  qualquer revisão guardada abre pelo atalho, mesmo as antigas e as de outra
  conta, sem inflar o que o app carrega a cada ciclo.

**Melhorias**
- PR sem revisão registrada e falha de busca passaram a ser mensagens
  diferentes. Ficariam idênticas na tela, e "não existe" parecendo "quebrou" é
  o tipo de coisa que faz você desconfiar do app inteiro.

## v2.40.2

Completa a navegação por clique da versão anterior: a coluna "PR / sessão" da
aba Consumo tinha sessão que não levava a lugar nenhum.

**Melhorias**
- **Sessão de ferramenta agora navega.** Na tabela de Sessões recentes, "Kudos"
  abre a aba Destaques no painel dos kudos compilados e "Diagnóstico do Farol"
  abre Sistema → Diagnóstico no relatório. Antes só a referência de PR era
  clicável, e a linha de ferramenta ficava como texto morto. Referência que o
  app não sabe abrir (sessão sem referência) continua texto puro, sem clique
  que não leva a nada.

**Correções**
- Trava nova no gate de qualidade: destino de navegação interna apontando pra
  uma aba, seção ou âncora que não existe passa a reprovar a suíte. O sintoma
  desse defeito é clique que simplesmente não faz nada, sem erro nenhum na
  tela nem no log, que é o tipo mais caro de achar.

## v2.40.1

Refinamento de usabilidade: o que a tela menciona agora leva até a coisa com um
clique, e toda menção de pessoa aparece com a foto dela.

**Melhorias**
- **Foto de quem abriu o PR no Panorama** (e na fila, nas decisões, em Destaques,
  no Time e na barra de identidade). A foto já existia em algumas telas e
  faltava em outras; agora toda menção de pessoa sai do mesmo lugar, com foto e
  link pro perfil no GitHub.
- **Clicar na menção leva até a coisa.** Nome de pessoa e de repositório abrem o
  perfil/repo no GitHub; a referência do PR na tabela de sessões do Consumo abre
  o PR; "Sistema → Plano e chaves", o nome do perfil no cartão de orçamento, "o
  log em Sistema", "organizações monitoradas", "Automação" e a versão no rodapé
  abrem a seção exata, já rolada e destacada.
- **Atalhos nos cartões de Entregas:** "@fulano na frente" e "repo na frente"
  levam ao grupo correspondente na lista (trocando a visão quando precisa), e
  "+N hoje" troca o período pra Hoje.
- Tudo isso funciona pelo teclado (Enter/espaço), com os itens anunciados como
  botão pra leitores de tela.

**Correções**
- **Título comprido escondia o autor no Panorama**, o mesmo defeito corrigido em
  "Revisões recentes" na versão anterior: agora quem trunca é o texto do título,
  e a foto com o @login ficam sempre visíveis.

## v2.40.0

Consumo e Entregas passaram por auditoria lógica completa. A aba Consumo agora
tem UMA fonte de verdade, e os painéis não se contradizem mais (o cartão de
tokens dizia 942k nos 7 dias enquanto a linha do tempo mostrava 43k, e até o dia
de hoje divergia entre painéis); a aba Entregas parou de contar merges que o
gráfico não desenhava e ganhou a ordenação pelo mais atual.

**Entregas**
- **Grupos ordenados pelo mais ATUAL primeiro.** Quem mergeou por último abre a
  lista (por repositório e por pessoa), descendo até o grupo parado há mais
  tempo; a contagem só desempata. O número de ranking da visão por pessoa saiu
  (viraria um placar falso); quem mais entrega segue nos cartões "na frente".
- **Dia sem merge aparecia como a 2ª barra mais alta do gráfico.** As barras
  escuras de altura cheia eram dias com ZERO merges: a classe da barra vazia
  colidia com o estilo do estado vazio geral do app (padding + borda tracejada)
  e inflava a barra pra 54px. Agora dia zerado é um toco de 2px, como devia.
- **Cartões e gráfico contavam janelas diferentes.** O corte no GitHub era por
  data seca (que o GitHub lê em UTC): a janela de 30 dias tinha 31 dias locais
  mais uma franja de 3h da véspera, e o total/média contavam ~50 merges que o
  gráfico nunca desenhava (média exibida 25,6 contra 24,0 real). O corte agora
  é por timestamp na meia-noite local do primeiro dia desenhado; "Hoje" começa
  às 00:00 de verdade, e total, média, pico, grupos e barras contam o MESMO
  período.
- **Teto de 1000 honesto.** Quando uma org passa do teto, o corte agora busca
  por atividade mais recente (antes era por "relevância" do GitHub, um recorte
  arbitrário), e o aviso diz que números e gráfico podem subestimar.
- O cache de entregas não atravessa mais a virada da meia-noite servindo a
  janela de ontem, e a barra de participação de grupo pequeno diz "<1%" em vez
  de "0%".

**Novidades**
- **Camada "Sem detalhamento" na linha do tempo e na matriz.** O registro
  anterior à v2.38.0 (e qualquer sessão gravada por versão antiga) não tem a
  quebra por tipo/modelo/conta; em vez de aparecer como consumo zero, essa
  fatia agora aparece em cinza, reconciliada dia a dia contra o total real. Os
  totais da linha do tempo, da matriz e dos cartões de KPI passam a bater
  SEMPRE, por construção, em qualquer janela e métrica.
- **Rodapé de cobertura em Sessões recentes.** A tabela declara desde quando o
  registro individual existe; sessões anteriores aparecem só nos agregados.

**Melhorias**
- **Orçamento por perfil ao vivo.** O cartão de orçamento (e o gasto mostrado
  na aba Sistema) agora recalcula a cada atualização de estado, com a MESMA
  conta que pausa a automação, em vez de congelar no último "Verificar agora".
  Estourou o teto, o cartão mostra na hora; virou o dia, o gasto de "hoje"
  zera junto com o gate.
- **Sessão cancelada com gasto agora registra.** Se o cancelamento chega depois
  do relatório final da sessão, o consumo já reportado entra no registro (antes
  era descartado). Sessão com custo reportado e zero tokens também registra.
- **Cartão de tokens declara o cache.** "Tokens" sempre foi entrada+saída; o
  custo inclui o cache. Agora o subtítulo mostra o cache do período, e as
  células da matriz mostram o valor exato no tooltip.
- **A variação (%) dos KPIs só aparece com base justa.** Além de caber na
  retenção, o período anterior precisa estar coberto pelo histórico registrado;
  senão o chip inflava a comparação contra dias estruturalmente vazios.
- **Lacuna declarada:** sessões interativas no terminal usam a credencial do
  perfil, mas o CLI não reporta o consumo delas, então não entram na medição
  nem no teto; o cartão de orçamento agora avisa.

**Correções**
- **O selo de orçamento estourado da aba Sistema tinha morrido junto com a
  centralização** (lia o dado no lugar antigo): agora lê a mesma fonte viva do
  resto, e Sistema, Consumo e o comportamento da automação sempre concordam.
- **Sessão cancelada aparecia como "ok" na tabela de sessões**: agora aparece
  como "cancelada" (gastou, mas não concluiu).

## v2.39.0

Releitura completa da aba Consumo (desenho do Wanderson no Claude Design):
cartões de KPI com sparkline e variação vs período anterior, linha do tempo em
área empilhada por tipo/modelo/conta com hover, matriz Tipo × Modelo pro período
selecionado, cartões de orçamento por perfil com medidor, e uma tabela de
sessões recentes com a referência do PR/chat/ferramenta de cada sessão (novo log
permanente em `usage-sessions.json`, sem poda). Métrica "Custo" nova ao lado de
Tokens/Input/Output/Cache.

**Correções**
- **O autor sumia de "Revisões recentes" quando o título do PR era comprido.** O `@login` vivia dentro do próprio título, e o título trunca com reticências; um título longo empurrava o autor pra fora e ele desaparecia sem aviso. Agora o autor tem linha própria, com a mesma foto de perfil (`avatar`) que a fila, "Precisa de você", Destaques e Time já usam, e o login em destaque, não mais apagado em cinza.

## v2.38.0

**Novidades**
- **Entregas ganhou uma tela nova.** Um campo de busca filtra por título, autor ou repositório; o período virou uma seleção rápida (Hoje/7/15/30 dias) no lugar do menu solto; e a visão por "Repositórios" ou "Pessoas" passa a mostrar 4 cartões de estatística (PRs mergeados, pessoas entregando, repositórios ativos, e a última entrega ou a média diária, conforme o período escolhido) e um gráfico de merges por dia. Cada grupo mostra, numa barrinha, quanto representa do período, e limita a 4 PRs visíveis por vez, com "mostrar mais" pra ver o resto; na visão por pessoa, o ranking vem numerado, com o avatar de cada uma.

## v2.37.1

**Correções**
- **O "Ocultar" de "Meus PRs" escondia só a autoanálise, nunca o PR.** A opção de ocultar foi pedida por causa de PR próprio que fica aberto e não vai a lugar nenhum (experimento antigo, prova de conceito, coisa de dois anos atrás), e era justamente esse caso que continuava sem solução: o card ocupava a aba pra sempre, com um botão escrito "Ocultar" ao lado que não fazia nada disso. Agora "Ocultar" oculta o PR, e o botão que existia virou "Ocultar análise", que é o que ele sempre fez.
- **Um rodapé mostra o que você escondeu.** Aparece `3 PRs ocultos · mostrar`; com os ocultos à mostra, o card fica esmaecido e o botão vira "Reexibir". O contador da sub-aba passou a contar o que está visível (senão diria 3 e mostraria 0) e, com tudo oculto, a tela explica isso em vez de ficar em branco.
- **Ocultar não vira ignorar a realidade.** O PR oculto volta sozinho se receber commit novo: o Farol guarda o carimbo de atualização do PR no momento em que você ocultou e desoculta quando esse carimbo muda. É só na sua tela, nada é escrito no GitHub, e queda de rede não desoculta nada.

## v2.37.0

**Novidades**
- **Diagnóstico agrupado: o log de falhas deixa de ser um despejo de linha crua.** O relatório abria com 159 linhas soltas, e não dava pra distinguir "um problema que repetiu 70 vezes" de "70 problemas". Agora ele começa por um resumo, uma linha por episódio, com quantas vezes aconteceu, de quando até quando, os PRs envolvidos e a natureza da falha (se resolve sozinha, se espera hora certa pra voltar, ou se depende de você). Fecha com a leitura direta: quantos eventos se resolvem sozinhos, quantos exigem ação humana e quantos são só operacionais. O detalhe cru continua embaixo, limitado às 40 linhas mais recentes, porque esse relatório é feito pra copiar e colar. A aba Sistema também mostra os três maiores grupos direto na linha do log.
- **A classificação de falha passou a morar num lugar só.** Antes o motor decidia "isso é transitório?" com regras escritas dentro do fluxo de revisão, enquanto o painel de Diagnóstico lia o mesmo texto sem entender nada dele. Agora os dois consultam a mesma tabela, então uma falha nova passa a ser reconhecida no retry e no diagnóstico de uma vez só.

**Correções**
- **Um PR podia entrar em loop infinito de revisão, queimando token a cada ciclo.** Quando uma revisão falhava por algo passageiro (rede, binário indisponível), o PR entrava numa lista de "tentar de novo". Se a falha seguinte fosse permanente (credencial recusada, acesso desligado pela organização), o app estacionava o PR, mas esquecia de tirá-lo daquela lista, e o próprio relançamento desfazia o estacionamento no ciclo seguinte. Resultado real, em 04/08/2026: 25 tentativas idênticas do mesmo PR em pouco mais de três horas, sem teto. Agora falha permanente e cancelamento limpam a lista de retentativa antes de estacionar.
- **Limite do plano Claude agora espera a hora do reset, em vez de tentar 12 vezes.** A própria mensagem de limite diz a que horas a cota volta, e o app ignorava isso, tratando como falha passageira qualquer e tentando de novo a cada ciclo: em 07/08/2026 foram 70 falhas registradas em 8 PRs pra uma única condição de hora conhecida. Agora ele lê a hora, segura a retentativa até lá e o aviso passa a dizer o horário ("retomo depois das 21:00"). Sem hora na mensagem, segue como antes.

## v2.36.1

**Correções**
- **Revisão headless podia postar review num PR que já tinha sido mergeado.** Faltava confrontar o estado real do PR no GitHub em dois pontos: uma pendência em "Precisa de você" ficava presa pra sempre quando o PR mergeava enquanto esperava sua decisão (por outro revisor, self-merge, ou na mão), e um PR na fila de revisão automática podia mergear enquanto esperava a vez (conta ocupada com outra revisão) e a sessão rodava e postava mesmo assim. Agora o ciclo de checagem cancela a pendência sozinho quando confirma o merge, e a revisão automática confere o estado do PR bem antes de começar, pulando sem gastar tokens se já foi mergeado. Sem prova de merge (rede caiu, sem token), nada é cancelado por engano.

## v2.36.0

**Novidades**
- **Checkpoint de verificação: a revisão headless deixa de reprocessar do zero depois de uma falha transitória.** Motivo real: uma sessão travada num loop de erro `529` (sobrecarga da API) perdia toda a verificação já feita até ali, e relançar a revisão custava tempo e tokens repetindo exatamente o que já tinha sido conferido. Agora, cada afirmação (`arquivo:linha`) que a sessão confirma contra o código real fica registrada num checkpoint incremental, específico do PR. Se a sessão precisa recomeçar (falha de rede, timeout, relançamento manual), ela é instruída a aproveitar o que já está confirmado em vez de reconferir tudo. O registro é sempre feito pelo motor do Farol, nunca pela sessão diretamente: ela só sinaliza o que verificou, o app é quem grava.
- **Divergência entre passadas nunca é resolvida em silêncio.** Se duas verificações da mesma afirmação discordam (uma confirma, outra refuta), isso vira um ponto de atenção explícito e passa a travar a postagem automática, tanto aprovação quanto reprovação, do mesmo jeito que já acontecia quando a cobertura de leitura ficava incompleta. "Revisões recentes" ganhou uma linha mostrando quantas afirmações foram confirmadas e se há alguma divergência pendente.
- **O checkpoint expira sozinho quando o PR ganha commit novo.** Uma divergência registrada contra um código que já não existe mais (o PR recebeu push depois) deixava a postagem automática travada pra sempre, mesmo sem nenhum problema real no código atual. Agora cada registro carrega o commit do PR no momento em que foi verificado, e só entradas do commit mais recente contam pro gate; o histórico completo continua no arquivo, só deixa de bloquear à toa.

## v2.35.2

**Correções**
- **Panorama mostrava "Revisando…" pra PR que só estava na fila, sem revisão nenhuma rodando ainda.** O card do PR só olhava se ele estava em `activeSessions` OU esperando (`headlessWaiting`), tratando os dois como o mesmo estado e disparando o mesmo rótulo. Enquanto isso, "Analisando agora" (aba Pra mim) já mostrava certo: 1 sessão rodando e o resto na fila. Agora o Panorama usa a mesma distinção de "Meus PRs": "Revisando…" só quando a sessão está de fato rodando, "Na fila (N)" quando só está esperando a vez.

## v2.35.1

**Correções**
- **"Meus PRs", "Pra mim" e "Panorama" podiam mostrar "você não tem nada" sem nunca ter confirmado isso.** As três telas decidiam só pelo tamanho da lista vinda do motor, sem checar se o primeiro ciclo de verificação já tinha terminado. No boot (antes do primeiro ciclo) ou quando esse primeiro ciclo falhava (rede, GitHub CLI), a tela assumia vazio de qualquer jeito, no lugar de avisar que ainda está verificando ou que a checagem falhou. Agora as três esperam uma resposta definitiva do motor antes de dizer que está vazio.

## v2.35.0

**Novidades**
- **Orçamento por perfil de chave de API.** Cada perfil de chave (Sistema > Plano e chaves) agora pode ter um teto diário e/ou um teto total (com data de início), fechando o buraco que deixou um perfil billado por token gastar sem freio até você notar. Estourar qualquer um dos dois pausa toda a automação de gasto daquele perfil (disparo automático de PR novo, retentativa automática pós-falha transitória, e o scan automático de pushback), sem bloquear clique manual nem a autoanálise de "Meus PRs" (que só roda por clique). O card do perfil e a aba Consumo (com quebra por perfil) mostram o gasto acumulado e um selo quando o orçamento estoura.
- Uma sessão que gastava tokens em várias idas e vindas de ferramenta e só falhava na última mensagem registrava zero custo em qualquer lugar. Agora o gasto é sempre contabilizado, mesmo quando a sessão termina em erro.

**Correções**
- Um perfil que já estourou o orçamento e depois é liberado (você aumenta o teto) podia ficar com o aviso de estouro mudo pro próximo estouro real, se a fila estivesse vazia no meio do caminho. Agora o estado é reconciliado a cada ciclo, independente da fila ter algo pra oferecer.

## v2.34.1

**Correções**
- **Form de "Adicionar perfil" (Plano e chaves) ficava colado.** O seletor de tipo (login por assinatura / chave de API) e a linha de campos abaixo dele coincidiam sem espaço nenhum entre si, virando uma faixa só. Agora tem 10px de respiro entre as duas linhas.

## v2.34.0

**Novidades**
- **Perfil de assinatura Claude por chave de API.** Até agora só existia login por assinatura (`CLAUDE_CONFIG_DIR`). Agora cada perfil pode ser "login por assinatura" (o de sempre) ou "chave de API" (`ANTHROPIC_API_KEY` + URL base opcional, billing por token em vez de assinatura). Os dois tipos convivem no mesmo gerenciador de perfis (Sistema > Plano e chaves) e são escolhidos por conta do GitHub do mesmo jeito de sempre. Cobre tanto as sessões automáticas (revisão, autoanálise, pushback, chat, ferramentas) quanto a sessão de terminal interativa da fila. Perfil de chave não tem fluxo de `claude login`, a chave já é a credencial, então o botão "Abrir sessão de login" só aparece pro tipo assinatura. A URL base é um escape hatch genérico pra qualquer endpoint compatível com a API de Mensagens da Anthropic (proxy próprio, gateway corporativo), não é garantia de funcionar com qualquer provedor.
- Uma chave de API já configurada em qualquer variável de ambiente da máquina (`ANTHROPIC_API_KEY`/`ANTHROPIC_AUTH_TOKEN`) deixa de vazar sozinha pras sessões do Farol: agora ela é sempre limpa antes de aplicar o perfil escolhido, pra um valor solto no ambiente nunca anular silenciosamente um perfil de assinatura configurado.

## v2.33.2

**Melhorias**
- **Panorama ganhou linha própria, no mesmo padrão de "Revisões recentes".** Cada PR empilhava título, autor e botão numa coluna só, porque a coluna da direita só tinha o horário; a metade direita da linha ficava em branco. Agora a linha ancora horário e ações à direita (conversar, revisar, copiar a URL, abrir no GitHub), título e autor dividem uma linha, e cada PR ocupa bem menos altura.
- **"Conversar" e "copiar URL" chegaram no Panorama.** Não existia como abrir o chat de um PR direto da linha do Panorama; o campo "Consultar um PR por URL" no topo da aba era o contorno pra isso. Agora o botão de conversa mora na própria linha, junto com copiar URL e abrir no GitHub (antes só dava pra abrir clicando no texto da referência, sem indicação visual de que era link).

## v2.33.1

**Correções**
- **"Meus PRs" ficava em branco, sem nenhum aviso, quando você não tinha PR aberto.** A sub-aba escondia o cabeçalho inteiro e zerava a lista sem deixar mensagem nenhuma, diferente de "Pra mim" e "Panorama", que já avisam quando não há nada. Agora o cabeçalho continua visível e aparece "Você não tem PRs abertos nas organizações monitoradas" (ou "nesta conta", conforme o escopo escolhido).

## v2.33.0

**Melhorias**
- **"Revisões recentes" mostra o dia, não só a hora.** O carimbo era `17:51` e nada mais, numa lista que guarda as 30 revisões mais recentes: a maioria não é de hoje, então o número sozinho não localizava nada no tempo. Agora sai `hoje 17:51`, `ontem 16:29`, `01/08 15:35` e, quando é de outro ano, `24/07/2025 09:12`, sempre com a data e hora completas no tooltip. Vale também pro card de "Precisa de você", que tinha o mesmo problema ao lado. O corte de dia é o local, então nada muda de dia às 21h.
- **A linha aproveita a largura toda e ganhou quatro ações.** A metade direita da linha ficava em branco, porque só o relógio morava naquela coluna. Agora ela ancora o carimbo e um grupo de ações sempre visíveis: conversar (com o contador de mensagens), revisar de novo, copiar a URL do PR e abrir no GitHub.
- **Aparece o que já existia e estava escondido.** Título do PR, autor e a etiqueta da conta (importante em "Todas", onde não dava pra saber de quem era o PR) passaram a ser mostrados, e o **relatório completo da revisão** virou expansível ali mesmo, do mesmo jeito que já era no card de "Precisa de você". Os dados sempre estiveram na tela, só não eram exibidos.
- **A linha ficou mais curta, não mais alta.** Título e autor dividem uma linha, e os três expansíveis (pontos de atenção, relatório, pushback) dividem uma faixa só, com tipografia uniforme; o que você abre passa a ocupar a linha inteira. Resultado: cada item ocupa menos altura do que antes, apesar de mostrar mais coisa.
- **O selo do desfecho ganhou cor** (verde aprovado, vermelho mudanças pedidas, azul comentado, cinza pulado), pra varrer a lista de olho. O texto continua o mesmo de sempre. Não entra barra colorida à esquerda: ali barra significa urgência, e esta seção é histórico. O carimbo também escureceu um tom, porque no tema claro o contraste do cinza antigo era baixo demais pra um texto que existe pra ser lido.

## v2.32.4

**Correções**
- **PR resolvido pelo chat continuava aparecendo em "Precisa de você".** Quando você pedia no chat do PR pra aprovar (ou pedir mudanças, ou comentar) e o review ia pro GitHub por ali, o card não saía da seção: o Farol só esvaziava a pendência quando você clicava num dos botões do card. Valia pro mesmo caso vindo de qualquer lugar de fora (review postado na web do GitHub ou por `gh` na mão). Agora o Farol confronta cada pendência com os reviews que já são seus no PR e fecha a pendência sozinho, registrando em Revisões recentes como "já revisado por você (não repostei)". Acontece na hora ao fim de uma conversa no chat e, pros casos de fora do app, no ciclo de checagem. A trava é o horário: só fecha com review seu postado DEPOIS da análise, então re-request (autor derruba a sua aprovação e pede de novo) continua caindo na sua mesa, e pendência nenhuma desaparece quando o Farol não consegue confirmar (conta sem token ou rede caída).

## v2.32.3

**Correções**
- **Linha "Perfil padrão do Farol" saía esmagada, com uma palavra por linha (bug que a v2.32.2 introduziu).** O manager de perfis morava dentro de um `.field`, e a regra `.field select` (mesma especificidade da `.set-ctl select`, declarada depois no arquivo, portanto vencedora) forçava `width: 100%` no seletor da linha. O controle comia a coluna de texto até sobrar uma palavra por linha. Plano e chaves passou a usar o mesmo formato de Contas (sem `.field` e sem `.settings` em volta), então o seletor volta a ter a largura do próprio conteúdo. O estilo dos campos de nome e diretório do perfil, que vinha de carona do `.field`, agora é declarado explicitamente.
- **Plano e chaves ocupava largura diferente das outras telas do Sistema.** Tinha um teto de 640px que Contas, Automação e Preferências não têm; removido, e a nota de apoio foi pro pé da seção. As quatro telas foram medidas em 900, 1150 e 1280px: mesma largura de card, controle ancorado à direita e texto em uma linha nas quatro.

## v2.32.2

**Correções**
- **Conexões e Plano e chaves ainda tinham espaço vazio, mesmo depois da v2.32.1.** O fix anterior só encolheu o card; faltava fazer o conteúdo usar a largura de verdade, do jeito que Preferências já fazia (linha cheia, texto à esquerda, controle ancorado à direita). Conexões virou `.set-list`/`.set-row` (mesmo padrão de Automação e Preferências); o campo "Perfil padrão do Farol" em Plano e chaves ganhou o mesmo tratamento. Reviewers não muda (segue precisando da largura total pros chips).

## v2.32.1

**Correções**
- **Espaço vazio à direita nos cards de Conexões e Plano e chaves.** Mesma causa da v2.32.0 (card mais largo que o conteúdo), num lugar que a v2.32.0 não cobriu: `.settings` desses dois painéis (campo estreito de label + input) esticava até a largura do container de 1150px da aba Sistema. Escopado só nesses dois (`#sys-connections`, `#sys-plans`); Reviewers continua de largura total, que é o que os chips precisam.
- **Novidades: rolagem automática virou botão explícito.** A v2.32.0 carregava mais versões sozinha ao rolar até o fim da lista (`IntersectionObserver`); trocado por um botão "Ver mais N versões (M restantes)" clicado por você, sem carregamento silencioso.

## v2.32.0

Dois ajustes de UI na aba Sistema, apontados pelo Wanderson usando o app no dia a dia.

**Melhorias**
- **Novidades carrega por rolagem, não tudo de uma vez.** A lista de versões (67 e crescendo) exibia todo o histórico de uma vez, pesado pra ler e pra rolar. Agora mostra 5 versões e carrega mais 5 conforme você desce (`IntersectionObserver` num sentinel no fim da lista), até esgotar o histórico.

**Correções**
- **Espaço vazio à direita nos cards de Reviewers por projeto.** `.rev-editor` tinha um `max-width: 640px` sobrando dentro do container de 1150px da aba Sistema, deixando uma faixa morta à direita de cada card de organização. Removido o limite; o card agora ocupa a largura real disponível.

## v2.31.0

Correção dos 52 gaps lógicos encontrados na análise completa de 01/08/2026: identidade de conta estrita, radar resiliente a falha parcial, gates de aprovação sem furos, instância única, update seguro, sessões robustas, contratos reais entre UI e servidor, widgets com ciclo de vida completo e persistência atômica. Executado em 9 ondas com TDD (suite foi de 392 pra 538 testes); os detalhes por onda seguem abaixo.

Onda 2 do plano de correção dos gaps lógicos (02/08/2026): resiliência do polling (`check()`).

**Correções**
- **Um ciclo ruim das buscas de "pedido a mim" não zera mais o radar (A2).** Quando só as buscas `--review-requested` falham (ex.: rate limit da API de search do GitHub), o `check()` preserva a fila, o "é meu" do panorama e os marcadores de re-request do último ciclo bom, no mesmo padrão que já valia pra `reviewedKeys` e `myPRs`. `markReRequests` agora distingue "busca falhou" (null, preserva) de "ninguém mais pedido" (Set vazio, limpa como sempre). Antes, a falha parcial zerava a fila, apagava os marcadores (ressuscitando PRs que você ignorou) e re-notificava tudo na recuperação.
- **Carência anti-lag de 10 minutos no re-request (M1).** Logo depois de um review ser postado, o PR ainda ecoa na busca `--review-requested` por atraso do índice do GitHub; esse eco deixou de contar como re-request (antes, cada auto-approve podia relançar uma revisão headless completa à toa). Registro antigo sem carimbo de horário segue valendo como sempre valeu; re-request real dentro da janela entra com atraso máximo de carência + 1 intervalo de polling.
- **`intervalSeconds` inválido no `config.json` é clampado no boot (M2).** Valor não numérico editado à mão virava `setTimeout(fn, NaN)`, ou seja, polling de ~1ms contra o GitHub até esgotar o rate limit. O boot agora aplica o mesmo clamp de 60 a 3600 segundos que o caminho HTTP (updateSettings) já aplicava.
- **`searchPRs` avisa quando o resultado bate o teto de 100 do gh (B10).** O gh corta no `--limit 100` sem avisar e, com best-match como ordenação, um PR pedido a você pode ficar fora do radar em silêncio. Agora fica um WARN no log dizendo qual busca truncou, análogo ao sinal `capped` que as entregas já tinham.

Onda 6 do plano de correção dos gaps lógicos (02/08/2026): robustez de sessão e spawn.

**Correções**
- **Acento não vira mais � na resposta da sessão (M4).** O stream da sessão headless decodificava cada chunk isolado, e um caractere multibyte cortado no limite de 64KB virava U+FFFD dentro do texto, inclusive em review postado. O stdout agora usa `setEncoding('utf8')`, que remonta o caractere entre chunks.
- **Claude que morre no meio da sessão vira erro de verdade, nunca "sucesso" com NDJSON cru (M3).** Quando o processo saía com código != 0 antes do evento result (ex.: heap out of memory), o NDJSON parcial era parseado como envelope e virava "texto" no chat ou SyntaxError genérico no review. Agora exit != 0 sem result é erro com o código real e o stderr embutido, então a classificação de erro transitório do review e o retry de resume do chat enxergam a causa verdadeira.
- **Processo morto antes de ler o prompt não derruba mais o engine (B4).** O stdin da sessão headless não tinha handler de error: um EPIPE assíncrono (prompt maior que o pipe, filho já morto) virava uncaughtException e matava o Farol inteiro. O erro agora é absorvido e a causa real da morte é reportada pelo close.
- **Cancelar uma sessão perto do timeout não vira mais "tempo esgotado" (B3).** Se o timer de 30 minutos vencia na janela entre o seu cancelamento e o close do processo, ele sobrescrevia a flag e o cancelamento aparecia como falha por tempo. O timeout agora respeita cancelamento em andamento.
- **No macOS, Terminal que não abre não deixa mais a sessão presa (M5).** O `open -a Terminal` saindo com código != 0 (permissão de automação negada, MDM) era ignorado: o pill ficava preso, as keys ficavam vistas pra sempre e o PR sumia da fila. Agora o exit != 0 desfaz o visto, remove a sessão, apaga o script órfão e avisa com toast. A mesma correção foi aplicada ao console de login de perfil do Claude, que tinha o mesmo buraco.
- **Duas mensagens rápidas no mesmo chat não geram mais duas respostas concorrentes (B1).** A guarda do chat lia o status, dava await no refresh de token e só então marcava running: duas mensagens na mesma janela passavam as duas. A vez agora é reservada de forma síncrona, sem await no meio; a segunda mensagem é recusada com aviso.
- **Clique duplo numa ferramenta não roda mais a sessão em dobro (B2).** Mesma corrida do chat no launchTool (kudos, diagnóstico): o segundo clique na janela do refresh de token disparava uma segunda sessão headless (custo em dobro, resultado sobrescrito). A marcação de running agora é síncrona e o segundo clique é recusado.

Onda 1 do plano de correção dos gaps lógicos (02/08/2026): identidade de conta (raiz P1).

**Correções**
- **O Farol nunca mais age no GitHub com a identidade errada (A1, a raiz).** Quando o token de uma conta falha no keyring do gh, o `ghEnv` herdava o token da primária: busca `@me`, review postado e sessão Claude saíam assinados pela conta errada, com resultado que parecia válido. Agora existe `tokenFor` (o token da conta pedida, sem nunca herdar) e o `ghEnv` falha alto pra conta pedida sem token; `ghEnv()` sem conta segue caindo na primária, o único fallback legítimo (contrato do update e do doctor).
- **Buscas gh pulam a conta sem token em vez de buscar como outra pessoa (A1, M11).** `searchPRs` e `myAuthoredPRs` devolvem null (falha de busca, que o radar já preserva desde a Onda 2) e as entregas marcam o recorte como parcial, com WARN no log dizendo qual conta está sem token e o que rodar. Antes a busca rodava com o token da primária e os PRs da conta com problema simplesmente sumiam, em silêncio.
- **Review nunca é postado pela conta errada (A1).** `postReview` exige o token da conta dona do PR (sem ele, erro claro e nada é postado) e `myReviewStates` sem token devolve "não sei" em vez de confirmar dedup consultando com a identidade errada.
- **Meus PRs gateiam pela conta dona do PR, não pela primária (M10, A1).** A guarda de `setReviewers` e `mergeSelfPR` tinha a precedência errada: conta do PR sem token passava se a primária tivesse token. Agora a conta do PR sem token recusa mesmo com a primária ok, e a conta do PR com token passa mesmo com a primária deslogada (antes recusava indevidamente). Os leitores best-effort (estado de merge, auto-merge, branch, staleness, pushback) devolvem incerteza pelo contrato de cada um em vez de ler com token herdado.
- **O chat do PR conversa com a conta dona do PR (A3).** `chatSend` deriva a conta e repassa ao `runClaudeStream`: o resume encontra a sessão da revisão headless (perfil Claude certo) e o gh dentro da conversa usa o token certo. Sem token da conta, a conversa nem abre, com mensagem acionável.
- **Revisão só abre sessão de conta com token, e "sem token" é transitório (A1).** `launchReview` filtra por conta: o PR da conta sem token fica na fila (não é marcado como visto nem some), os das contas autenticadas seguem. O ciclo automático filtra em silêncio (sem toast repetido a cada 60s; a barra de contas já mostra "sem token") e a falha por "sem token no gh" entrou na classe transitória: o PR tenta de novo no próximo ciclo em vez de estacionar aguardando ação manual.

Onda 4 do plano de correção dos gaps lógicos (02/08/2026): gates de aprovação e merge (segurança).

**Correções**
- **Cobertura com zero arquivos revisados deixou de ser passe livre (A4).** A rede de segurança do gate de postagem só acusava lacuna quando ao menos um arquivo tinha sido revisado: um envelope declarando o total do diff com leitura zero (o pior caso, nada foi lido) liberava auto-approve e auto-reject, e `reviewed` fora do contrato contava como leitura válida. Agora total declarado sem leitura é lacuna, a postagem automática é segurada e a decisão vai pro humano com a lista.
- **A identidade do PR na decisão vem da fila, nunca do envelope da sessão (M6).** `recordDecision` preferia o campo `pr` que a sessão devolvia (saída de modelo, nada valida): um envelope mentiroso redirecionaria um APPROVE pra outro repositório. Agora `item.pr` é sempre derivado do PR da fila, a postagem e o dedup usam só esse dado confiável, e a memória por autor (dossiês e destaques) é atribuída pela mesma identidade, inclusive no caminho automático.
- **A autoanálise carimba o commit que ela de fato leu (A6).** O SHA era capturado depois da sessão: um push no meio da análise carimbava SHA novo em análise velha (TOCTOU) e a invalidação nunca disparava, deixando o botão Merge em pé sobre código que a análise não leu. Agora o SHA é lido antes da sessão e re-checado no fim; se entrou commit novo, o resultado é descartado com aviso e sem re-analisar sozinho (relançar é decisão do usuário). Na atualização, autoanálises antigas sem SHA registrado são descartadas e pedem re-análise (segurança do botão Merge).
- **O gate de ruleset checa a base real do PR (B7).** `fetchMergeState` não devolvia `baseRefName`, então o fallback que o gate de ruleset usava era código morto: PR recém-analisado, ainda sem a base enriquecida pelo ciclo, consultava o ruleset sem saber a base. O campo agora vem na mesma chamada `gh pr view`, sem custo extra, e o "merge como admin" deixa de ser oferecido quando o ruleset da base bloqueia de verdade.
- **O refresh do estado de merge não engole mais escrita concorrente (B8).** `refreshMergeStates` trocava o mapa inteiro por atacado: uma autoanálise terminando durante os awaits do ciclo tinha o estado recém-gravado engolido, e o botão Merge daquele PR sumia até o próximo polling. A troca virou reconciliação por carimbo de tempo (entrada gravada durante o ciclo sobrevive), preservando as limpezas de sempre: PR que deixou de ser alvo sai e leitura que falhou derruba a entrada.

Onda 5 do plano de correção dos gaps lógicos (02/08/2026): instância única e fluxo de update.

**Correções**
- **Porta ocupada não deixa mais um segundo Farol monitorando o mesmo `~/.farol` (A7).** O listen na porta virou o lock de instância única, valendo também no modo `node server.js` (que o lock do Electron não cobre): o engine só agenda polling e inicia o ciclo depois do listen dar certo. Antes, um segundo processo com a porta ocupada seguia monitorando por conta própria: polling em dobro, risco de revisão dupla com dois posts no GitHub e escrita concorrente no estado local. Com a porta ocupada, a janela do Electron vira só um visor da instância que já roda, e o "Verificar agora" da bandeja não acorda o engine inerte.
- **O update funciona em perfil do Windows com espaço no nome (M14).** O Start-Process do PowerShell 5.1 junta os itens do -ArgumentList com espaço sem citar cada um: um perfil como "C:\Users\Nome Sobrenome" partia o caminho do script em dois argumentos e o installer morria numa janela oculta depois do toast de sucesso. O caminho do -File agora sai citado (aspas duplas embutidas, apóstrofo dobrado), numa função pura testada.
- **A pasta baixada do update não se perde mais quando o polling checa versão no meio do download (M13).** A atribuição do source resolvia a referência de `engine.update` antes do download (que dura minutos); o checkUpdate do ciclo reatribuía o objeto nesse meio tempo e a pasta extraída caía num objeto órfão: o update explodia em 500 e nunca aplicava. A atribuição agora é em dois tempos, gravando no objeto atual.
- **Revisão iniciada durante o download barra o installer (M15).** A checagem de "análise ou chat em andamento" só rodava antes do download; agora re-roda depois dele, nos dois SOs, então o installer não mata mais uma sessão headless que o polling iniciou enquanto o download rodava (possivelmente entre o APPROVE postado e a gravação do estado local).
- **Clique duplo em "Atualizar agora" não dispara mais dois updates ao mesmo tempo (M16).** Sem feedback visual durante o download, o segundo clique disparava um segundo download e dois installers copiando por cima de `~/.farol/app` simultaneamente. A guarda de reentrância liga antes de qualquer espera: o segundo clique é recusado na hora; falha destrava pro próximo clique, sucesso fica travado de propósito (o installer vai fechar e reabrir o app).

Onda 7 do plano de correção dos gaps lógicos (02/08/2026): pipeline de revisão, pushback e fan-out.

**Correções**
- **A recusa de auto-aprovação diz o motivo verdadeiro (M7).** O gate `shouldAutoApprove` devolvia só um booleano e o bloco de transparência tinha que adivinhar por que a aprovação automática não saiu, e adivinhava sempre "política da conta", mesmo quando o bloqueio veio de contestação a outro revisor ou de lacuna de cobertura. O gate agora devolve o motivo estruturado (`{ok, motivo}`) e a linha "a política da conta manda aguardar" só aparece quando a recusa veio de fato da política.
- **Lacuna de cobertura aparece uma vez só nos motivos da decisão (B5).** Dois blocos consecutivos prependavam cada um a sua redação da mesma lacuna, e a decisão pendente listava o mesmo problema duas vezes com textos diferentes. Ficou a redação que mostra a amostra dos arquivos não lidos e explica a consequência ("não posto sozinho").
- **A promessa do toast "tento de novo no próximo ciclo" vale pra qualquer revisão que caiu (M8).** O retry pós-falha transitória dependia de o PR seguir na fila "pra mim" e da política autoReview da conta: revisão iniciada por clique no panorama (que sai da fila no rebuild do ciclo) e conta com auto-revisão desligada nunca eram retomadas. O PR agora é guardado junto das tentativas e o relançamento não depende da fila nem da política, preservando a semântica do lançamento original (clique nunca auto-posta); ficam de fora conta silenciada e conta sem token no gh (guarda da Onda 1).
- **Pushback marcado à mão nunca é sobrescrito pelo scan automático (M9).** Registro manual confirmado é palavra final (contrato do recordPushback): sai do alvo do scan (não gasta gh nem sessão Claude com quem você já resolveu) e, se você marcar à mão enquanto uma classificação está em voo, o resultado dela não atropela o seu. Registro automático continua re-escaneável de propósito (o autor pode continuar a thread).
- **Classificação de pushback que falha não perde o pushback pra sempre (B6).** O marcador de "já escaneei" era gravado antes da sessão de classificação responder: uma falha transitória (rede, limite do plano) marcava o PR como visto e o gate por atividade nunca reabria. O marcador agora só grava quando a classificação responde (mesmo que a resposta seja "não é pushback"); falha reentra no próximo ciclo, sem furar o teto de 2 classificações por ciclo.
- **Fan-out fatia por arquivo quando o caminho não separa o diff (M12).** PR grande com o diff inteiro num diretório só (ou na raiz) produzia um lote único que o chamador descartava, degradando em silêncio pro passe único, exatamente no PR que mais precisa de fatiamento. Entrou um fallback determinístico por arquivo, balanceando linhas entre as partes. Efeito consciente: esses PRs passam a rodar fan-out de verdade e custam mais tokens, a mesma consequência documentada quando o fan-out foi ligado na v2.28.0.
- **O seletor de reviewers não fica 1 hora vazio depois de uma falha do gh (B9).** Um resultado inteiramente vazio da busca de candidatos é sintoma de falha total (rede caída, token vencido), não de org sem gente, e era cacheado pelo TTL de 1 hora. Falha total agora não entra no cache: o clique seguinte refaz a busca.

Onda 3 do plano de correção dos gaps lógicos (02/08/2026): contratos UI e servidor (raiz P3).

**Correções**
- **A paleta de comandos (Ctrl+K) decide de verdade (A5).** Os itens de decisão montavam um `decide()` que nunca existiu em script carregado: o clique morria num ReferenceError engolido e você achava que tinha aprovado. Agora existe um caminho único de decisão (o mesmo do card), o "Pedir mudanças" pela paleta ganha a mesma confirmação do card antes de postar REQUEST_CHANGES no GitHub, a paleta fecha antes de rodar a ação (falha vira toast, nunca paleta travada) e o lote "Aprovar as N pendentes" aprova só as decisões visíveis no escopo atual, não a lista inteira.
- **O botão Cancelar da autoanálise cancela de verdade (M18).** Ele postava `/api/cancel-op`, rota que nunca existiu: o 404 era engolido e a sessão seguia rodando com a UI dizendo "Cancelado". Agora existe a rota `POST /api/self-review/cancel`, que cancela pelo key do PR nos dois estados possíveis (ainda na fila: remove e avisa; rodando: encerra a sessão de verdade), e o botão só afirma "Cancelado" quando o servidor confirma. De quebra, o contrato inteiro virou teste: toda rota `/api` que a UI chama tem que existir no servidor, então rota fantasma nunca mais passa em silêncio.
- **O widget de autoanálise nasce com o key certo, sobrevive ao re-render e fecha quando a análise termina (M20).** O key era montado errado (virava `repo#pull#123`), o re-render da lista destruía o widget menos de 1 segundo depois do clique e nenhum caminho o fechava no fim (acúmulo silencioso de operações órfãs). Agora o key canônico vem do card (com função pura testada como fallback pela URL), o widget é reanexado vivo após cada re-render e o fechamento vem do snapshot do servidor, com proteção explícita contra a corrida do SSE (um estado atrasado não fecha o widget recém-nascido como "concluído").
- **Pushback pendente confirma num clique (M21).** Quando o Farol suspeitava de contestação e sugeria o desfecho, re-selecionar a opção já selecionada não dispara o evento de mudança: o "confirme num toque" prometido não existia. O estado pendente agora traz um botão Confirmar que grava o desfecho sugerido como confirmado; o controle virou função pura testada, incluindo o escape da nota vinda do classificador.
- **"Revisar tudo" não revisa mais a fila inteira por acidente (B22).** Se a fila visível esvaziava entre o render e o clique, a UI mandava `{}` e o servidor interpretava ausência de lista como "revise TUDO", inclusive PRs de outras contas fora do escopo visível. O contrato mudou: `urls` é obrigatório no `POST /api/review` (sem lista, 400 com mensagem explicando), e o botão manda sempre a lista explícita do escopo visível, avisando com toast quando não sobrou nada pra revisar.

Onda 8 do plano de correção dos gaps lógicos (02/08/2026): UI, widgets de operação e estado.

**Correções**
- **Pill de erro não é mais imortal: todo estado terminal expira (M22).** O ciclo de vida das operações virou máquina de estados pura (running anda pra done, error ou cancelled; estado terminal não vira outro nem volta): done some em 3s, erro e cancelamento ficam 6s na tela pra dar tempo de ler, mas sempre somem. Antes, a pill de erro nunca expirava e acumulava uma por tentativa. Reusar o mesmo id de operação também não deixa mais a pill anterior órfã no DOM, e um timer velho de id reutilizado não apaga a operação nova.
- **O widget "Verificando PRs" aparece no lugar certo e volta depois de um erro (B11).** A pill de polling ancorava num id que não existe no HTML (o seletor devolvia null e ela caía no rodapé da página), e uma checagem com erro deixava a operação terminal no mapa, barrando o widget pra sempre: a checagem seguinte nunca mais mostrava feedback. Agora a pill vive ao lado da linha "Última checagem" e o ciclo novo purga o que já terminou antes de criar o widget novo.
- **Resposta velha não vence mais na aba Entregas (M19).** Trocar org ou período com a rede lenta disparava cargas concorrentes e a resposta que chegasse por último pintava a tela, mesmo sendo da escolha antiga. Cada carga agora pega um token de requisição e resposta superada é descartada (a mesma guarda que o chat já fazia por chave), sem encerrar a operação da carga nova.
- **O rótulo de estágio da sessão acompanha o tempo real (B13).** O "(iniciando…)" do card de análise congelava no texto do primeiro paint e só mudava se chegasse snapshot novo. Agora ele envelhece pelo mesmo ticker de 1 segundo do tempo decorrido: "(iniciando…)" até 5s, "(processando…)" até 15s, e some depois.
- **Escopo salvo de conta removida não esvazia mais o Radar (B15).** O filtro de conta persistido no navegador podia apontar pra uma conta removida ou renomeada há meses: o Radar abria vazio, sem nenhum segmento ativo, pra sempre. O escopo órfão agora volta sozinho pra "Todas", validado a cada snapshot (e só quando a lista de contas está presente, pra não resetar uma escolha válida no boot).
- **A barra de contas só aparece onde o filtro por conta age (B14).** A visibilidade virou allowlist (Radar, Destaques e Time, as abas que respeitam o escopo): a barra some da Entregas, que filtra pela org própria e mostrava um filtro que não filtrava nada. Aba nova nasce sem a barra até alguém decidir que ela respeita o escopo.
- **A atividade do chat atualiza a pill em vez de destruí-la, e fechar o painel encerra a operação (B16).** O texto de atividade sobrescrevia o container e matava a pill "Claude respondendo" (a operação ficava órfã no mapa de operações), e a fase genérica sorteada a cada snapshot atropelava o texto real da sessão. Agora o texto vivo entra como etapa da mesma pill, a fase genérica roda só no primeiro paint e fechar o chat no meio da resposta encerra a operação de verdade.
- **Os botões Auto-merge e Merge (admin) reabilitam sozinhos quando o repo muda (B17).** As recusas do repo (sem "Allow auto-merge", ruleset da base) eram marcadas num conjunto que nunca expirava: você ligava a opção no GitHub e o botão continuava desabilitado até fechar o Farol. Os marcadores agora guardam a geração do refresh no momento da recusa e expiram quando chega um refresh de estado de merge mais novo que a marcação.

Onda 9 do plano de correção dos gaps lógicos (02/08/2026): persistência, consumo e cosméticos.

**Correções**
- **Estado corrompido não vira mais reset silencioso (M23, leitura).** Um JSON de estado truncado (queda de energia, por exemplo) era engolido pelo mesmo catch do "arquivo não existe" e voltava a DEFAULTS sem nenhum sinal: multi-conta desfeita, política de auto-approve de volta ao padrão. `readJson` agora distingue os dois casos: primeiro boot segue silencioso, corrupção loga WARN no `farol.log` e preserva o conteúdo em `.bad` pra perícia, sem sobrescrever a primeira evidência.
- **Gravação de estado virou atômica: queda de energia deixa o arquivo antigo ou o novo, nunca um truncado (M23, escrita).** Todos os JSON de estado (config, decisões, pushbacks, chats, autoanálises, consumo, ferramentas, inflight) agora gravam num `.tmp` ao lado e renomeiam por cima do destino. No Windows, um EPERM transitório de antivírus cai em copiar e apagar, que não é atômico mas nunca é pior que a escrita direta de antes.
- **O card "Hoje" do Consumo não zera mais às 21h de Brasília (M17).** O bucket diário do consumo cortava o dia em UTC: entre 21h e meia-noite locais, a sessão ia pro dia seguinte e o card "Hoje" e o gráfico desalinhavam. Server e UI agora cortam no dia local do processo, juntos. Buckets antigos gravados em dia UTC ficam como estão (sem migração, o registro é permanente); a transição pode deslocar por um dia as sessões da noite anterior na série.
- **O "vazio bom" do Radar volta a contar os aprovados de hoje (B12).** O contador comparava epoch em milissegundos fatiado como texto com data ISO e nunca batia (ramo morto da v2.30.0): a fila vazia sempre dizia que nada tinha sido aprovado. A comparação agora é por dia local, na mesma régua do Consumo.
- **Código inline não vira mais markup corrompido no chat e nos relatórios (B18).** `f(*args, **kwargs)` entre crases virava itálico dentro do próprio `<code>`, e link dentro de código virava âncora. O conteúdo de código agora é protegido antes de bold, itálico e link, e restaurado no fim; fora do código tudo formata como sempre.
- **Contagem na fronteira do milhão não mostra mais "1000k" (B19).** O arredondamento do k promovia 999.500 pra "1000k", mentindo a unidade. A promoção pra M agora acompanha o arredondamento: de 999.500 pra cima vira "1,0M".
- **Modelo com major único não exibe mais a data de snapshot como versão (B20).** `claude-sonnet-4-20250514` aparecia como "Sonnet 4.20250514" na tela Consumo; agora é "Sonnet 4", e `claude-haiku-4-5-20251001` segue "Haiku 4.5". Chaves antigas gravadas com o rótulo errado convivem na tela até a história envelhecer (sem migração, mesma decisão do M17).
- **O aviso de teto das Entregas fala o limite real (B21).** A mensagem afirmava 100 quando o teto real da busca é 1000 (fator de 10). O server agora manda o limite no payload e a mensagem usa esse número (fonte única: se o teto mudar, a mensagem acompanha); payload em cache gravado antes do campo existir cai no 1000 atual.

## v2.30.1

Melhoria de UX: feedback visual unificado em todas as operações assíncronas.

**Melhorias**
- **Operações assíncronas nunca ficam silenciosas.** Nove categorias de ação (polling, data loading, análise de PR, merge, chat, ferramentas, update check, settings, session startup) agora mostram feedback visual: spinner animado, progresso com % e texto de etapa, com os padrões consolidados em widgets reutilizáveis (operation widget com progresso, inline pill, toasts de confirmação e typing dots pra respostas).
- **Sistema unificado de operações (`showOp`, `updateOp`, `closeOp`).** Toda ação assíncrona entra no mapa de operações ativas, com atualização de UI em tempo real, ETA visual quando disponível, possibilidade de cancelamento em operações longas, e auto-dismiss após conclusão. Não há mais confusão sobre se o app está travado ou processando.
- **Spinner com CSS animations**, sem gif externo: 6 variações (spin, bounce, fade), todas tematizáveis e suaves em qualquer rede (até 3G). Progress bar com transição suave de %, não em saltos.
- **Três padrões visuais reusáveis:** operation widget (completo, com passo a passo) pra ações focadas, inline pill (compacto, discreto) pra background jobs, e toasts (transientes, confirmação rápida) pra operações one-shot.
- **389 testes green** com cobertura completa dos novos padrões, incluindo cenários de slow network, múltiplas operações simultâneas, erro e cancelamento.

## v2.30.0

Segue o documento de design `Farol Interface` (blocos 1b, 2a, 2c, 2d e 2e).

**Novidades**
- **O Radar virou 3 sub-abas: Pra mim, Meus PRs e Panorama.** A faixa de atalhos que existia antes rolava de lado em janela estreita e escondia metade dos destinos sem avisar que existiam. A busca de PR por URL foi pro Panorama.
- **A borda esquerda dos cards agora indica urgência, não a conta.** Âmbar pro que espera você, vermelho pro que tem bloqueio, azul pro que está rodando, verde pro aprovável. A conta continua visível no ponto e na etiqueta. Como a opção "Só barra" ficaria sem nenhum marcador de conta, as opções de "Identidade nos cards" viraram "Ponto + etiqueta" e "Só ponto", e quem usava a antiga é migrado sozinho.
- **Menu de três pontos no card da fila.** Os 4 botões viraram 1 principal, o chat e um menu. Ignorar é destrutivo e estava a um toque do Revisar: foi pro menu, junto do terminal. O menu abre dentro do card em vez de flutuar por cima.
- **A paleta de comandos traz as decisões pendentes**, incluindo "aprovar as N pendentes", e ganhou botão visível em janela estreita. Antes ela era montada uma vez só ao abrir o app, então as decisões nunca entravam.

**Melhorias**
- **O título do PR não é mais cortado com reticências.** É a informação que faz você decidir se vai revisar, e cortá-la custa mais que a linha extra.
- **Fila vazia passou a confirmar o que o Farol fez** (quantos aprovou hoje, o que monitora, de quanto em quanto tempo), em vez de só dizer que não tem nada.
- **Queda de conexão aparece no meio da tela**, com o número da tentativa. Antes só mudava uma etiqueta no topo, que em janela estreita fica fora de vista.
- **Janela estreita de verdade:** em 380px nada fica abaixo de 11,5px, a ação principal ocupa a linha inteira, a barra de abas quebra em duas linhas, o chat vira uma folha que sobe de baixo e as três sub-abas mantêm os nomes inteiros.
- O emoji de sino saiu das contas silenciadas: o ponto apagado na cor da conta já diz que aquilo está dormindo.

**Correções**
- A contagem ao lado de "Analisando" tinha texto escuro sobre fundo âmbar translúcido em tema escuro, e não dava pra ler.
- As contagens de contexto (Panorama, Meus PRs) deixaram de ser âmbar: se toda contagem é âmbar, nenhuma é urgente.

## v2.29.1

Versão de manutenção: **nada muda na tela nem no comportamento**. Ela existe porque o
código da interface foi reorganizado por dentro e o número da versão precisa acompanhar,
pra uma mesma versão nunca significar dois conteúdos diferentes.

**Por dentro**
- As funções de formatação e de escape da interface (que preparam texto pra ir pra tela) saíram do arquivo de 2.860 linhas onde moravam e ganharam arquivo próprio, com 45 testes. Era o maior arquivo do projeto e o único sem nenhum teste. Entre elas está a que neutraliza HTML antes de exibir, usada em cerca de 240 lugares do app e que nunca tinha sido verificada.

## v2.29.0

**Melhorias**
- **Todas as telas passaram a explicar pra que servem.** O refino de espaçamento que a v2.28.0 fez só na aba Sistema chegou nas outras cinco. Cada seção do app agora tem uma frase abaixo do título dizendo o que ela mostra, com a mesma largura de leitura em todo lugar: eram três tratamentos diferentes pro mesmo tipo de texto, e o Radar não tinha nenhum, apesar de ter seis seções. A descrição do Consumo, que era a maior do app, ficava espremida ao lado do título dentro do cabeçalho; agora é um parágrafo de verdade.
- **O app ficou usável no celular.** Entregas, Destaques e Time não tinham uma linha sequer de regra pra tela estreita. Agora os controles de Entregas ocupam a faixa inteira em vez de se espremer no canto, os cartões de Destaques e Time viram coluna, os botões dos cards de PR ganham largura em vez de sobrar meio botão fora da tela, e o título do PR passa a quebrar em duas linhas em vez de virar reticências.
- **O gráfico do Consumo virou legível no celular.** Ele era desenhado sempre com 820px de largura e depois encolhido pra caber, então num celular os rótulos das datas ficavam com 4 pixels. Agora ele mede o espaço disponível e desenha no tamanho certo, mostrando menos datas quando o espaço é menor. A quebra por tipo/conta/modelo também deixou de espremer a barra num traço.
- **A barra de seções do Radar parou de descolar do topo.** O deslocamento estava cravado em 54 pixels, mas a barra do topo muda de altura (encolhe no celular, cresce quando você monitora mais de uma conta). Dava uma faixa vazada, ou a navegação passava por trás. Agora a altura é medida.

**Acessibilidade**
- **A página passou a ter estrutura.** Não havia nenhum título de nível 1 no documento inteiro, e as abas eram só botões com uma classe: quem usa leitor de tela não tinha como saber quantas abas existem nem qual está aberta. Agora as duas navegações (as 6 abas do topo e as 9 seções do Sistema) se anunciam corretamente, e o estado é mantido junto com a aparência, então os dois não podem mais divergir.
- **Os ícones pararam de ser lidos em voz alta** e os botões que são só ícone (tema, conversar, terminal, fechar) ganharam nome. Os campos de busca, de consulta de PR, de organização, de período e o do chat também: antes o texto só existia como dica que some quando você começa a digitar.
- **Os avisos passaram a ser anunciados.** O toast que confirma "configuração salva" e a faixa de aviso mudavam sem nenhum sinal pra quem não está olhando pra tela.

**Correções**
- O toast podia ficar mais largo que a tela num celular.
- Os controles segmentados (Entregas e Consumo) tinham estilo declarado duas vezes, e a primeira declaração era código morto que nunca pegava. Uma regra de quebra de linha apontava pra uma classe que não existe no app, enquanto os cards de PR, que precisavam dela, ficavam de fora.
- O mesmo seletor de nível aparecia em três tamanhos diferentes dependendo da tela.

## v2.28.0

**Novidades**
- **Escolha quanto o Claude pensa antes de responder.** Em Sistema > Automação, um controle novo de **esforço de raciocínio**, com cinco níveis (padrão do Claude, baixo, médio, alto e muito alto), cada um explicando o que muda e o quanto custa do teu limite. Vale pras sessões autônomas (revisão, autoanálise, pushback, chat e ferramentas); a sessão no terminal não é afetada. O padrão continua sendo deixar o Claude decidir pelo modelo, que é o que o Farol sempre fez, então quem não mexer não vê diferença. Escolhendo Haiku, os cartões desabilitam e explicam o motivo (esse modelo não aceita nível de esforço).
- **Mais modelos pra escolher.** O seletor de modelo das revisões passou de 4 pra 6 opções, com os rótulos dizendo o trade-off de cada uma: além de Opus, Sonnet e Haiku, agora tem **Melhor disponível** (o Claude escolhe o topo da tua conta) e **Fable** (raciocínio longo). Pra caso raro, o `config.json` também aceita o nome completo de um modelo, sem precisar de versão nova do Farol.
- **Busca do Sistema com resultados de verdade.** Digitar na busca da aba Sistema agora devolve uma lista de resultados nomeados, cada um com a seção de onde vem; clicar leva direto pra configuração e pisca a linha. Antes ela acendia várias seções ao mesmo tempo e empilhava tudo na tela. Funciona sem acento (buscar "revisao" acha "Revisão") e avisa quando não encontra nada.
- **As 9 seções do Sistema entraram na paleta de comandos (Ctrl+K).**

**Melhorias**
- **A aba Sistema respira.** As configurações viraram uma linha cada, com o texto à esquerda, o controle à direita e uma divisória entre elas, no lugar do bloco corrido em que tudo ficava colado. A sidebar se separa do conteúdo por espaço em branco em vez de uma borda encostada, a aba ganhou mais largura útil, e cada seção agora tem um título maior com uma frase explicando pra que ela serve. Versão instalada e caminho dos dados foram pro rodapé da sidebar, visíveis de qualquer seção.

**Correções**
- **A revisão em lotes de PR grande nunca tinha funcionado.** Desde a v2.26.0 o Farol media o PR, decidia fatiar em 2 a 4 lotes e montava o plano, mas o plano era descartado antes de chegar no Claude por causa de um argumento perdido no caminho. Na prática, PR grande seguia sendo lido de uma vez só: um PR de 8700 linhas era lido parcialmente e aprovado. Agora o fan-out roda de verdade, com um subagente por lote em paralelo. **A revisão de PR grande fica bem mais completa, e consome mais do teu limite.**
- **Dez divisórias da tela de Sistema não estavam sendo desenhadas.** A cor delas era usada sem nunca ter sido definida, então as separações internas dos cards de conta, do editor de reviewers e do perfil na aba Time simplesmente não apareciam. É boa parte da sensação de "tudo colado".
- **O texto de ajuda dos campos ficava espremido ao lado do campo**, em vez de abaixo dele, em 8 lugares da tela de Sistema.
- **O botão "👥 Reviewers" num PR sem reviewers configurados levava pra uma tela invisível.** Ele abria a aba Sistema mas não a seção de Reviewers, então o usuário via a Visão geral e um aviso falando de algo que não estava na frente dele.
- **O selo de assinatura do Claude aparecia como texto solto**, sem o formato de etiqueta, em Contas e em Plano e chaves.
- **Modelo inválido no `config.json` agora é barrado na largada.** Esse campo entra na linha de comando que o Farol executa e, até aqui, só era validado quando salvo pela tela; editado à mão, passava direto.
- **A tela de Consumo passa a mostrar a versão dos modelos da geração nova** (Opus 5, Sonnet 5, Fable 5), que antes apareciam sem número. Modelos já usados podem aparecer em duas linhas por um tempo, até o histórico novo tomar conta.
- **A UI passa a perguntar ao motor em qual sistema ele está rodando**, em vez de adivinhar pelo navegador. As duas respostas divergiam ao abrir a interface de uma máquina diferente da que roda o Farol.

## v2.27.0

**Novidades**
- **Aba Sistema reorganizada com sidebar de navegação.** No lugar da lista corrida de seções, agora a aba tem uma sidebar fixa à esquerda com 9 seções: Visão geral, Contas, Automação, Conexões, Plano e chaves, Reviewers, Preferências, Novidades e Diagnóstico. Cada seção agrupa as configurações por tema (ex.: os toggles de auto-review, auto-approve, pushback e o modelo ficam em Automação; identidade nos cards, contas silenciadas, som e autostart ficam em Preferências). Um campo de busca no topo da sidebar filtra por texto e mostra só as seções que contêm o termo. Em telas estreitas (abaixo de 720px) a sidebar vira uma faixa horizontal com os mesmos itens. Os controles, IDs e o fluxo de persistência continuam iguais.
- **Perfis nomeados de assinatura do Claude, e um por conta GitHub se você quiser.** O campo único "Assinatura do Claude" (Sistema) vira um gerenciador de perfis: crie quantos precisar (ex.: "BIUD Trabalho", "Pessoal Max"), cada um com o próprio diretório de config, escolha um como padrão do Farol e, opcionalmente, atribua um perfil diferente pra cada conta GitHub monitorada (Sistema > Contas). Sem nenhum perfil criado, nada muda: o campo `claudeConfigDir` legado continua valendo do mesmo jeito, 100% compatível com quem nunca mexeu nisso.
- **Selo de status por conta e por perfil.** Tanto a tabela de contas quanto o gerenciador de perfis mostram, ao lado de cada um, o e-mail logado no diretório de config correspondente, ou "SEM LOGIN" se faltar o `claude login` ali. O selo se atualiza sozinho ao salvar.
- **Botão de login dedicado pras assinaturas Claude, sem precisar sequestrar um PR.** Tanto o perfil padrão quanto cada perfil salvo ganham um botão "Abrir sessão de login", que abre um terminal só com o `claude`, sem tocar em PR, fila ou token do GitHub nenhum.

**Correções**
- **Fechar a sessão de terminal sem terminar a revisão não faz mais o PR sumir da fila.** Fechar a sessão sempre devolve o PR à fila (é seguro: se a revisão foi mesmo postada, o GitHub já não lista mais o PR como pendente).
- **`config.json` editado à mão (ou corrompido) não derruba mais o Farol.** Se o campo dos perfis de assinatura Claude viesse num formato inesperado, toda busca de PR e toda sessão de review quebravam. Agora o Farol se protege desse dado na largada.
- **Caminho de perfil com aspas ou quebra de linha não roda mais comando nenhum.** Um diretório de perfil malformado conseguia escapar do script gerado (Windows ou macOS) e executar o que estivesse escrito ali. Corrigido rejeitando esses caracteres ao salvar.
- **Remover um perfil usado por mais de uma conta não deixa mais ninguém "preso" a ele.**
- **O perfil padrão legado não fica mais invisível depois de virar um perfil novo.** Migrar o campo antigo pra um perfil agora já marca esse perfil como o padrão na hora.
- Salvar cor, rótulo ou org de uma conta não dispara mais, à toa, a checagem de status da assinatura Claude.

## v2.26.1

**Correções**
- **Atualizar no macOS voltou a funcionar.** O pacote de atualização era gerado no Windows com `\` separando as pastas, e o zip exige `/`. No Mac isso derrubava a atualização com "falha ao extrair (unzip): appears to use backslashes as path separators", e nenhuma versão publicada até aqui era instalável por lá pelo botão Atualizar (só pelo instalador offline). O empacotador passa a gravar os caminhos certos e a auditoria do pacote reprova antes de publicar se o defeito voltar.
- **Aviso do unzip não derruba mais a atualização.** O Farol tratava qualquer saída diferente de zero do `unzip` como erro, inclusive o código 1, que no Info-ZIP significa aviso e não falha. Agora quem decide se o pacote presta é a checagem do instalador dentro dele, então um aviso cosmético não interrompe mais quem está atualizando (inclusive vindo de um pacote antigo).

## v2.26.0

**Novidades**
- **PR grande passa a ser revisado em lotes, por vários revisores em paralelo.** Acima de 1000 linhas ou 20 arquivos, o Farol divide os arquivos do PR em 2 a 4 lotes coesos (por afinidade de pasta, então arquivos da mesma feature ficam juntos) e dispara um revisor por lote, ao mesmo tempo. Cada um lê por completo só o lote dele, sabendo quais arquivos estão nos outros lotes, pra poder sinalizar dependência cruzada sem opinar sobre arquivo que não leu. No fim, tudo é consolidado num relatório único, com a decisão tomada uma vez só sobre o conjunto. PR abaixo do limiar (72% dos casos) continua exatamente como era.
- **Motivo, medido e não achado:** revendo 44 reviews reais, o tamanho dos PRs varia 4359 vezes e o tamanho do relatório varia 3; a relação entre linhas do diff e citações de `arquivo:linha` é estatisticamente nula. Nos PRs acima de 2000 linhas, 3 de 5 saíram sem uma única citação ancorada. Uma leitura só não dá conta de 8 mil linhas com atenção, e o resultado aparecia como "nada encontrado".
- **Cobertura da leitura virou informação de primeira classe.** A revisão agora declara quantos arquivos do diff realmente revisou e quais ficaram fora. Se ficou algum de fora (um revisor de lote falhou, por exemplo), o PR vai pra "Precisa da sua atenção" com a lista, em vez de aprovar sozinho. Antes, "nenhum achado" num PR de 74 arquivos era indistinguível de "li um quinto e não vi nada".

**Melhorias**
- **Aprovando com ressalva, a ressalva agora aparece no PR**, escrita com naturalidade, como um revisor sênior mencionaria de passagem. Aprovar segue sendo aprovar (ressalva nunca bloqueia), mas o autor passa a saber o que foi notado. Fica de fora do PR, propositalmente, o que é assunto interno nosso e não recado pro autor: card que não deu pra confirmar por falha de acesso, review que não era pedido a você, discordância com outro review, política de conta e cobertura incompleta.

## v2.25.0

**Novidades**
- **Revisão independente quando outra ferramenta já revisou o PR** (Acrity, SonarQube, Snyk, ou um colega). O Farol passa a formar o veredito dele pelo código e pelo card ANTES de ler o review alheio, pra não ancorar. Se o apontamento do outro é real e passou pela nossa revisão, ele **adota** com a severidade própria: pegar o que a gente perdeu é o principal ganho de ler o review deles.
- **Discordar virou exceção com barra alta, e cada tipo tem nome próprio.** Em vez de chamar tudo de "falso positivo", agora há quatro rótulos, cada um exigindo prova específica: *falso positivo* (o fato está errado; exige `arquivo:linha` que refuta e que não exista leitura razoável em que o apontamento seja verdadeiro), *fora do escopo pactuado* (exige o texto do PR, spec ou card que documenta o adiamento), *pré-existente* (exige o diff provando que o arquivo não foi tocado) e *critério não vigente no repo* (exige contagem medida). **Faltando prova, o Farol fica calado sobre o apontamento e entrega só a análise dele:** silêncio não é erro, e contestar errado queimaria a credibilidade do review inteiro.
- **Contestação nunca sai sozinha pro PR.** Dizer publicamente que outro revisor errou é afirmação séria, então qualquer discordância força o PR pra "Precisa da sua atenção", com o apontamento e a prova na tela, mesmo que a conta esteja configurada pra aprovar sozinha. Vale também pro reprovar sozinho. Discordância sem prova é descartada e não conta como discordância.
- O Farol também não contesta preferência de severidade ou tom, decisão de produto que não é dele, funcionamento interno da outra ferramenta, nem nada só pra economizar trabalho: apontamento real e barato se resolve, não se discute. E concede antes de discordar (se 3 dos 4 apontamentos procedem, isso vem primeiro).

## v2.24.2

**Correções**
- Re-request de review (autor pede sua revisão de novo num PR que você já revisou) agora é identificado de forma confiável e volta a ser revisado sozinho, sem precisar de clique. A causa: a detecção comparava dois resultados de busca diferentes do GitHub (quem me pediu de novo x quem eu já revisei), e essa segunda busca tem indexação assíncrona, então às vezes ficava atrasada em relação à primeira no mesmo ciclo, e o re-request nunca era reconhecido. Agora o "já revisei" vem do histórico local do próprio Farol (instantâneo, sem depender de índice externo), e a auto-revisão relança sozinha assim que detecta, do jeito que já funcionava pra PR novo.

## v2.24.1

**Novidades**
- **Mini-navegação no Radar.** Uma barra de âncoras logo no topo da aba lista só as seções que têm algo pra ver agora (Analisando, Precisa de você, Sua fila, Recentes, Meus PRs, Panorama), com a contagem ao lado; clicar rola suave até lá. Quando a fila cresce, some o scroll de caça.
- **Paleta de comando (`Ctrl+K` / `Cmd+K`).** Abre uma busca central pra ir a qualquer aba ou seção do Radar, disparar Verificar agora ou Alternar tema, e também reconhece uma URL de PR do GitHub ou uma key (`org/repo#NN`) colada ou digitada, abrindo a conversa salva na hora. Navega com <kbd>↑</kbd>/<kbd>↓</kbd>, confirma com <kbd>Enter</kbd>, fecha com <kbd>Esc</kbd>.

## v2.24.0

**Novidades**
- **Clique no alerta leva direto ao PR.** Clicar em qualquer notificação de revisão (aprovado sem/com ressalvas, reprovado, precisa da sua atenção, PR novo único) abre o Farol já no card certo: a tela rola até ele e dá um pulso de destaque. Antes o clique só abria a janela e você caçava o card.
- **Badge de pendências sem abrir o app.** Enquanto houver decisão esperando você, o ícone na barra de tarefas ganha uma bolinha (Windows) ou o Dock mostra o número (macOS), e o tooltip da bandeja diz quantas são. Zerou, o badge some.
- **Atalhos de teclado.** <kbd>J</kbd>/<kbd>K</kbd> navegam nas decisões pendentes, <kbd>A</kbd> aprova, <kbd>M</kbd> pede mudanças, <kbd>C</kbd> comenta, <kbd>P</kbd> pula, <kbd>/</kbd> foca a consulta de PR por URL, <kbd>1</kbd> a <kbd>6</kbd> trocam de aba e <kbd>?</kbd> mostra a lista completa. Nada dispara enquanto você digita num campo, com diálogo aberto ou no chat.

**Melhorias**
- Com a janela do Farol em foco, o aviso aparece só dentro do app (toast); a notificação do sistema não duplica mais o mesmo aviso por cima.

## v2.23.8

**Melhorias**
- Os alertas de revisão dizem o desfecho e o motivo, em vez do tom de "sem você". A taxonomia agora é: **Aprovado sem ressalvas** (revisão completa, nenhum ponto de atenção), **Aprovado com ressalvas** (mostra a primeira ressalva e aponta pra Revisões recentes, onde estão todas), **Reprovado** (mudanças pedidas, com o motivo) e **Precisa da sua atenção** (lidera com o motivo real, não com uma contagem de motivos). A mudança vale pros três canais: notificação do sistema, avisos dentro do app (toasts) e notificação do navegador.

## v2.23.7

Ajuste de quando o pushback aparece, e a aba Novidades de volta em dia.

**Correções**
- O pushback (detecção automática de contestação do autor) agora só é avaliado quando o seu review de fato apontou algo: PR que você bloqueou (pediu mudanças) ou aprovou com ressalva. Aprovação limpa, sem nenhum ponto de atenção, não gera mais pushback (antes qualquer review seu entrava no scan, inclusive aprovação sem ressalva). A resposta do autor depois do review continua sendo condição pra aparecer.
- A aba Novidades tinha parado na 2.23.4; agora lista de novo todas as versões (2.23.5, sobre o "terminal piscando", e 2.23.6, com as correções do macOS, incluídas).

## v2.23.6

**Correções**
- macOS: o Farol agora abre de verdade pelo Finder, Spotlight e Launchpad. O lançador executava o Electron por um script que dependia de `node` no PATH; aberto pelo Finder (que lança com PATH mínimo), morria em silêncio, sem janela e sem log. Agora o lançador executa o binário nativo do Electron direto, sem depender de nada no PATH. Primeira correção validada num Mac de verdade (Apple Silicon), vinda do PR #3 de @thiagocarvalho-dev.
- macOS: a janela sobe na frente e com foco, tanto na abertura quanto no clique seguinte no ícone. Antes ela subia atrás de tudo e sem foco, dando a impressão de que o app não tinha aberto.
- macOS: ícone do Farol no Finder/Spotlight (o `.icns` agora vem no pacote) e também no Dock em execução (antes aparecia o ícone cru do Electron).

## v2.23.5

**Correções**
- Acabou o "terminal piscando": aquela janela de console que abria e fechava sozinha de tempos em tempos enquanto o Farol rodava. A causa não era um comando do Farol (todos já rodam com janela oculta): era a telemetria do GitHub CLI, que dispara um processo próprio desanexado (`gh send-telemetry`), e esse processo, sem console herdado, faz o Windows abrir um console novo visível (na prática, uma janela do Windows Terminal piscando a cada lote). O Farol agora desliga a telemetria do `gh` em tudo o que dispara (`GH_TELEMETRY=false`, o desligamento oficial documentado pelo próprio GitHub CLI), cobrindo os comandos diretos, os `gh` de dentro das revisões e as sessões de terminal. Diagnóstico feito com o registro de processos da v2.23.4 mais um observador de janelas: o flash coincidia com `gh send-telemetry` + `tzutil /g`, nunca com os comandos do Farol.

## v2.23.4

**Correções**
- Quando o autor pede sua revisão DE NOVO (re-request review) num PR que você já tinha revisado, o Farol volta a mostrar o PR na sua fila como "pedida de novo", em vez de deixá-lo parado no Panorama como "aguardando o autor". Antes, como o PR já tinha sido visto na 1ª revisão, a re-solicitação não reaparecia na sua tela. Agora reaparece uma vez (e some quando você re-revisa ou ignora), com o botão "Re-revisar".

**Diagnóstico**
- Novo interruptor "Registrar processos (diagnóstico)" na aba Sistema (vem desligado): quando ligado, registra em `workspace/state/spawns.log` cada comando que o Farol dispara, com horário, pra ajudar a caçar um "terminal piscando" (correlacionar o flash com o comando). Registra só o comando, nunca token.

## v2.23.3

**Melhorias**
- A interface responde melhor a janelas estreitas (útil porque o app já tem bastante aba e painel). Em telas menores: a barra de abas encolhe e rola em vez de estourar o topo, o botão "Verificar agora" vira só o ícone, e as linhas de lista e barras de ação quebram em vez de cortar botão ou texto. Em telas largas nada muda. Testado de 1280px até 400px sem overflow.

## v2.23.2

**Correções**
- A aba Consumo não mostra mais a barra de filtro por conta no topo. Ali a medição é do Farol como um app (uso total de tokens), não de uma conta específica, então o filtro não se aplicava e só dava a falsa sensação de bug (selecionar uma conta e o número não mudar). A quebra "Por conta", que é explícita, continua. O texto da tela deixa isso claro.

## v2.23.1

Ajuste do Consumo de tokens (introduzido na v2.23.0).

**Melhorias**
- O Consumo de tokens saiu da aba Sistema e virou uma **aba própria** (Consumo), uma tela dedicada só pra acompanhar o uso. Agora com gráficos: uma **linha do tempo** (barras por dia) com a métrica selecionável (total, input, output ou cache) e a janela selecionável (7, 30 ou 90 dias), e uma **quebra** por tipo, conta ou modelo. Gráficos leves, sem dependências. Segue sendo só rastreio pessoal: não influencia nenhuma decisão da automação.
- O registro passou a ser permanente: saiu o botão de zerar, pra o histórico não se perder.

## v2.23.0

Registro de consumo de tokens e mais histórico de revisões recentes.

**Novidades**
- Novo painel **Consumo de tokens** (aba Sistema): mostra quanto as sessões autônomas do Claude gastaram (revisão, autoanálise, pushback, ferramentas e chat), com total, hoje e últimos 7 dias, e quebras por tipo, por conta e por modelo. É só rastreio pra você ter noção do gasto no dia a dia; não muda nada na automação, a qualidade segue sendo o único critério das decisões. O registro é local e sem custo extra (lê o que a própria sessão já reporta).

**Melhorias**
- "Revisões recentes" mostra mais histórico: a tela passa a receber as 30 mais recentes (era 8) e o histórico guardado sobe pra 200 (era 30), pra você não perder o que fez faz tempo.

## v2.22.0

Aba Entregas: a visão do que entrou nos projetos e de quem está entregando.

### Novidades
- **Aba Entregas.** Uma tela nova mostra os PRs mergeados, por qualquer pessoa (não só o que o Farol revisou), em duas fatias: **por repositório** (o pulso de cada projeto) e **por responsável** (quem está entregando). Cada grupo mostra a contagem e expande pra lista de PRs. Escolha o período no topo: **Hoje, 7, 15 ou 30 dias**. É só leitura, nada é postado. Quando uma organização tem entregas demais no período, a tela avisa que está mostrando as mais recentes.
- **Seletor de organização na aba Entregas.** A visão é por organização: a sua principal (a primeira monitorada) já vem selecionada, e você troca pra outra org num clique. Com mais de uma conta, cada org aparece com a conta dona.

## v2.21.0

As revisões postadas passam a parecer escritas por você, não por um bot.

### Novidades
- **Review humano e personalizado.** O corpo que o Farol posta no PR deixa de ter cara de máquina: saíram os carimbos que entregavam a automação ("aprovado automaticamente pelo Farol", "pedido de mudanças automático", "por isso não auto-aprovei") e o formato rígido de template (caixas de alerta, "Placar", checklist de critérios, prefixos "suggestion (non-blocking)"). No lugar, o review sai no seu tom, direto e sem travessão, e o formato **se adapta à senioridade do autor**: com estágio/júnior vira uma prosa de mentor (reconhece o que ficou bom, explica os ajustes, enquadra como "quase lá"); com pleno/sênior/arquiteto fica enxuto e direto, de par pra par. Usa todo o perfil da pessoa (papel, competência por área, histórico de pushback) pra personalizar, sem mudar a decisão nem o rigor. As ressalvas de um PR auto-aprovado seguem visíveis pra você em Revisões recentes, só não vão mais coladas no PR com carimbo.

## v2.20.0

Consulte a conversa de qualquer PR pela URL, mesmo os que já saíram da lista.

### Novidades
- **Consultar um PR por URL.** Um campo discreto embaixo de "Revisões recentes": cole a URL de um PR e o Farol abre a conversa salva dele (o teu chat com o Claude sobre aquele review), mesmo que o PR não apareça mais na lista, seja porque saiu pelo limite de 30 recentes, seja porque está numa conta que não é a selecionada. Reusa o mesmo painel de chat de sempre; nada do fluxo atual muda. As conversas ficam guardadas mesmo depois que a revisão sai do histórico.

## v2.19.1

Qualidade de volta como padrão: Opus e pushback ligados, com a economia disponível pra quem quiser.

### Correções
- **Padrões voltaram pra qualidade.** Na v2.19.0 eu tinha deixado Sonnet e o pushback desligado como padrão (mirando economia). Revertido: o padrão volta a ser o **Opus** (melhor) e a **detecção de pushback ligada**. As opções de economia (Sonnet/Haiku, desligar o pushback) continuam ali em Sistema pra quem um dia quiser, mas não são mais o padrão. O conserto que importa segue: se o limite do plano estourar, o Farol retoma sozinho no reset, sem largar o PR sem análise, então dá pra priorizar qualidade sem se preocupar com o teto.

## v2.19.0

O Farol gasta muito menos do teu limite do Claude, e se recupera sozinho quando o limite reseta.

### Novidades
- **Modelo leve nas revisões (Sonnet por padrão).** As sessões autônomas do Farol (review, pushback, autoanálise) passam a rodar em Sonnet, que consome bem menos do teto do teu plano Claude que o Opus. Dá pra escolher o modelo em Sistema (Sonnet, Haiku, Opus ou o padrão do claude); a sessão no terminal não é afetada. Se você quer a revisão mais afiada e não se importa com o gasto, é só voltar pra Opus.
- **Detecção automática de pushback agora é opt-in.** Como ela roda uma sessão do Claude por PR contestado (consumindo do teu limite), passou a vir **desligada**; ligue em Sistema se quiser. A marcação manual de pushback continua funcionando sempre.

### Correções
- **Erro transitório não estaciona mais o PR sem análise.** Quando a revisão falha por algo que se resolve sozinho (limite do plano atingido, queda de rede, ou o `claude` temporariamente indisponível), o Farol agora **retoma sozinho** no próximo ciclo (o limite volta no reset), em vez de largar o PR na fila sem análise esperando você clicar. Só estaciona de vez depois de várias tentativas.

## v2.18.0

Escolha qual assinatura do Claude o Farol usa, sem mexer no seu login principal.

### Novidades
- **Assinatura do Claude por diretório (Sistema).** Antes o Farol usava sempre o login do `claude` da máquina, então as revisões e a classificação de pushback consumiam a sua conta principal (por exemplo, a de trabalho). Agora dá pra apontar, no campo "Assinatura do Claude" em Sistema, um diretório de config próprio, logado noutra conta: as sessões do Farol (as automáticas e as de terminal) passam a usar aquela assinatura, sem tocar no seu `claude` de codar. Alternar entre assinaturas é só trocar esse caminho (vazio volta pra padrão da máquina). Você faz o `claude login` nesse diretório uma vez; a aba Saúde mostra a conta em uso e avisa se o diretório ainda não tem login. Sem isso configurado, nada muda.

## v2.17.0

O pushback agora é detectado sozinho, direto do PR, sem você marcar à mão.

### Novidades
- **Detecção automática de pushback.** Quando o autor contesta um review seu no próprio PR (responde, rebate, re-pede review), o Farol percebe sozinho e classifica o desfecho (o autor tinha razão, você tinha, ou meio-termo), sem depender da sua marcação. Como funciona: um gatilho barato olha se o autor teve atividade depois do seu review; só aí o Farol lê a thread (leitura pura, nunca posta nada) pra julgar. Quando o desfecho fica claro, ele registra sozinho; quando fica em dúvida, aparece um "confirmar?" em Revisões recentes com o desfecho sugerido, e você resolve num toque, só os ambíguos. Tudo isso alimenta o perfil da pessoa e calibra o tom dos reviews futuros dela, sem mexer na decisão técnica. A marcação manual continua existindo, agora como correção quando você discordar do que o Farol inferiu.

## v2.16.1

Pente-fino: correções encontradas numa revisão do projeto.

### Correções
- **Não duplica mais a revisão de um PR já em análise.** Clicar "Revisar" (ou dois cliques rápidos) num PR que já estava sendo revisado sozinho não abre mais uma segunda revisão do mesmo PR.
- **Aprovação por conta mais segura.** Se você põe uma conta pra aguardar sua ação nos PRs impecáveis, os PRs com ressalva também aguardam (antes, num caso de configuração, o PR com ressalva podia ser aprovado sozinho enquanto o impecável esperava).
- **O seletor de papel no card do PR não fecha mais sozinho.** Enquanto você escolhe o papel de alguém no card, uma atualização de fundo não interrompe mais a escolha.
- **Kudos sempre da conta certa ao abrir Destaques.** Não aparece mais, por um instante, o resumo da conta anterior.
- **Novidades completas.** As versões 2.0.0 (a cara nova) e 1.19.0 (multi-conta) voltaram pra lista de novidades do app, que as tinha pulado.

## v2.16.0

O Farol passa a lembrar dos pushbacks pra calibrar os reviews futuros de cada pessoa.

### Novidades
- **Memória de pushback.** Quando um review seu é contestado e o autor tinha razão (ou não), você registra isso num clique na linha de "Revisões recentes": o desfecho (o autor tinha razão · nós tínhamos razão · meio-termo) e uma nota curta opcional. A partir daí, nas próximas revisões automáticas daquela pessoa, o Farol leva o histórico em conta pra calibrar a postura: onde ela já mostrou que estava certa, ele afirma com mais humildade antes de apontar algo parecido; onde você estava certo, mantém a posição com clareza. Como o resto do perfil, isso mexe só no tom e na postura, nunca na decisão técnica.

## v2.15.0

A senioridade vira um perfil de verdade: papel da pessoa + competência por domínio.

### Novidades
- **Perfil de review por pessoa (papel + matriz por domínio).** A marcação única de senioridade deu lugar a dois eixos. O **papel** cobre carreira e posição (Estágio, Júnior, Pleno, Sênior, e agora também Tech Lead, Arquiteto e Especialista) e dá o tom-base do review. A **matriz por domínio** (Backend, Frontend, Dados, Infra, cada um em Básico → Autoridade) reconhece que a mesma pessoa pode ser autoridade numa área e estar começando em outra: no domínio onde ela é autoridade o review defere e foca no alto nível; onde ela está começando, explica mais e pega os fundamentos com cuidado. Continua valendo a regra de ouro: isso muda só o tom e a postura, nunca a decisão técnica (aprovar, pedir mudanças, o card, o gate seguem pelos fatos do código). O papel se marca no card do PR e na aba Time; a matriz por domínio fica na aba Time. Quem você já tinha marcado como Estágio/Júnior/Pleno/Sênior é migrado sozinho pro papel, nada se perde.

## v2.14.0

Dá pra marcar a senioridade de alguém direto do card do PR, não só na aba Time.

### Novidades
- **Seletor de senioridade no card do PR (fila e "Precisa de você").** Antes a senioridade só era marcável na aba Time, que lista quem já foi revisado ao menos uma vez, então o primeiro PR de alguém novo (um estágio que acabou de chegar, por exemplo) saía sempre com o tom neutro. Agora o seletor aparece junto do autor no próprio card, tanto na fila quanto em "Precisa de você", então você marca no momento em que vê o PR e a revisão já sai no tom certo. A marcação é a mesma da aba Time (uma por pessoa), só ganhou mais um lugar pra ser feita.

## v2.13.0

Contas diferentes passam a ser revisadas em paralelo.

### Novidades
- **Uma revisão por conta ao mesmo tempo.** Antes o Farol revisava um PR por vez no total, então uma análise demorada de uma conta segurava a fila das outras. Agora cada conta roda a sua revisão em paralelo (a BIUD e a pessoal, por exemplo, ao mesmo tempo), e dentro da mesma conta continua uma por vez, pra não pesar demais na máquina. A separação por conta que veio no patch anterior já garante que nada se mistura na tela.

## v2.12.1

A revisão em andamento no Radar passa a respeitar a conta selecionada.

### Correções
- **"Analisando agora" e a fila passam a respeitar a conta selecionada.** Antes, a revisão em andamento e a fila apareciam iguais em qualquer conta, então enquanto o Farol analisava um PR de uma conta você via aquilo mesmo estando em outra. Agora a seção do Radar filtra pela conta escolhida (em "Todas" mostra tudo), sem misturar trabalho e pessoal. As demais seções (Precisa de você, panorama, fila de cards) já respeitavam.

## v2.12.0

A revisão automática passa a falar no tom certo pra cada pessoa, pela senioridade dela.

### Novidades
- **Senioridade por pessoa (aba Time).** Cada pessoa do time ganha um seletor de senioridade (Estágio, Júnior, Pleno ou Sênior), marcado à mão. A revisão automática usa isso pra ajustar o TOM e a forma de comunicar o veredito: com um estágio, reconhece a iniciativa e explica os ajustes como aprendizado, sem desanimar mesmo quando pede mudança; com uma pessoa sênior, vai direto ao ponto. É só linguagem: a decisão técnica (aprovar, pedir mudanças, o card, o gate) continua igual pra todo mundo, valendo só pelos fatos do código. Quem você não marcar recebe o tom neutro de sempre. Vale na revisão autônoma (a que o Farol posta); a sessão de terminal segue como está.

## v2.11.0

A automação por conta agora age no que já estava esperando, explica quando segura um aprovável, e ganha a opção de reprovar sozinho.

### Correções
- **"Revisa na hora" passa a valer pros PRs que já estavam na fila.** Antes a auto-revisão só disparava pra PR que acabava de chegar, então se você ligava "revisa na hora" numa conta, o que já estava esperando ficava parado até o clique manual (era o "configurei e não agiu"). Agora vale pra toda a fila elegível da conta. PRs que você cancelou, ou que falharam por motivo que não é rede, ficam de fora até você reabrir, pra não ficar relançando sozinho.
- **Quando um aprovável fica esperando por causa da sua política, agora fica claro o porquê.** Antes o PR ia pra "Precisa de você" mostrando só os motivos técnicos; agora o motivo diz que foi a política da conta que segurou (e como mudar em Sistema > Contas), pra você não achar que o Farol ignorou a regra.

### Novidades
- **Reprovar sozinho, opt-in por conta.** Cada conta ganha um quarto controle, "quando tem bloqueios": por padrão espera você, mas você pode ligar "reprova sozinho" pra que, num review pedido a você e com bloqueios reais, o Farol poste o "pedir mudanças" com os pontos anexados (marcado como automático). Desligado por padrão; clique no panorama nunca posta; e ele não re-pede mudanças se você já pediu.

## v2.10.0

O resumo de kudos agora respeita a conta selecionada, e os controles de automação por conta ficaram mais claros.

### Correções
- **Kudos compilados passam a respeitar o filtro de conta.** Antes o resumo de destaques do time aparecia igual em qualquer conta, então na conta pessoal você via kudos de trabalho (e vice-versa). Agora o kudos é por conta: cada conta tem a sua compilação, gerada só com os destaques daquela conta, e o painel some quando a conta selecionada ainda não tem kudos gerado. Em "Todas" ele compila o conjunto todo, como antes.

### Melhorias
- **Rótulos da automação por conta reescritos pra ficarem óbvios.** Os três controles do painel Contas agora dizem em palavras diretas o que fazem ("quando chega um PR pra você", "quando fica aprovável sem ressalvas", "quando fica aprovável com ressalvas"), com uma linha explicando que o que você não escolher segue o padrão geral, e opções sem jargão ("revisa na hora", "só põe na fila", "aprova e destaca as ressalvas", "espera você aprovar").

## v2.9.0

Cada conta do GitHub decide sozinha como o Farol age nos PRs dela.

### Novidades
- **Política automática por conta (painel Contas, aba Sistema).** Cada conta ganha três controles próprios: (1) **quando chega revisão** (revisa sozinho, só põe na fila ou herda o padrão global); (2) **PR aprovável sem ressalva** (aprova sozinho ou aguarda sua ação); (3) **PR aprovável com ressalva** (aprova ressaltando os pontos de atenção ou aguarda você). Assim a conta do trabalho pode revisar e aprovar sozinha o que é seguro, enquanto a pessoal só põe na fila e espera você decidir, sem misturar as regras. O que você não configurar por conta segue o padrão global (os dois toggles gerais em Sistema), que continua valendo pra tudo.

### Melhorias
- **Filtro por conta reforçado no Time e no Destaques.** As duas visões respeitam a conta selecionada na barra, então dá pra ver só o que pertence àquele GitHub sincronizado.

## v2.8.3

Confirmação com impacto nas ações que mexem no GitHub.

### Melhorias
- **Merge, Merge como admin e Pedir mudanças agora confirmam com impacto.** Essas ações escrevem no GitHub (e o merge admin fura o gate de review do time), então passam a abrir a caixa de confirmação, igual ao Remover conta, explicando o que a ação faz antes de agir, no lugar do aviso genérico do navegador.

### Interno
- **Build do instalador de macOS reproduzível em qualquer SO.** O `tools/make-offline-mac.sh` foi refeito pra baixar o Electron darwin e embutir (o Mac descompacta na instalação), então dá pra gerar o `.command` sem um Mac, de forma repetível.

## v2.8.2

Primeiro instalador de macOS (beta) de verdade, anexado à release.

### macOS
- **Instalador beta pra macOS (Apple Silicon), montado sem um Mac.** A release passa a incluir o `Farol-Instalar-mac.command`. O truque: em vez de montar o app do Electron no Windows (o que quebraria os symlinks do `.app`), o instalador embute o Electron para macOS e deixa o próprio Mac descompactar na hora da instalação, offline. Como o suporte a macOS nunca rodou num Mac de verdade, é beta: baixe, na 1ª vez abra com botão direito > Abrir (quarentena), e se algo quebrar use "Exportar diagnóstico" (Sistema > Saúde) e mande o relatório. Com esse retorno a gente corrige e libera a versão final. Macs Intel (x64) ainda não têm instalador; peça que a gente gera.

## v2.8.1

Preparação do suporte a macOS.

### macOS
- **Instalação de macOS mais robusta.** O `install.sh` passou a garantir o bit de execução do Electron ao instalar, pra não depender de o pacote preservar as permissões (importante pro instalador montado fora do Mac).

## v2.8.0

Um jeito de pedir socorro (e um freio antes de remover conta).

### Novidades
- **Exportar diagnóstico** (Sistema > Saúde). Um clique gera um relatório com o essencial pra corrigir um problema: versão, plataforma, ambiente (gh/claude/git bash), contas, config, estado atual e o log de falhas. Não inclui token nem senha. Você copia e manda pra quem mantém o Farol. É especialmente útil pra destravar o suporte a macOS: quem instalar no Mac gera o relatório e manda, e dá pra reparar o que estiver quebrando sem precisar de acesso à máquina.

### Melhorias
- **Remover conta com confirmação clara.** O botão Remover (no painel Contas) agora abre uma caixa que explica o impacto antes de agir: o que para de ser monitorado, o que não é apagado (o seu GitHub e a memória de reviews ficam intactos) e que dá pra readicionar depois. No lugar do aviso genérico do navegador.

## v2.7.0

Contas gerenciáveis pela tela, e a auto-aprovação passa a ser opt-in.

### Novidades
- **Editor de contas na aba Sistema.** Dá pra adicionar e remover conta, e editar o rótulo, a cor, o tipo (Trabalho/Pessoal) e as organizações de cada uma, direto na tela, sem precisar abrir o config.json. O tipo é o que faz a faixa de identidade dizer "1 de trabalho e 1 pessoal"; a cor é a que separa as contas no painel.

### Mudanças
- **"Aprovar sozinho tudo que for aprovável" agora vem DESLIGADO por padrão.** Antes vinha ligado; como o Farol é público e usado por mais gente, cada pessoa passa a decidir o próprio nível de automação. Se você quer que ele poste o APPROVE sozinho nos PRs aprováveis, ligue em Sistema > Configurações. O gate estrito de sempre (aprova sozinho só os casos sem ressalva) continua valendo com a opção desligada.
- **A barra de contas não mostra mais o contador de PRs pendentes fora do Radar.** Em Destaques e Time o número não tinha a ver com o conteúdo da aba.

## v2.6.1

O seletor de reviewers só oferece quem faz parte da organização.

### Correções
- **Candidatos de reviewer por organização.** Ao configurar os reviewers de um projeto, o dropdown listava as pessoas de todas as orgs monitoradas juntas, então na conta pessoal apareciam colegas do trabalho (e vice-versa), o que não faz sentido: não dá pra pedir review de quem não é da org. Agora cada org oferece só os próprios membros e times. Se uma org não tem membros enumeráveis (ex.: um namespace pessoal sem organização no GitHub), o campo vira uma entrada pra digitar o handle na mão.

## v2.6.0

Destaques e Time separados por conta: nada de misturar trabalho e pessoal.

### Novidades
- **Destaques e Time agora separam por conta.** Quando você monitora mais de uma conta do GitHub, as abas Destaques e Time agrupam por conta (e a barra de contas volta pra elas, pra filtrar como no Radar), em vez de jogar tudo num balaio só. Cada review passa a guardar a organização de origem, então a memória sabe de qual conta veio.
- **Registros antigos num grupo "Geral".** A memória gravada antes desta versão não tinha essa marca de conta (principalmente no Time), então esses registros aparecem juntos num grupo "Geral" até o autor ser revisado de novo. Daqui pra frente, tudo entra já separado.

## v2.5.0

Reviewers por projeto reinventado: um padrão por organização, e só as exceções aparecem.

### Novidades
- **Padrão por organização.** Você define uma vez o grupo de reviewers de uma org (ex.: os 8 do biudtech), e ele vale pra todos os projetos dela quando você clica em "👥 Reviewers". Chega de repetir a mesma lista repo a repo (era a maior fonte de poluição visual da tela de Sistema).
- **Só as exceções aparecem.** Os projetos que fogem do padrão viram uma linha enxuta com o diff ("padrão − fulano", "padrão + ciclano"); os que seguem o padrão colapsam numa linha só ("14 projetos seguem o padrão"). De dezenas de blocos altos pra um padrão + poucas exceções.
- **Migração num clique.** Quem já tinha listas repetidas por repo vê um botão "Criar padrão" que detecta o grupo comum, vira o padrão e recolhe os projetos iguais na hora, deixando só as diferenças como exceção.
- **O botão "👥 Reviewers" agora funciona em qualquer repo da org**, mesmo sem config própria: ele cai no padrão da org. Antes, num repo sem lista, o botão não fazia nada.

## v2.4.2

A barra de contas só onde ela filtra: no Radar.

### Correções
- **Barra de contas some das abas onde não fazia nada.** Antes, o seletor de contas (Todas / por conta) aparecia também em Sistema, Time e Destaques, mas trocar de conta ali não mudava o conteúdo (Sistema é global; Time e Destaques são memória do time, sem separação por conta). Agora a barra aparece só no Radar, que é onde ela realmente filtra, e some nas outras abas pra não confundir.

## v2.4.1

Atualização não mente mais: se o Farol não conseguiu ler as releases, ele diz.

### Correções
- **Diagnóstico de atualização honesto.** Quando o Farol não consegue ler as releases do canal de update (o repositório está sem acesso pra sua conta, ainda não tem release, ou a rede falhou), a aba Sistema passa a deixar isso claro, em vez de mostrar "você está na versão mais recente" e esconder que existia atualização. Se o repo de update for privado, a conta primária do gh precisa ter acesso a ele (ou o repo precisa ser público).

## v2.4.0

Aprovável é aprovado na hora: o Farol não fica mais dependendo do seu clique, e deixa os pontos de atenção claros.

### Novidades
- **Aprova sozinho tudo que for aprovável.** Quando a revisão automática conclui que o PR está aprovável (veredito approve), o Farol posta o APPROVE na mesma hora, sem esperar sua decisão, em vez de parar em "Precisa de você" nos casos com ressalva. Vale só pros reviews que pediram a você (revisão iniciada por clique no panorama continua nunca postando sozinha).
- **Pontos de atenção sempre claros.** Ao aprovar sozinho, o Farol anexa as ressalvas ao próprio comentário do APPROVE no PR (ex.: "card não totalmente comprovado", checks em andamento), e mostra esses pontos em "Revisões recentes" (é só expandir o item). Nada de aprovar no escuro.
- **Controle em Configurações.** O comportamento vem ligado. Em Sistema > Configurações, "Aprovar sozinho tudo que for aprovável" desliga isso: aí o Farol só aprova sozinho os casos sem ressalva (protocolo estrito de antes) e chama você no resto.

## v2.3.0

O "Re-revisar" do panorama voltou a ser útil: só aparece quando o código mudou.

### Melhorias
- **Panorama detecta review desatualizada.** Um PR que você já aprovou (ou pediu mudanças) volta a mostrar o botão "Re-revisar" quando, e só quando, entra commit novo depois da sua review. Sem commit novo, ele fica como "nada a fazer" (aprovado) ou "aguardando o autor" (mudanças pedidas), sem o botão que não fazia sentido. O Farol compara o commit da sua última review com o topo atual do PR, best-effort: em qualquer incerteza, não reintroduz o botão.

## v2.2.0

Menos poluição no editor de reviewers: cada projeto sob a sua conta dona.

### Melhorias
- **Reviewers por projeto agrupados por conta.** Quando você monitora mais de uma conta, a lista de reviewers por projeto (aba Sistema) deixa de ser um bloco único e passa a mostrar cada projeto sob a conta dona (Pessoal, BIUD, etc.), com a cor da conta no cabeçalho. Projetos de orgs fora das suas contas caem em "Outros". Conta única continua com a lista simples de sempre.

## v2.1.0

Suas contas do GitHub, separadas e claras: de quem é o PR, por qual conta você responde, e o que silenciar.

### Novidades
- **Barra de contas.** Uma barra no topo alterna entre Todas e cada conta do GitHub que você monitora (trabalho, pessoal, mais de um emprego). Cada conta ganha cor e identidade próprias, e a visão foca só naquela conta com um clique, sem misturar.
- **De quem e por quem.** Cada card mostra o autor do PR (quem escreveu, @handle da pessoa) separado da sua conta (a cor e a etiqueta). Ao focar uma conta, a faixa do topo diz "revisando e postando como @você", pra nunca haver dúvida de qual identidade responde.
- **Contas silenciadas.** Aquele PR de teste antigo, de uma empresa que você não mexe mais, sai da visão Todas, dos avisos e da auto-revisão, sem ser perdido: ele continua ali, intacto, e reaparece ao selecionar a conta. Silencie e reative na aba Sistema > Contas.
- **Painel de contas.** A aba Sistema lista suas contas com identidade, org e estado, e um botão pra silenciar ou reativar cada uma.

### Melhorias
- **Panorama mais honesto.** Um PR que você já aprovou não mostra mais o botão "Re-revisar" (que só faz sentido quando entra commit novo); no lugar, fica o estado ("nada a fazer" ou "aguardando o autor").
- **Dois ajustes de exibição** (Sistema): como as contas silenciadas aparecem na visão Todas (recolher, esmaecer ou ocultar) e quanto marcador de conta cada card mostra (barra e etiqueta, só barra ou só ponto).
- **Reviewers por projeto** mais enxuto na aba Sistema.

## v2.0.0

A cara nova do Farol: um painel de comando pras suas revisões, com o Radar no centro.

### Novidades
- **Navegação lateral no lugar das abas do topo.** Radar, Destaques, Time e Sistema agora ficam numa barra à esquerda, com a conta sempre à vista no rodapé e um aviso no Radar quando alguma decisão está esperando por você.
- **Resumo do dia no Radar.** Uma faixa no topo mostra num relance quantas decisões precisam de você, o tamanho da sua fila, o que está sendo analisado agora e quantos PRs você já revisou hoje. Tudo lido do estado real, sem número inventado.

### Melhorias
- **Cards e listas mais legíveis.** A fila, o panorama, os Meus PRs e o feed ao vivo das revisões ganharam respiro e hierarquia melhores, mantendo a identidade do farol e exatamente os mesmos fluxos (revisar, conversar sobre o PR, autoanálise, pedir reviewers e mergear).

## v1.19.0

Um Farol para todas as suas contas do GitHub: o trabalho e o pessoal no mesmo radar.

### Novidades
- **Acompanhe várias contas ao mesmo tempo.** O Farol agora observa mais de uma conta do GitHub de uma vez (a do trabalho e a pessoal, por exemplo) e junta os PRs das duas no mesmo painel. Cada PR sabe de qual conta veio, e toda ação (buscar, revisar, comentar, pedir reviewers, mergear, abrir no terminal) usa o token certo daquela conta, sem misturar identidade nem te obrigar a trocar de login. Quem usa uma conta só não muda nada: continua como estava.

### Notas
- **Como ativar o multi-conta.** Preencha o bloco `accounts` no `~/.farol/config.json` (uma entrada por conta, com o login e as organizações que ela observa). Sem esse bloco, o Farol segue no modo de conta única de sempre.
- **Novo endereço das atualizações.** A partir desta versão o Farol se atualiza a partir do repositório pessoal (`wandersonaadsantos/farol`).

## v1.18.0

Autoanálise que virou passado não engana mais: commit novo zera o veredito.

### Melhorias
- **A autoanálise de um PR é descartada quando entra commit novo.** Se você analisa, vê o veredito, e depois empurra um commit que muda o cenário, o card volta pra "não analisado" (em vez de mostrar o resultado velho, que já não vale). É só reanalisar quando quiser.
- **"Merge (admin)" não aparece quando não resolve.** Se o repo usa ruleset que o `--admin` não fura, o card mostra "Precisa de aprovação" em vez do botão que ia falhar.

### Correções
- Times enterprise (que o GitHub não aceita como reviewer de PR) saíram do seletor de reviewers e não são mais tentados, então o log parou de encher de aviso. Merge admin barrado por ruleset virou aviso, não erro, no log.
- **Fonte de update = release do GitHub (git), uma só.** O app instalado passa a atualizar só a partir das releases publicadas, nunca de código local ainda não mergeado. A pasta-fonte local vira opt-in (só se `updateSource` apontar um caminho no config).

## v1.17.0

Configurar quem revisa ficou visual: escolha as pessoas e times de uma lista, por projeto.

### Novidades
- **Seletor de reviewers por projeto.** Em Sistema, cada repo tem seus reviewers escolhidos de uma lista dos membros e times da organização (chips), sem digitar handle na mão (nada de typo). Os times aparecem pelo nome.
- **Copiar o grupo pra outros repos.** Cada projeto tem um "copiar pra…" que replica a lista inteira de reviewers em quantos repos você quiser de uma vez, sem re-selecionar todo mundo.
- **Botão "Reviewers" sem config leva pra tela de configuração.** Se o repo ainda não tem reviewers definidos, clicar no botão abre a configuração já com o projeto pronto pra você escolher, em vez de mostrar um erro.

### Correções
- Release notes deixam de sair com acentos e emojis quebrados (o publish-release passou a ler o CHANGELOG como UTF-8).

## v1.16.0

Instalar ficou um clique: um único `.exe` que instala e abre. E cada PR seu passou a mostrar de onde pra onde ele vai.

### Novidades
- **Instalador de arquivo único (Windows).** Agora é um `Farol-Setup-vX.Y.Z.exe` só: duplo clique instala e abre o Farol. Sem extrair zip, sem procurar o `Instalar.cmd` no meio de vários arquivos, sem terminal.
- **De/para de branch nos cards.** Cada PR em "Meus PRs" mostra a branch de origem e a de destino (ex.: `feature/x → develop`), pra você bater o olho e saber o rumo do merge.
- **Botão "👥 Reviewers" por PR.** Configure os reviewers padrão de cada projeto (aba Sistema) e, num clique no card, o Farol te atribui e pede review dessa lista, na hora, sem confirmação. Aceita pessoas e times (`org/time`).

### Correções
- O instalador não exige mais `node`/`npm` no modo offline (o Electron já viaja embutido e só é copiado), coerente com o "sem pré-requisitos".

## v1.15.0

As cópias instaladas passam a se atualizar sozinhas.

### Novidades
- **Atualização automática por GitHub Releases.** Cada máquina checa a última release (pelo `gh` que você já usa) e se atualiza sozinha quando sai versão nova. O download é leve: só os arquivos do app, o Electron já está instalado. Assim, toda versão publicada chega no time sem reinstalar na mão.

### Notas
- Bootstrap: cópias anteriores à 1.15.0 não têm o auto-update; instale a 1.15.0+ uma vez pra ligar o mecanismo. Daí pra frente, automático.

## Versões anteriores (resumo)

- **v1.14.0** — Instalador offline com o Electron embutido (sem Node/npm/download).
- **v1.13.0** — Auto-merge só é oferecido quando o repo permite; senão, sobra o Merge (admin) com aviso.
- **v1.12.0** — Aba Sistema passou a listar as novidades de cada versão.
- **v1.11.0** — O botão Merge só aparece quando dá pra mergear de verdade (lê a mergeabilidade real do PR).
- **v1.10.0** — Quando a proteção de branch bloqueia, o Farol oferece Auto-merge ou Merge como admin.
- **v1.9.0** — Botão pra copiar um prompt de correção/melhoria a partir da autoanálise, pronto pra colar no chat.
- **v1.8.0** — Botão Merge nos "Meus PRs" aprováveis (só os seus, com as travas de segurança).
- **v1.7.0** — Nível do agente (Opus/Sonnet) visível na análise e fila de análise transparente (um por vez, com posição).
