'use strict';
const ORDEM=['sete','cinco','apagao','nome','corpo','perceber'];
const CHAVE_ROT='mosaico_casa_ultima_partida_solo';
/* O SOLO LÊ O BANCO. NÃO REESCREVE O CASO.
   Até 02/09/2026 este arquivo tinha a própria tabela EVID com dezenove fatos e
   um SETS com a seleção por pergunta — uma SEGUNDA CÓPIA do que já está em
   ../v1/casos/casa-da-costa.json. O README desta pasta sempre disse que a
   realidade factual é única e não deve ser duplicada aqui; a tabela dizia o
   contrário. Era exatamente o arranjo que deixou o cânone antigo sobreviver
   meses dentro dos módulos sensoriais: duas listas da mesma verdade, e nada
   que obrigasse as duas a mudarem juntas.

   Agora tudo sai do banco:
     título e fato   fragmentos[F##].t e .d
     que fatos entram  selecao[pergunta].centrais
     agrupamento     relacoes[], pelas peças que cada relação exige
     inferência      o efeito daquela relação

   O ÍCONE fica aqui porque é decoração, não fato: o banco descreve a noite,
   não a tipografia. Código sem ícone cai num neutro em vez de sumir. */
const ICONE={F01:'☕',F02:'✦',F03:'▤',F04:'⌁',F05:'⌇',F06:'≈',F07:'◐',F08:'✉',F09:'§',
 F10:'⋰',F11:'▯',F12:'♨',F13:'◒',F14:'♨',F15:'⚡',F16:'⏻',F17:'▣',F18:'◇',F19:'⌁',
 F20:'▦',F21:'⋮',F22:'△',F23:'⌁',F24:'⌇',F25:'⏱',F26:'⏲',F27:'✉',F28:'§',F29:'⌂',
 F30:'▯',F31:'✉',F32:'▦',F33:'⌂',F34:'▯',F35:'§',F36:'⋰'};

function banco(){return (state.caso&&state.caso.fragmentos)||{};}
function relacoesDoCaso(){return (state.caso&&state.caso.relacoes)||[];}

/* A relação a que um fragmento pertence — a primeira que o exige entre as
   suas peças. Fragmento fora de qualquer relação fica sozinho no seu grupo,
   e a tela de relações já descarta grupo de um só. */
function relacaoDe(cod){
 return relacoesDoCaso().find(r=>(r.pecas||[]).some(g=>(Array.isArray(g)?g:[g]).includes(cod)))||null;
}
function evid(cod){
 const f=banco()[cod]; if(!f)return null;
 const r=relacaoDe(cod);
 return {title:f.t,fact:f.d,hora:f.h||'—',icon:ICONE[cod]||'◈',
   relation:r?r.id:('so-'+cod), inference:r?r.efeito:'um fato isolado não sustenta leitura'};
}
/* Os fatos de uma pergunta partem das CENTRAIS da seleção — as que o banco
   declara indispensáveis para aquela pergunta fechar.

   Mas centrais sozinhas não bastam AQUI, e isso é próprio do solo: o fluxo é
   fato → RELAÇÃO → inferência, e uma relação só aparece quando duas ou mais
   das suas peças estão em mão (relationGroups descarta grupo de um). Medido:
   as oito centrais de "sete" pertencem a oito relações diferentes, então a
   tela de relações abria VAZIA — o miolo do modo desaparecia sem erro nenhum.

   Então o conjunto fecha o que abre: para cada relação que uma central toca,
   entram as peças que faltam dela. `pecas` é uma lista de GRUPOS de
   alternativas — basta um código de cada grupo. */
function conjunto(k){
 const sel=(state.caso&&state.caso.selecao&&state.caso.selecao[k])||null;
 const B=banco(); const centrais=(sel&&sel.centrais||[]).filter(c=>B[c]);
 const tem={}, dentro=[];
 const por=c=>{if(c&&B[c]&&!tem[c]){tem[c]=1;dentro.push(c)}};

 /* AS RELAÇÕES VÊM PRIMEIRO, e não as centrais. O fluxo do solo é
    fato → RELAÇÃO → inferência, e relação só aparece com duas peças em mão
    (relationGroups descarta grupo de um). Medido: as oito centrais de "sete"
    pertencem a oito relações diferentes — servindo as centrais primeiro, ou a
    tela de relações abria vazia, ou o conjunto ia a vinte fragmentos, que são
    vinte quebra-cabeças numa sessão de uma pessoa.
    Então: escolhe as relações que a pergunta mais apoia, completa cada uma, e
    só depois enche o que sobrar com as centrais que ficaram de fora. */
 const TETO=10;
 const cand=relacoesDoCaso().map(r=>{
  const grupos=(r.pecas||[]).map(g=>(Array.isArray(g)?g:[g]).filter(x=>B[x])).filter(g=>g.length);
  const apoio=grupos.filter(g=>g.some(x=>centrais.indexOf(x)>=0)).length;
  return {grupos:grupos,apoio:apoio,custo:grupos.length};
 }).filter(r=>r.grupos.length>=2&&r.apoio>0);
 cand.sort((a,b)=>b.apoio-a.apoio||a.custo-b.custo);
 cand.forEach(r=>{
  if(dentro.length+r.custo>TETO)return;
  r.grupos.forEach(g=>{
   const central=g.find(x=>centrais.indexOf(x)>=0);
   por(central||g[0]);
  });
 });
 /* o que sobrou de central entra se couber: a pergunta pediu esses fatos */
 centrais.forEach(c=>{ if(dentro.length<TETO) por(c); });
 return dentro;
}

const RITMO=window.ACRitmo;
const state={phase:'home',caso:null,key:null,answers:{},marco:null,papeisPronto:false,pontosSolo:{},relogios:{},etapaDesde:0,
  percursoPronto:false,percursoResultado:null,percursoEtapa:'janela',atividades:[],atividadeI:0,sensorPronto:false,sensorTempos:[],mosaico:[],mosaicoPick:null,mercadoEtapa:0,mercadoEscolhas:[],pontuacao:null,resultadoVista:'apuracao',apuracaoEtapa:0,apuracaoTimer:null};
const app=document.getElementById('app');
function esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function valida(k){return !!(state.caso&&state.caso.partidas&&state.caso.partidas[k]&&conjunto(k).length);}
function proxima(){let u='';try{u=localStorage.getItem(CHAVE_ROT)||''}catch(e){}let i=ORDEM.indexOf(u);for(let n=1;n<=ORDEM.length;n++){let k=ORDEM[(i+n+ORDEM.length)%ORDEM.length];if(valida(k))return k}return state.caso.perguntaPadrao||'sete';}
function marcarUsada(){try{localStorage.setItem(CHAVE_ROT,state.key)}catch(e){}}
function header(){
  var chip='';
  try{
    if(window.MosaicoPapelCamada){
      window.MosaicoPapelCamada.injetarCss();
      chip=window.MosaicoPapelCamada.chipHtml('casa-da-costa');
    }
  }catch(e){}
  return '<div class="shell"><div class="top"><div class="brand">MOSAICO · MODO SOLO</div><div class="badge">A Casa da Costa · 1867</div>'+chip+'</div>';
}
/* Entrada e retomada usam a mesma ocorrência identificada, inclusive após
   recarga. Só iniciar outra investigação consome a rotação da pergunta. */
