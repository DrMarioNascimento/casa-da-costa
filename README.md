# A Casa da Costa · Dragon Games

## Identidade — 14/12/2026

**Studio Dragon Games · Universo MOSAICO** — identidade criativa da família MOSAICO. **Criação e Desenvolvimento:** Prof. Mário César Nascimento, PhD e Osana Melo Nascimento.

## Investigação · 17/12/2026

Em A Mesa, a decisão pede registros pertinentes. No Solo, o arquivo acompanha a retomada e a escolha de rever a ocorrência. A decisão continua valendo até 20 pontos, com 14 pelas respostas e 6 pelo confronto que sustenta a resposta principal. A Noite permite rever a ata. Em O Impostor, as pistas do relógio, os depoimentos e as oportunidades de acesso têm origens verificáveis.

### Caderno de provas

Em A Mesa e no Solo, a prova exigida acompanha o cômodo, a duração e a ocorrência. Em A Noite, escolha o trecho da ata e alterne apresentação e contestação. Na primeira pergunta de O Impostor, abra **Reconstituir os clarões** e teste a hipótese de troca de ocupantes. As 18 tramas incluem uma contestação própria.

Abra o Caderno durante a partida. Cada modalidade oferece quinze perguntas sobre a mesma ocorrência. Em **Outra pergunta**, escolha o que retomar. Em cada investigação há quatro caminhos. Consulte uma pista, formule uma hipótese e faça uma diligência independente ou cruze duas vias iniciais. Uma pista inconclusiva gasta tempo e conserva a origem. Uma conclusão sustentada vale três pontos no Caderno, com placar separado. Ao assinar, cite duas origens pertinentes. A devolutiva explica a lacuna se o par não for suficiente.

Antes da primeira consulta, escolha o papel. O Investigador mapeia diligências, o Cético contesta a hipótese, o Arquivista verifica a procedência, o Cronista recupera uma consulta perdida e o Decisor registra uma minuta. A escolha fica sob controle de quem joga.

A oficina oferece planta 2D, projeção 3D e alinhamento manual sobre a câmera. As três vistas têm os mesmos critérios de conclusão. O vídeo é opcional e local. Fechar a oficina ou ocultar a página encerra a câmera. A operação não adiciona uma segunda origem ao registro que motivou a inspeção.

**Histórico** conserva os últimos 90 pareceres por navegador, caso, modalidade e participante. As anotações e a avaliação opcional ficam no aparelho e podem ser exportadas em JSON. Revise o conteúdo antes de compartilhar o arquivo. Limpar os dados do navegador remove o histórico local. As atas anteriores permanecem legíveis na migração.

### Verificação técnica

O comando `node tests/medir-caderno.cjs` executa a C1 adaptada com estratégias determinísticas e gabarito conhecido. O resultado avalia a estrutura das decisões. O teste de câmera usa uma fonte simulada. A avaliação de uso com pessoas e em aparelhos físicos continua separada.

Com as dependências instaladas por `npm ci`, rode `npm test`. Para exercitar as 18 tramas, execute também `node tests/imp-casa.cjs`. As verificações automatizadas usam dados de teste. Antes de ampliar o acesso, confira uma sala real com Mestre, participantes e telão, a reconexão por outro aparelho e a câmera em dispositivos compatíveis.

## Disponibilidade e novidades — 24 de outubro de 2026

**A Casa da Costa permanece em testes fechados.** A página de apresentação não constitui liberação geral da atividade. A condução e a participação seguem os controles e convites do projeto. A abertura pública do Eita! e dos recursos educacionais do portfólio não altera este estágio nem as condições de uso desta obra.

Mantida a autoria conjunta de **Mário César Nascimento e Osana Melo Nascimento**.