const CHAVE_SOLO='mosaico_solo_costa_cloud';
const GRAVAVEIS=['phase','key','marco','variacaoId','ordemSemente','answers','correct','rascunho','percursoPronto',
 'percursoResultado','percursoEtapa','atividades','atividadeI','sensorPronto','sensorTempos','papeisPronto','pontosSolo',
 'mosaico','mosaicoPick','mercadoEtapa','mercadoEscolhas','hipoteseInicial','leituraFinal','pontuacao','resultadoVista',
 'apuracaoEtapa','relogios','_papelOk','fontesDecisao'];
let casoBase, aguardandoSolo=false;
function instantaneoSolo(){
  if(!state.caso||!state.key||!state.ordemSemente||state.phase==='home'||aguardandoSolo)return null;
  const x={versao:2};
  for(const key of GRAVAVEIS)if(state[key]!==undefined)x[key]=state[key];
  return x;
}
function assumirCaso(c){
  if (!c?.variacao?.id) throw new Error('A ocorrência solicitada não abriu.');
  state.caso=c;window.CASO=c;state.variacaoId=c.variacao.id;
}
function fichaSolo(){return 'solo|'+state.variacaoId+'|'+state.ordemSemente;}
function cadernoSolo(){
  CriteriosCasa.iniciar('solo',state.variacaoId,'local',state.key+'|'+state.ordemSemente);
}
async function load(){
  try{
    const r=await fetch('../a-mesa/casos/casa-da-costa.json?v=20261217');
    if(!r.ok)throw Error('Banco indisponível');
    casoBase=await r.json();
    let x=null;
    try{x=JSON.parse(localStorage.getItem(CHAVE_SOLO)||'null');}catch(_){}
    const salvo=x?.variacaoId&&x.phase!=='home'&&ORDEM.includes(x.key)?x:null;
    assumirCaso(await window.CasaVariacoesSolo.preparar(casoBase,salvo?.variacaoId));
    if(salvo?.versao===2 && salvo.ordemSemente && ['marco','percurso3d','sensor','papeis','mosaico','mercado','map','decision','result'].includes(salvo.phase)){
      for(const k of GRAVAVEIS) if(salvo[k]!==undefined)state[k]=salvo[k];
      cadernoSolo(); render(); return;
    }
    state.key=salvo?.key||proxima();
    start();
  }catch(e){
    console.error('Casa · ocorrência indisponível',e);
    app.innerHTML=header()+'<div class="hero pf-card"><h2>Não foi possível abrir esta ocorrência.</h2><p class="muted">Seu registro foi preservado. Confira a conexão e recarregue a página.</p><button class="btn" onclick="location.reload()">Tentar novamente</button></div></div>';
  }
}

/* A pilula de conta (#mosaico-account, de firebase-user.js) e position:fixed
   no canto superior direito, com z-index 99990. O cabecalho do Solo poe a
   badge do caso e os chips de papel/camada exatamente ali: medido a 375px,
   ela cobria a badge de x=154 a 177 e a metade de cima dos chips.
   O cabecalho passa a comecar ABAIXO dela. A altura e medida, nao chutada:
   ela cresce quando o e-mail da conta e longo. */
function medirPilulaDaConta(){
  var aplicar=function(){
    /* offsetParent e SEMPRE null num elemento position:fixed — nao serve para
       saber se ele esta na tela. Vale o retangulo e o display. */
    var c=document.getElementById('mosaico-account');
    var r=c&&getComputedStyle(c).display!=='none'?c.getBoundingClientRect():null;
    var alto=r&&r.height?Math.ceil(r.bottom+8):0;
    document.documentElement.style.setProperty('--solo-conta',alto+'px');
  };
  aplicar();
  if(window.ResizeObserver)try{new ResizeObserver(aplicar).observe(document.body)}catch(_){ }
  new MutationObserver(aplicar).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['style','class','hidden']});
  window.addEventListener('resize',aplicar);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',medirPilulaDaConta,{once:true});else medirPilulaDaConta();
function render(){if(!state.caso)return;let h=header();if(state.phase==='home')h+=home();if(state.phase==='briefing')h+=briefing();if(state.phase==='percurso3d')h+=percurso3d();if(state.phase==='sensor')h+=sensor();if(state.phase==='marco')h+=marco();if(state.phase==='papeis')h+=papeisTela();if(state.phase==='mosaico')h+=mosaico();if(state.phase==='mercado')h+=mercado();if(state.phase==='map')h+=map();if(state.phase==='decision')h+=decision();if(state.phase==='result')h+=result();
  /* O giro dos ícones: em toda etapa, menos na apuração e no pódio. */
  if(state.phase!=='result'&&window.ACGiro)h+=ACGiro.html();
  try{
    /* O andaime de hipóteses pertence à análise/dedução. Na Mesa ele só
       aparece depois da coleta; no Solo deve obedecer à mesma sequência. */
    var fasesComHipoteses=['map','decision'];
    if(window.MosaicoPapelCamada && fasesComHipoteses.indexOf(state.phase)>=0){
      var e=window.MosaicoPapelCamada.carregar('casa-da-costa');
      if(e.camada!=='livre') h+=window.MosaicoPapelCamada.htmlAndaime('casa-da-costa',e,{partidaId:state.key,playerId:fichaSolo(),state:{selecionados:state.answers||{}}});
    }
  }catch(err){}
  if(!etapaComIframe() && state.phase!=='result')h+=CriteriosCasa.botao();
  app.innerHTML=h+'</div>';
  window.gravarSolo?.(false);
  try{ if(window.MosaicoPapelCamada) window.MosaicoPapelCamada.ligarAndaime(app,'casa-da-costa',null,{partidaId:state.key,playerId:fichaSolo(),state:{selecionados:state.answers||{}}}); }catch(err){}
  if(state.phase==='result'&&state.resultadoVista==='apuracao')agendarApuracao();
}
function home(){let p=state.caso.partidas[state.key];return '<section class="hero pf-card"><span class="k">Uma verdade · uma nova pergunta</span><h1>A verdade é um fragmento.</h1><p class="lead">Reconstrua sozinho as evidências da Casa da Costa. O MOSAICO escolheu automaticamente o problema desta execução.</p><div class="question pf-inset"><b>'+esc(p.natureza)+' · pergunta-mãe</b><p>'+esc(p.pergunta)+'</p></div><button class="btn pf-btn-gold" onclick="start()">Começar reconstrução</button><p class="muted small" style="margin-top:16px">Ao concluir, a próxima execução avançará automaticamente para outra pergunta da mesma realidade.</p></section>';}
function parAtividades(){
 return ['salaEscura'];
}
const ATIVIDADE={
 janela:{titulo:'A Janela do Norte',arquivo:'../a-mesa/MOSAICO-26-a-janela-do-norte.html?embed=1'},
 vidro:{titulo:'O Vidro Embaçado',arquivo:'../a-mesa/MOSAICO-26-vidro-embacado.html?embed=1'},
 salaEscura:{titulo:'A Sala às Escuras',arquivo:'../a-mesa/MOSAICO-26-a-sala-as-escuras.html?embed=1&v=20261004-janelas'}
};
function briefing(){let p=state.caso.partidas[state.key];return '<span class="k">ENCENAÇÃO · PREPARAÇÃO</span><h2>A casa distribui os papéis.</h2><p class="lead">Você fará todas as tarefas da experiência. O sistema alternará a perspectiva cognitiva e assumirá somente as ações que dependeriam de outras pessoas.</p><div class="role-grid"><div class="relation pf-inset"><b>Você investiga</b><p class="muted">Observa, executa as atividades, organiza fatos e decide.</p></div><div class="relation pf-inset"><b>O sistema contrapõe</b><p class="muted">Distribui arquivos, oferece alternativas no Mercado e testa sua interpretação.</p></div></div><div class="question pf-inset"><b>'+esc(p.natureza)+'</b><p>'+esc(p.pergunta)+'</p></div><div class="relation pf-inset solo-legenda"><b>Tempo, dicas e sinais</b><p class="muted">⏳ Cada etapa tem tempo total; quanto antes terminar, mais pontos. Esgotado, a etapa não pontua e o jogo segue.</p><p class="muted">💡 Duas dicas chegam no caminho: a primeira sutil, a segunda ajuda mais — nenhuma entrega a resposta.</p><p class="muted">🤝 Nas tarefas em dupla, um parceiro automático faz a parte do outro papel e fala com você.</p><p class="muted">📖 Como jogar: dentro de cada tarefa, o botão abre as instruções e o significado dos ícones das janelas. ⌄ traz de volta as janelas recolhidas; ✕ sai da realidade aumentada.</p></div><button class="btn" onclick="abrirPercurso3D()">Entrar na casa</button>';}
function abrirPercurso3D(){try{sessionStorage.removeItem('ac:solo-integral:v1')}catch(_){ }state._partidaNova=true;state.percursoPronto=false;state.percursoResultado=null;state.percursoEtapa='janela';state.phase='percurso3d';render();}
/* As etapas 3D e sensoriais são páginas de tela inteira (topbar, painéis e
   botões em position:fixed). Dentro de uma caixa de ~343×585 no meio da página
   elas se sobrepunham no iPhone. Agora ocupam o aparelho inteiro, como na Mesa,
   com uma barra mínima dizendo em que etapa do Solo o jogador está.

   A barra CARREGA a saída, em vez de escondê-la. É o mesmo desenho da Mesa:
   lá a `barra-jogo` fica POR CIMA da tarefa justamente para o jogador nunca
   ficar preso dentro do módulo. Uma janela que cobre a tela inteira e não
   fecha só sai recarregando a página — e recarregar perde a partida. */
function imersivo(rotulo,iframe){
  var cheia=state.telaCheia!==false;
  return '<div class="solo-imersivo'+(cheia?'':' encolhido')+'" role="region" aria-label="'+esc(rotulo)+'">'+
    '<div class="solo-imersivo-barra"><span>MOSAICO · Solo</span><b>'+esc(rotulo)+'</b>'+
    '<button type="button" class="solo-imersivo-sair" onclick="alternarTelaCheia(this)" '+
      'aria-pressed="'+(cheia?'true':'false')+'">'+(cheia?'⤡ Sair da tela cheia':'⤢ Tela cheia')+'</button>'+
    '</div><div class="solo-imersivo-quadro">'+iframe+'</div></div>';
}
/* Alterna SEM passar por render(): recriar o HTML recarregaria o iframe e o
   jogador perderia o que ja fez dentro da etapa. */
function alternarTelaCheia(btn){
  var caixa=btn.closest('.solo-imersivo');if(!caixa)return;
  var cheia=caixa.classList.toggle('encolhido')===false;
  state.telaCheia=cheia;
  btn.textContent=cheia?'⤡ Sair da tela cheia':'⤢ Tela cheia';
  btn.setAttribute('aria-pressed',cheia?'true':'false');
  /* Ao sair, mostrar a PAGINA — cabecalho, texto da etapa e o botao de
     continuar —, nao o mesmo quadro de novo no topo da tela. */
  if(!cheia)window.scrollTo({top:0});
}
function percurso3d(){const e=state.percursoEtapa,scene=e==='janela'?imersivo('1 / 4 · Chegada pela estrada','<iframe id="solo-percurso" title="A Janela do Norte" src="../a-mesa/MOSAICO-26-a-janela-do-norte.html?embed=1" allow="camera; accelerometer; gyroscope; magnetometer"></iframe>'):imersivo('3 / 4 · Sob outra luz','<iframe id="solo-percurso" title="Escrivaninha da Casa da Costa" src="../a-mesa/AC-escrivaninha.html?demo=solo&v=20261004-janelas" allow="camera; xr-spatial-tracking; accelerometer; gyroscope; magnetometer; fullscreen" allowfullscreen></iframe>'),texto=e==='janela'?'Chegue pela estrada e aponte a Janela do Norte para entrar na casa.':'Na escrivaninha, siga até o registro: a maquete abre na sequência para fechar a etapa final do percurso.',quadro=state.percursoPronto?'<div class="result pf-inset"><div class="score">'+esc((state.pontosSolo.vela||0)+(state.pontosSolo.chaves||0))+'</div><p class="lead">A vela valeu '+esc(state.pontosSolo.vela||0)+' e as três chaves, '+esc(state.pontosSolo.chaves||0)+'. A casa inteira está aberta, e no vão da escada há papéis rasgados.</p></div>':scene;return '<span class="k">PERCURSO 3D · '+(e==='janela'?'CHEGADA':'ESCRIVANINHA')+'</span><h2>Da estrada à maquete.</h2><p class="lead">'+texto+'</p>'+quadro+'<button class="btn ghost" onclick="abrirPapeis()" '+(state.percursoPronto?'':'disabled')+'>'+(state.percursoPronto?'A casa aberta · continuar':'Conclua a etapa atual')+'</button>';}
function abrirAtividades(){state.atividades=parAtividades();state.atividadeI=0;state.sensorPronto=false;state.phase='sensor';render();}
function sensor(){let id=state.atividades[state.atividadeI],a=ATIVIDADE[id];return '<span class="k">ATIVIDADE SENSORIAL 2 DE 4</span><h2>'+esc(a.titulo)+'</h2><p class="lead">Conclua esta etapa para seguir para a escrivaninha.</p>'+(state.sensorPronto?'<div class="result pf-inset"><p class="lead">Atividade concluída. A próxima etapa foi liberada.</p></div>':imersivo('2 / 4 · '+a.titulo,'<iframe id="solo-sensor" title="'+esc(a.titulo)+'" src="'+esc(a.arquivo)+'" allow="camera; xr-spatial-tracking; accelerometer; gyroscope; magnetometer"></iframe>'))+'<button class="btn ghost" onclick="confirmarSensor()" '+(state.sensorPronto?'':'disabled')+'>'+(state.sensorPronto?'Atividade concluída · continuar':'Conclua a tarefa no quadro')+'</button>';
}
function confirmarSensor(){if(!state.sensorPronto)return;if(state.atividadeI<state.atividades.length-1){state.atividadeI++;state.sensorPronto=false;render();return;}if(state.percursoEtapa==='janela'){state.percursoEtapa='escrivaninha';state.sensorPronto=false;state.phase='percurso3d';render();return;}abrirAnalise();}
window.addEventListener('message',function(ev){if(ev.origin!==location.origin||!ev.data||ev.data.mosaico!=='tarefa-ok'||state.phase!=='sensor')return;state.sensorPronto=true;state.sensorTempos[state.atividadeI]=Math.max(0,Number(ev.data.tempoMs)||0);
 /* A sala vale um ponto por objeto achado (a Mesa conta igual). */
 const obj=Number(ev.data.objetosEncontrados);state.pontosSolo.sala=Number.isFinite(obj)?Math.max(0,Math.min(9,Math.round(obj))):9;
 render();});