[Ver todos os recursos públicos](https://www.drmarionascimento.com.br/#acesso-publico). O acesso respeita [LICENSE.md](LICENSE.md).

## Contexto técnico — registro de 19 de outubro de 2026

A Casa da Costa tem repositório e domínio próprios, com A Mesa, O Impostor, A Noite e a adaptação Solo preservada. O Solo é documentado em [solo/README.md](solo/README.md). As cópias antigas no Dragon não substituem a manutenção aqui. O acesso aos jogos continua em testes internos; `npm test` cobre caminhos e não valida todos os fluxos de sala e RA.

## Desenvolvimento e acesso

Os jogos estão em diferentes etapas de desenvolvimento, teste e aperfeiçoamento e ainda não foram lançados ao público. Nesta fase, os testes são realizados internamente, sem participação externa.

Enquanto os jogos estiverem em desenvolvimento, regras, interfaces e funcionalidades poderão mudar. Algumas páginas poderão apresentar demonstrações do projeto, mas isso não significa que os jogos estejam disponíveis para participação do público.

Mário César Nascimento estuda **Game Design e desenvolvimento de jogos**. Estes projetos acompanham esse percurso de formação e experimentação. As autorias e condições de uso de cada projeto estão identificadas em [LICENSE.md](LICENSE.md).

**Development status:** internal testing only; external participation is not open. Demonstration pages do not constitute a public game launch. Rules, interfaces and features may change.


Projeto MOSAICO em desenvolvimento, com endereço oficial em **https://casa-da-costa.dragongames.dev.br** (GitHub Pages).
Separado do repositório `Dragon` em 14/10/2026 — regra "um jogo = um repositório = um subdomínio"
(ver [organização dos jogos](https://github.com/DrMarioNascimento/Dragon/blob/main/documentos/ORGANIZACAO-DRAGON.md)).

| Endereço | Conteúdo | Origem no Dragon |
|---|---|---|
| `/` | escolha da versão | — |
| `/a-mesa/` | entrada da Mesa; jogo em `/a-mesa/MOSAICO-mesa.html` | `historias/casa-da-costa/a-mesa/` + `jogos/casa-da-costa/a-mesa/` |
| `/o-impostor/` | entrada do Impostor; jogo em `/o-impostor/mesa.html`; laboratório de RA em `/o-impostor/laboratorio-ra.html` | `historias/casa-da-costa/o-impostor/` + `jogos/casa-da-costa/o-impostor/` |
| `/a-noite/` | A Noite (app montado; base `/a-noite/`) | `jogos/casa-da-costa/a-noite/` |
| `/solo/` | Solo | `jogos/casa-da-costa/solo/` |
| `/telao.html?jogo=casa-da-costa` | telão | `telao.html` |

Arquivos comuns copiados do Dragon (cópia própria deste jogo): `firebase-room.js`, `firebase-user.js`,
`abertura-casa.js`, `hipoteses-por-camada.js`, `papel-camada.js`, `brand/`.

Firebase: a Mesa (`a-mesa/MOSAICO-mesa.html`) e a Noite (`a-noite/room-shell.js`) usam `mosaico-game`; O Impostor usa `oimpostor-c30e0`. As configurações auxiliares herdadas não devem ser confundidas com a entrada efetivamente carregada por cada versão.
O domínio `casa-da-costa.dragongames.dev.br` deve constar em *Authentication → Domínios autorizados* nos projetos usados por cada entrada. A presença do domínio no console não foi verificada nesta revisão documental.

Testes: `npm test` (integridade dos caminhos). Os testes completos da Casa continuam no Dragon até a limpeza.

## Autoria e licença

Criação de **Mário César Nascimento e Osana Melo Nascimento**. As condições do projeto de origem Dragon/MOSAICO acompanham esta separação em [LICENSE.md](LICENSE.md); as licenças e os créditos de terceiros permanecem nos respectivos arquivos.

Portal Dragon Games: https://dragongames.dev.br/

## Realidade aumentada — 25/10/2026

Revisadas as animações das cenas de RA, com relevo nos textos dinâmicos e clima nas cenas externas pertinentes. Consulte [decisões, compatibilidade e verificações](RA-VOLUME-MOVIMENTO.md).