window.addEventListener('message',function(ev){
 if(ev.origin!==location.origin||!ev.data||state.phase!=='percurso3d')return;
 if(ev.data.mosaico==='tarefa-ok'&&state.percursoEtapa==='janela'){
  try{sessionStorage.setItem('ac:solo-integral:v1',JSON.stringify({version:1,janelaConcluida:true}));}catch(_){}
  state.pontosSolo.janela=pontosJanela(Number(ev.data.tempoMs)||0);
  abrirAtividades();return;
 }
 if((ev.data.mosaico==='ac-solo-maquete-completa'||ev.data.mosaico==='ac-solo-completo')&&state.percursoEtapa==='escrivaninha'){if(state.percursoPronto)return;state.percursoPronto=true;state.percursoResultado={score:Number(ev.data.score)||0,evidence:Array.isArray(ev.data.evidence)?ev.data.evidence:[]};
  state.pontosSolo.chaves=Math.max(0,Math.min(24,Math.round(Number(ev.data.score)||0)));
  if(ev.data.vela!=null)state.pontosSolo.vela=Math.max(0,Math.min(30,Math.round(Number(ev.data.vela)||0)));
  render();}
});
function start(){
  if(state.apuracaoTimer){clearTimeout(state.apuracaoTimer);state.apuracaoTimer=null;}
  state.ordemSemente=Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,9);
  state.hipoteseInicial=null;state.leituraFinal=null;state.fontesDecisao=[];state._papelOk=false;state.rascunho={};state.correct=0;
  try{sessionStorage.removeItem('ac:solo-integral:v1');}catch(_){}
  marcarUsada();cadernoSolo();state.answers={};state.papeisPronto=false;state.pontosSolo={};state.relogios={};
  state._partidaNova=true;state.percursoPronto=false;state.percursoResultado=null;state.percursoEtapa='janela';state.atividades=[];state.atividadeI=0;state.sensorPronto=false;state.sensorTempos=[];state.mosaico=[];state.mosaicoPick=null;state.mercadoEtapa=0;state.mercadoEscolhas=[];state.pontuacao=null;state.resultadoVista='apuracao';state.apuracaoEtapa=0;
  abrirMarco('encenacao');
}
/* Na retomada de uma sessão antiga, oferecer o papel se ainda não houver escolha. */
function abrirAnalise(){
  function go(){prepararMosaico();state.phase='mosaico';render();}
  if(window.MosaicoPapelCamada && !state._papelOk){
    window.MosaicoPapelCamada.mostrarSeletor({caso:'casa-da-costa'}).then(function(){state._papelOk=true;go();});
    return;
  }
  go();
}
/* As etapas que só existem em grupo — a Encenação, a Votação de performance
   e o Voto de cooperação — não somem do Solo sem aviso: cada uma vira uma
   tela-marco NA MESMA POSIÇÃO da sequência da Mesa (Mario, 18/09/2026). O
   Solo é bancada da Mesa: quem testa por ele precisa saber onde a Mesa faz
   algo que ele não está exercitando. */
const MARCOS={
  encenacao:{nome:'A Encenação',texto:'cada jogador, na sua vez, lê no celular uma instrução secreta e a encena para o grupo; os outros assistem de tela virada.',depois:()=>abrirMarco('votacao')},
  votacao:{nome:'A Votação de performance',texto:'cada um vota em quem encenou melhor, menos em si mesmo.',depois:()=>abrirPercurso3D()},
  cooperacao:{nome:'O Voto de cooperação',texto:'cada um escolhe, em segredo, quem mais ajudou o seu grupo a pôr a noite em ordem.',depois:()=>{state.phase='mercado';render();}}
};
function abrirMarco(id){state.marco=id;state.phase='marco';render();window.scrollTo({top:0});}
function marco(){
  const m=MARCOS[state.marco]||MARCOS.encenacao;
  return '<section class="hero pf-card marco-mesa"><span class="k">A MESA · EM GRUPO</span><h2>'+esc(m.nome)+'</h2>'+
    '<p class="lead">Neste momento seria '+esc(m.nome.replace(/^A /,'a ').replace(/^O /,'o '))+' na versão A Mesa, em grupo: '+esc(m.texto)+'</p>'+
    '<p class="muted">No Solo esta etapa não acontece — ela precisa de outras pessoas.</p>'+
    (state.marco==='encenacao'?'<div class="question pf-inset"><b>'+esc(state.caso.partidas[state.key].pergunta)+'</b></div>':'')+
    '<button class="btn" onclick="seguirMarco()">'+(state.marco==='encenacao'&&window.MosaicoPapelCamada?'Escolher meu papel':'Continuar')+'</button></section>';
}
async function seguirMarco(){
  if(state.marco==='encenacao' && !state._papelOk && window.MosaicoPapelCamada){
    await window.MosaicoPapelCamada.mostrarSeletor({caso:'casa-da-costa'});
    state._papelOk=true;
  }
  (MARCOS[state.marco]||MARCOS.encenacao).depois();}
/* 4 / 4 · Os papéis da passagem: a mesma página da Mesa (AC-papeis.html),
   que é individual nos dois modos. */
function abrirPapeis(){if(!state.percursoPronto)return;state.papeisPronto=false;state.phase='papeis';render();window.scrollTo({top:0});}
function papeisTela(){
  return '<span class="k">PERCURSO 3D · O VÃO DA ESCADA</span><h2>Os papéis rasgados.</h2><p class="lead">No vão da escada, três papéis rasgados.</p>'+
    (state.papeisPronto?'<div class="result pf-inset"><p class="lead">A planta, o bilhete e o relógio foram montados. A pista foi para o dossiê.</p></div>':
      imersivo('4 / 4 · Os papéis rasgados','<iframe id="solo-papeis" title="Os papéis rasgados" src="../a-mesa/AC-papeis.html?demo=solo&v=20261011-t4"></iframe>'))+
    '<button class="btn ghost" onclick="abrirAnalise()" '+(state.papeisPronto?'':'disabled')+'>'+(state.papeisPronto?'Papéis guardados · continuar':'Monte os três papéis')+'</button>';
}
window.addEventListener('message',function(ev){
  if(ev.origin!==location.origin||!ev.data||ev.data.mosaico!=='ac-papeis-completo'||state.phase!=='papeis')return;
  state.papeisPronto=true;state.pontosSolo.papeis=Math.max(0,Math.min(15,Math.round(Number(ev.data.pontos)||0)));render();
});
function itensMosaico(){
 const ids=(state.caso.mosaico&&state.caso.mosaico.ordemCorreta)||[];
 return ids.map(id=>({id:id,rot:(state.caso.mosaico.rotulos||{})[id]||id,dica:(state.caso.mosaico.dicas||{})[id]||''}));
}
function prepararMosaico(){state.mosaico=shuffle(itensMosaico());if(state.mosaico.every((x,i)=>x.id===itensMosaico()[i].id))state.mosaico.reverse();state.mosaicoPick=null;state.relogios.mosaico={inicio:Date.now(),fim:null,esgotado:false};}
/* A noite em ordem (Mario, 18/09/2026: "a tarefa de colocar os fatos em ordem
   está difícil"): agora ela tem tempo total e duas dicas. A primeira conta
   quantos acontecimentos já estão no lugar; a segunda marca e prende os que
   estão certos — o resto ainda é com quem joga. Terminar a tempo vale até
   20 pontos (perde 1 a cada 12 s depois do primeiro minuto); esgotado o
   tempo, a ordem certa aparece e a tarefa não pontua. */
function segundosDe(r){return r?Math.max(0,((r.fim||Date.now())-r.inicio)/1000):0;}
function nivelMosaico(){const r=state.relogios.mosaico;return r&&!r.fim?RITMO.nivelDaDica(segundosDe(r),RITMO.mosaico.dicas):(r&&r.nivel)||0;}
function mosaicoCerto(){const certo=itensMosaico();return state.mosaico.length&&state.mosaico.every((x,i)=>x.id===certo[i].id);}
function mosaico(){
 let certo=itensMosaico(),r=state.relogios.mosaico||{},ok=mosaicoCerto(),nivel=nivelMosaico(),noLugar=state.mosaico.filter((x,i)=>x.id===certo[i].id).length;
 let linhas=state.mosaico.map((x,i)=>{const preso=nivel>=2&&x.id===certo[i].id&&!r.esgotado;return '<button class="mosaico-item '+(state.mosaicoPick===i?'sel ':'')+(preso?'preso':'')+'" onclick="tocarMosaico('+i+')" '+(preso||r.esgotado||ok?'aria-disabled="true"':'')+'><span>'+(preso?'✓':(i+1))+'</span><b>'+esc(x.rot)+'</b><small>'+esc(x.dica)+'</small></button>';}).join('');
 let dica='';
 if(!ok&&!r.esgotado&&nivel>=1)dica='<div class="solo-dica pf-inset">💡 '+(nivel===1?'Dica: '+noLugar+' de '+certo.length+' acontecimentos já estão no lugar certo. O apagão é o que divide a noite.':'Dica 2: os que estão no lugar ganharam ✓ e ficaram presos. Falta ordenar só os outros.')+'</div>';
 let fim=r.esgotado?'<div class="factbox pf-inset"><b>O tempo acabou</b><span>A ordem certa apareceu. A noite em ordem não pontua nesta partida.</span></div><button class="btn" onclick="abrirMarco(\'cooperacao\')">Continuar</button>'
   :ok?'<div class="factbox pf-inset"><b>Linha factual validada</b><span>A sequência está coerente ('+(state.pontosSolo.mosaico||0)+' pontos). Agora você pode acessar o Mercado de pistas.</span></div><button class="btn" onclick="abrirMarco(\'cooperacao\')">Continuar</button>'
   :'<p class="muted">A etapa avança quando todos os acontecimentos estiverem na ordem factual.</p>';
 return '<span class="k">MOSAICO · RECONSTRUÇÃO INDIVIDUAL</span><h2>Coloque a noite em ordem.</h2><p class="lead">Organize os acontecimentos revelados. Toque em dois para trocar suas posições.</p>'+relogioSolo('mosaico')+dica+'<div class="mosaico-lista">'+linhas+'</div>'+fim;
}
function tocarMosaico(i){
 const r=state.relogios.mosaico||{},certo=itensMosaico();
 if(r.esgotado||mosaicoCerto())return;
 const preso=k=>nivelMosaico()>=2&&state.mosaico[k].id===certo[k].id;
 if(preso(i))return;
 if(state.mosaicoPick===null){state.mosaicoPick=i;render();return;}if(state.mosaicoPick===i){state.mosaicoPick=null;render();return;}let a=state.mosaicoPick;[state.mosaico[a],state.mosaico[i]]=[state.mosaico[i],state.mosaico[a]];state.mosaicoPick=null;
 if(mosaicoCerto()){r.fim=Date.now();r.nivel=nivelMosaico();state.pontosSolo.mosaico=RITMO.pontos('mosaico',segundosDe(r));}
 render();
 /* A validação nasce ABAIXO da lista: a 390×844 o botão do Mercado ficava em y=937 (volta 2, 17/09/2026). */
 if(mosaicoCerto()){const v=document.querySelector('#app .mosaico-lista ~ .factbox');if(v)v.scrollIntoView({behavior:'smooth',block:'center'});}}
/* O relógio de uma etapa sem iframe (mosaico, mercado, decisão). */
function relogioSolo(qual){
 const r=state.relogios[qual];if(!r)return '';
 const total=RITMO[qual==='decision'?'decisao':qual].total;
 const txt=r.esgotado?'Tempo esgotado':r.fim?'Concluído em '+RITMO.relogio(segundosDe(r)):RITMO.relogio(total-segundosDe(r))+' restantes';
 return '<p class="solo-relogio" data-relogio="'+qual+'">⏳ <b>'+txt+'</b></p>';
}
/* Cada decisão tem uma observação, um confronto, uma cópia da primeira
   fonte e uma pista vizinha. Só duas origens úteis sustentam a resposta. */
const DILEMAS={
 sete:['Uma xícara por pessoa?','F01','F21','F03',
   'As canecas da equipe e as xícaras dos convidados permitem contar todos os presentes.',
   'Há seis convocados. Quem trabalhava ali deve ser contado à parte.',
   'A lista do portão já inclui quem trabalhava na casa. O excedente deve ser um convidado.'],
 cinco:['O que explica o consumo?','F13','F33','F19',
   'O consumo acompanha a frequência das visitas. A diferença entre os dias vem da leitura do medidor.',
   'Duas visitas por semana deixam dias sem explicação. O consumo não identifica a pessoa.',
   'Os intervalos de uso indicam que o visitante dormia na casa entre dois turnos seguidos.'],
 apagao:['O corte foi provocado na casa?','F16','F15','F26',
   'O relógio parado situa a primeira falha no circuito da casa.',
   'A rede externa falhou enquanto a chave geral continuou ligada.',
   'A chave geral foi religada manualmente antes da vistoria.'],
 nome:['A voz das 21h31 veio de uma chamada ao vivo?','F08','F27','F09',
   'A fala coincidiu com o retorno da luz. A pessoa estava junto ao aparelho naquele minuto.',
   'O aparelho reproduziu um registro anterior. A voz não localiza a pessoa naquele instante.',
   'A central completou uma chamada que estava em espera durante o corte de energia.'],
 corpo:['O que parou o relógio?','F15','F26','F20',
   'A queda de energia travou o mecanismo. A proximidade dos horários confirma a causa elétrica.',
   'A queda de energia não explica a parada de um relógio de corda. O tranco não identifica quem o provocou.',
   'O relógio parou durante a queda geral. Quem ficou perto do móvel também deve ter cortado a luz.'],
 perceber:['O documento e o consumo situam alguém durante o apagão?','F13','F09','F01',
   'O padrão de consumo coincide com o período do documento e situa a pessoa no cômodo durante o apagão.',
   'Os registros documentam um vínculo e o uso da casa. A posição de alguém no apagão ainda precisa ser verificada.',
   'A ausência de nome na lista de entradas exclui a permanência no interior da casa naquela noite.']
};
function fonteSolo(cod){return CriteriosCasa.origem(cod,state.caso);}
function ofertasSolo(){
 const [,a,b,d]=DILEMAS[state.key];
 return ordemSolo('fontes',[a,b,d,'copia']);
}
function leituraSolo(){
 const dados=DILEMAS[state.key];
 return '<div class="opts pf-inset">'+ordemSolo('parecer',[4,5,6]).map(i=>
   '<button class="opt" onclick="lerMercado('+i+')">'+esc(dados[i])+'</button>').join('')+'</div>';
}
function lerMercado(i){
 if(state.phase!=='mercado'||![4,5,6].includes(i)||state.relogios.mercado?.fim)return;
 if(state.hipoteseInicial==null){state.hipoteseInicial=i;render();return;}
 if(!state.mercadoEscolhas.length)return;
 state.leituraFinal=i;
 state.relogios.mercado.fim=Date.now();render();
}
function pontosMercado(){
 const [,a,b]=DILEMAS[state.key], ids=state.mercadoEscolhas.map(k=>k==='copia'?a:k);
 const usados=Number(ids.includes(a))+Number(ids.includes(b));
 if(state.relogios.mercado?.esgotado)return 0;
 return usados*5+(state.leituraFinal===5&&usados===2?10:0);
}
function acaoMercado(cod){
 const r=state.relogios.mercado;
 if(state.phase!=='mercado'||!r||r.fim||r.esgotado||state.mercadoEscolhas.length>=3||!ofertasSolo().includes(cod)||state.mercadoEscolhas.includes(cod))return;
 state.mercadoEscolhas.push(cod);state.mercadoEtapa=state.mercadoEscolhas.length;render();
}
function notasMercado(){
 return state.mercadoEscolhas.map(k=>{
  let a=k==='copia'?DILEMAS[state.key][1]:k,e=evid(a);
  return '<div class="factbox pf-inset"><b>'+esc(fonteSolo(a))+' · '+esc(e.hora)+(k==='copia'?' · segunda via':'')+'</b><p>'+esc(e.fact)+'</p></div>';
 }).join('');
}
function resumoMercado(){
 const d=DILEMAS[state.key];
 return '<div class="relation pf-inset"><b>'+esc(d[0])+'</b><p>Primeira leitura · '+esc(d[state.hipoteseInicial]||'Sem aposta')+'</p><p>Conclusão · '+esc(d[state.leituraFinal]||'Sem resposta')+'</p><p>Confronte '+esc(fonteSolo(d[1]))+' e '+esc(fonteSolo(d[2]))+'. '+esc(d[5])+'</p><b>Mercado · '+pontosMercado()+'/20</b></div>';
}
function mercado(){
 const [duvida,a]=DILEMAS[state.key];
 const r=state.relogios.mercado||(state.relogios.mercado={inicio:Date.now(),fim:null,esgotado:false});
 let h='<span class="k">MERCADO DE PISTAS · '+(3-state.mercadoEscolhas.length)+' consultas restantes</span><h2>'+esc(duvida)+'</h2>'+relogioSolo('mercado');
 if(r.fim)return h+'<p class="lead">'+(r.esgotado?'O prazo terminou.':'Leitura registrada.')+' Confira os registros da casa antes de responder. Sua primeira hipótese será comparada à conclusão no diário.</p>'+notasMercado()+'<button class="btn" onclick="abrirMapa()">Abrir a planta da casa</button>';
 if(state.hipoteseInicial==null)return h+'<p class="lead">Qual é a sua primeira hipótese? Você poderá revê-la sem perder pontos.</p>'+leituraSolo();
 h+='<p class="muted">Abra até três documentos. Duas fontes úteis e independentes sustentam uma conclusão. A segunda via repete a origem.</p>';
 if(state.mercadoEscolhas.length<3) h+='<div class="mercado-grid">'+ofertasSolo().filter(k=>!state.mercadoEscolhas.includes(k)).map(k=>{
  const id=k==='copia'?a:k;
  return '<button class="mkt-card" onclick="acaoMercado(\''+k+'\')"><b>'+esc(fonteSolo(id))+'</b><span>'+esc(evid(id).hora)+(k==='copia'?' · cópia':'')+'</span></button>';
 }).join('')+'</div>';
 h+=notasMercado();
 if(state.mercadoEscolhas.length) h+='<h3>Registrar a conclusão e fechar o Mercado</h3>'+leituraSolo();
 return h;
}
function abrirMapa(){state.phase='map';render();window.scrollTo({top:0});}
function fontesSolo(){
 const disponiveis=CriteriosCasa.registros(state.key,state.caso);
 return [...new Set(state.fontesDecisao||[])].filter(id=>disponiveis.includes(id));
}
function minimoSolo(){return CriteriosCasa.minimoFontes(state.key,state.caso);}
function provaSolo(){return CriteriosCasa.confronto(state.key,state.caso,fontesSolo());}
function provaSelecionada(){
 const citadas=fontesSolo();
 return '<p class="muted" role="status" id="provas-selecionadas">'+(citadas.length?'Fontes citadas · '+esc(citadas.map(fonteSolo).join(' + ')):'Você ainda não citou fontes.')+'</p>';
}
function citarSolo(el){
 const id=el.dataset.citar,citadas=fontesSolo().filter(x=>x!==id);
 if(el.checked)citadas.push(id);
 state.fontesDecisao=citadas.slice(-minimoSolo());
 for(const caixa of app.querySelectorAll('[data-citar]'))caixa.checked=state.fontesDecisao.includes(caixa.dataset.citar);
 document.getElementById('provas-selecionadas').outerHTML=provaSelecionada();
 window.gravarSolo?.(false);
}
function arquivoSolo(){
 const citadas=fontesSolo();
 const fichas=ordemSolo('arquivo',CriteriosCasa.registros(state.key,state.caso)).map(id=>{
  const f=evid(id);
  return '<details class="relation pf-inset"><summary style="cursor:pointer;padding:10px 0"><b>'+esc(fonteSolo(id))+'</b> · '+esc(f.hora)+'</summary>'+
   '<p>'+esc(f.fact)+'</p><label style="display:flex;gap:10px;align-items:center;min-height:44px"><input type="checkbox" data-citar="'+id+'" onchange="citarSolo(this)" style="width:22px;height:22px" '+(citadas.includes(id)?'checked':'')+'>Citar na decisão</label></details>';
 }).join('');
 return '<h3>Arquivo de fechamento</h3><p>'+esc(CriteriosCasa.objetivo(state.key,state.caso))+'</p><p class="muted">'+ (minimoSolo()===3?'A quarta seleção substitui a primeira.':'Abra as fichas e cite duas fontes. A terceira seleção substitui a primeira.')+' O arquivo só vale para a decisão final.</p>'+fichas+provaSelecionada();
}
function map(){
 const p=state.caso.partidas[state.key];
 return (state.relogios.decision?relogioSolo('decision'):'')+
  '<span class="k">MAPA DA CASA</span><h2>Onde os fatos se encontram?</h2>'+
  '<div class="map pf-inset"><img src="../a-mesa/img/casa-da-costa-planta-1867.svg" alt="Planta esquemática da Casa da Costa, construção de 1867"><div class="mapnote"><b>'+esc(p.titulo)+'</b><br>'+esc(p.pergunta)+'</div></div>'+
  (state.mercadoEscolhas.length?'<details class="relation pf-inset"><summary>Retomar as notas do Mercado</summary>'+notasMercado()+'</details>':'')+
  arquivoSolo()+'<button class="btn" onclick="irParaDecisao()">Responder à pergunta</button>';
}
function irParaDecisao(){state.phase='decision';render();window.scrollTo({top:0});}
/* 11/10/2026: as opções da decisão saíam com a certa quase sempre primeiro; agora a ordem é embaralhada por partida */
function ordemSolo(id,ops){state.ordemSemente=state.ordemSemente||String(Date.now());let t=state.ordemSemente+'|'+state.key+'|'+id,h=2166136261;for(let i=0;i<t.length;i++)h=Math.imul(h^t.charCodeAt(i),16777619)>>>0;let a=(ops||[]).slice();for(let k=a.length-1;k>0;k--){h=Math.imul(h^(h>>>15),2246822519)>>>0;h=(h+0x6D2B79F5)>>>0;let j=h%(k+1),x=a[k];a[k]=a[j];a[j]=x}return a}
window.ordemOpcoesCasa=ordemSolo;
function decision(){if(!state.relogios.decision)state.relogios.decision={inicio:Date.now(),fim:null,esgotado:false};let p=state.caso.partidas[state.key];state.rascunho=state.rascunho||{};let fields=p.campos.map(f=>'<div class="field pf-inset"><label for="f-'+esc(f.id)+'">'+esc(f.rotulo)+'</label><select id="f-'+esc(f.id)+'" onchange="state.rascunho[\''+esc(f.id)+'\']=this.value"><option value="">Escolha…</option>'+ordemSolo(f.id,f.opcoes).map(o=>'<option'+(state.rascunho[f.id]===o?' selected':'')+'>'+esc(o)+'</option>').join('')+'</select></div>').join('');return '<span class="k">INFERÊNCIA → DECISÃO</span><h2>'+esc(p.pergunta)+'</h2><p class="lead">As respostas valem até 14 pontos. '+(minimoSolo()===3?'Acertar a contagem e o cômodo com três registros pertinentes':'Acertar a resposta principal com duas fontes que a sustentem')+' vale mais 6.</p>'+provaSelecionada()+relogioSolo('decision')+'<div class="fields">'+fields+'</div><button class="btn red" onclick="finish()">Fechar minha conclusão</button><button class="btn ghost" onclick="state.phase=\'map\';render()">Rever a planta</button>';}
function finish(forcado){
  const prazo=state.relogios.decision;
  if(prazo && segundosDe(prazo)>=RITMO.decisao.total){prazo.esgotado=true;forcado=true;}
  forcado=forcado===true;
  if(!forcado)try{
    if(window.MosaicoPapelCamada&&window.MosaicoHipotesesCamada){
      const e=window.MosaicoPapelCamada.carregar('casa-da-costa');
      const sc=window.MosaicoHipotesesCamada.carregarScaffold('casa-da-costa',{partidaId:state.key,playerId:fichaSolo()});
      /* Sync selects into scaffold selecionados before gate */
      const painel=document.querySelector('[data-hpc-painel]');
      if(painel&&window.MosaicoHipotesesCamada.lerEstadoDoPainel){
        const live=window.MosaicoHipotesesCamada.lerEstadoDoPainel(document);
        window.MosaicoHipotesesCamada.salvarScaffold('casa-da-costa',live,{partidaId:state.key,playerId:fichaSolo()});
      }
      const gate=window.MosaicoHipotesesCamada.canConfirmGuiada(
        window.MosaicoHipotesesCamada.carregarScaffold('casa-da-costa',{partidaId:state.key,playerId:fichaSolo()}),
        {papel:e.papel,camada:e.camada}
      );
      if(!gate.ok){alert(gate.reason);return;}
    }
  }catch(err){}
  let p=state.caso.partidas[state.key],all=true,correct=0;state.answers={};p.campos.forEach(f=>{let el=document.getElementById('f-'+f.id),v=el?el.value:(state.rascunho?.[f.id]||'');if(!v)all=false;state.answers[f.id]=v;if(CriteriosCasa.corresponde(v,f.resposta))correct++});if(!all&&!forcado){alert('Preencha todos os campos antes de fechar a conclusão.');return;}state.correct=forcado?0:correct;if(state.relogios.decision)state.relogios.decision.fim=Date.now();prepararPontuacao();state.resultadoVista='apuracao';state.apuracaoEtapa=0;state.phase='result';CriteriosCasa.fecho();render();
}
/* O placar do Solo, na ordem da partida. Cada tarefa pontua se terminar no
   tempo; esgotado o tempo, aquela tarefa vale zero (Mario, 18/09/2026). */
const CATEGORIAS_SOLO=[['janela','A Janela do Norte'],['sala','A Sala às Escuras'],['vela','A escrivaninha e a vela'],['chaves','As três chaves'],['papeis','Os papéis rasgados'],['mosaico','A noite em ordem'],['economia','Mercado de pistas'],['qualidade','Decisão contra o caso']];
function pontosJanela(ms){const s=ms/1000;return !(s>0)||s>=50?0:s<=25?5:s<=35?4:s<=45?3:2;}
function prepararPontuacao(){
 let p=state.caso.partidas[state.key],P=state.pontosSolo||{};
 const economia=pontosMercado();
 const sustenta=provaSolo()&&CriteriosCasa.respostaSustentavel(state.key,state.caso,state.answers);
 const dec=state.relogios.decision,qualidade=dec&&dec.esgotado?0:Math.round(14*(state.correct||0)/Math.max(1,p.campos.length))+(sustenta?6:0);
 state.pontuacao={janela:P.janela||0,sala:P.sala||0,vela:P.vela||0,chaves:P.chaves||0,papeis:P.papeis||0,mosaico:P.mosaico||0,economia:economia,qualidade:qualidade};
}
function totalSolo(){return CATEGORIAS_SOLO.reduce((s,c)=>s+Number((state.pontuacao||{})[c[0]]||0),0);}
function agendarApuracao(){if(state.apuracaoTimer)return;state.apuracaoTimer=setTimeout(function(){state.apuracaoTimer=null;if(state.phase!=='result'||state.resultadoVista!=='apuracao')return;if(state.apuracaoEtapa<CATEGORIAS_SOLO.length){state.apuracaoEtapa++;render();}else{state.resultadoVista='podio';render();}},1500);}
function apuracao(){let vis=state.apuracaoEtapa;let cols=CATEGORIAS_SOLO.map((c,i)=>'<div class="apuracao-cat '+(i<vis?'visivel':'')+'"><span>'+esc(c[1])+'</span><b>'+(i<vis?esc(state.pontuacao[c[0]])+' pts':'—')+'</b></div>').join('');return '<span class="k">APURAÇÃO FINAL</span><h2>A investigação será recomposta.</h2><p class="lead">As categorias aparecem automaticamente, na mesma ordem do placar da Mesa.</p><div class="apuracao-grid">'+cols+'</div><div class="apuracao-total"><span>Total parcial</span><b>'+CATEGORIAS_SOLO.slice(0,vis).reduce((s,c)=>s+Number(state.pontuacao[c[0]]||0),0)+'</b></div>';}
/* A figura do pódio sai do elenco do caso, como na Mesa: quem joga o Solo é
   o Investigador. Antes o degrau só tinha o número (Mario, 18/09/2026). */
function avatarSolo(){const e=((state.caso&&state.caso.elenco)||[]).find(x=>x.id==='investigador');return (e&&e.av)||'🔎';}
function balancoSolo(){
 if(state.phase!=='result'||state.resultadoVista!=='podio')return;
 const p=state.caso.partidas[state.key],d=DILEMAS[state.key],eventos=[];
 const abriu=state.mercadoEscolhas||[],citadas=fontesSolo();
 if(state.hipoteseInicial!=null)eventos.push({titulo:'Primeira hipótese · Mercado',texto:d[state.hipoteseInicial]});
 if(abriu.length){
   const lista=abriu.map(id=>id==='copia'?fonteSolo(d[1])+' (segunda via)':fonteSolo(id));
   const repetiu=abriu.includes('copia')&&abriu.includes(d[1]);
   eventos.push({titulo:'Documentos consultados',texto:lista.join(' · ')+(repetiu?'. A segunda via e o original contam como uma única origem.':'')});
 }
 if(state.leituraFinal!=null)eventos.push({titulo:state.hipoteseInicial===state.leituraFinal?'Hipótese mantida':'Hipótese revista',texto:d[state.leituraFinal]});
 else if(state.relogios.mercado?.esgotado)eventos.push({titulo:'Mercado',texto:'O prazo terminou antes de você registrar sua conclusão.'});
 eventos.push({titulo:'Arquivo de fechamento',texto:citadas.length?citadas.map(fonteSolo).join(' · '):'Nenhuma fonte citada na decisão.'});
 const acertos=p.campos.filter(c=>CriteriosCasa.corresponde(state.answers[c.id],c.resposta)).length;
 const expirada=state.relogios.decision?.esgotado;
 eventos.push({titulo:expirada?'Decisão fora do prazo':'Decisão · '+acertos+' de '+p.campos.length+' acertos',
   texto:expirada?'O tempo terminou e a decisão não pontuou.':'Sua resposta principal foi “'+(state.answers[p.principal]||'Em branco')+'”.'});
 const compativel=CriteriosCasa.respostaSustentavel(state.key,state.caso,state.answers);
 eventos.push({titulo:'Alcance da prova',reflexao:true,texto:compativel&&provaSolo()?
   'A conclusão central encontra apoio nos registros que você confrontou.':
   (compativel?'A conclusão central está correta, mas as fontes que você citou não bastam para comprová-la. ':'')+CriteriosCasa.objetivo(state.key,state.caso)});
 window.MosaicoCaso?.abrirBalanco?.(eventos);
}
function podio(){let p=state.caso.partidas[state.key],rows=p.campos.map(f=>'<div class="relation pf-inset"><span class="k">'+esc(f.rotulo)+'</span><p style="margin:.35rem 0"><b>Sua resposta:</b> '+esc(state.answers[f.id])+'</p><p class="muted" style="margin:0"><b>Canônica:</b> '+esc(f.resposta)+'</p></div>').join('');
  let processo='';
  try{
    if(window.MosaicoHipotesesCamada){
      const sc=window.MosaicoHipotesesCamada.carregarScaffold('casa-da-costa',{partidaId:state.key,playerId:fichaSolo()});
      processo=window.MosaicoHipotesesCamada.htmlRelatorioProcesso(sc,{caso:'casa-da-costa'})||'';
    }
  }catch(err){}
  const balanco=window.MosaicoCaso?.abrirBalanco?'<button type="button" class="btn" onclick="balancoSolo()">Minha investigação</button>':'';
  return '<span class="k">DIÁRIO DA INVESTIGAÇÃO</span><h2>'+esc(p.titulo)+'</h2>'+balanco+'<div class="result pf-inset"><div class="score">'+totalSolo()+'</div><p class="muted">Pontuação total</p><p class="lead">'+esc(p.revelacao)+'</p></div>'+CriteriosCasa.fecho()+resumoMercado()+
    '<div class="relation pf-inset"><b>'+(provaSolo()?'Fontes pertinentes à pergunta':'Faltam registros que sustentem a conclusão')+'</b>'+provaSelecionada()+'<p>'+esc(CriteriosCasa.objetivo(state.key,state.caso))+'</p></div>'+processo+rows+'<div class="factbox pf-inset"><b>O que aconteceu</b><span>'+esc(state.caso.realidadeCanonica.sintese)+'</span></div><button class="btn" onclick="nextRun(false)">Reabrir este caso com outra pergunta</button><button class="btn ghost" onclick="nextRun(true)">Investigar outro caso</button>';
}
function result(){if(!state.pontuacao)prepararPontuacao();return state.resultadoVista==='podio'?podio():apuracao();}
async function nextRun(outro){
 if(aguardandoSolo)return;
 aguardandoSolo=true;
 try {
  if(outro)assumirCaso(await window.CasaVariacoesSolo.preparar(casoBase,null));
  state.key=proxima();aguardandoSolo=false;start();
 }catch(e){aguardandoSolo=false;alert('Não foi possível abrir o outro caso. A investigação anterior foi mantida.');}
}
/* O relógio das etapas. Nas etapas com iframe ele NÃO redesenha a página
   (recriar o HTML recarregaria a atividade): só mostra a saída de socorro se
   a etapa passar muito do tempo dela sem responder. */
const SOCORRO={janela:150,sensor:150,escrivaninha:RITMO.escrivaninha.total+RITMO.maquete.total+240,papeis:RITMO.papeis.total+90};
function etapaComIframe(){return state.phase==='percurso3d'?(state.percursoEtapa==='janela'?'janela':'escrivaninha'):state.phase==='sensor'?'sensor':state.phase==='papeis'?'papeis':null;}
let etapaVista=null;
setInterval(function(){
 if(!state.caso)return;
 const et=etapaComIframe();
 if(et){
  const marca=et+'|'+state.phase+'|'+state.percursoEtapa;
  if(marca!==etapaVista){etapaVista=marca;state.etapaDesde=Date.now();}
  const pronto=(et==='janela'&&false)||(et==='sensor'&&state.sensorPronto)||(et==='escrivaninha'&&state.percursoPronto)||(et==='papeis'&&state.papeisPronto);
  const bar=document.querySelector('.solo-imersivo-barra');
  if(bar&&!pronto&&(Date.now()-state.etapaDesde)/1000>SOCORRO[et]&&!bar.querySelector('.solo-socorro')){
   const b=document.createElement('button');b.type='button';b.className='solo-socorro';b.textContent='A etapa travou? Seguir sem os pontos dela';b.onclick=function(){socorro(et);};bar.appendChild(b);
  }
  return;
 }
 etapaVista=null;
 ['mosaico','mercado','decision'].forEach(function(q){
  const r=state.relogios[q];if(!r||r.fim||r.esgotado||(state.phase!==q && !(q==='decision' && state.phase==='map')))return;
  const total=RITMO[q==='decision'?'decisao':q].total,decorrido=segundosDe(r);
  const el=document.querySelector('[data-relogio="'+q+'"] b');if(el)el.textContent=RITMO.relogio(total-decorrido)+' restantes';
  if(decorrido>=total){r.esgotado=true;r.fim=Date.now();
   if(q==='mosaico'){state.mosaico=itensMosaico();state.mosaicoPick=null;state.pontosSolo.mosaico=0;render();}
   else if(q==='mercado'){render();}
   else if(q==='decision'){finish(true);}
   return;}
  if(q==='mosaico'){const n=RITMO.nivelDaDica(decorrido,RITMO.mosaico.dicas);if(n!==r.nivelVisto){r.nivelVisto=n;if(n)render();}}
 });
},1000);
/* Saída de socorro: a etapa que não respondeu segue sem pontos. */
function socorro(et){
 if(et==='janela'){try{sessionStorage.setItem('ac:solo-integral:v1',JSON.stringify({version:1,janelaConcluida:true}));}catch(_){}state.pontosSolo.janela=0;abrirAtividades();return;}
 if(et==='sensor'){state.sensorPronto=true;state.pontosSolo.sala=state.pontosSolo.sala||0;render();return;}
 if(et==='escrivaninha'){state.percursoPronto=true;state.percursoResultado={score:0,evidence:[]};render();return;}
 if(et==='papeis'){state.papeisPronto=true;state.pontosSolo.papeis=0;render();}
}
load();
