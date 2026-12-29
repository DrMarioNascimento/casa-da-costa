/* Testes locais das três experiências da Casa. Usam os motores originais,
   respostas conhecidas e uma sala em memória. Não criam salas no Firebase. */
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {JSDOM} from 'jsdom';
const file=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const original=()=>JSON.parse(file('a-mesa/casos/casa-da-costa.json'));
const variantes=JSON.parse(file('a-mesa/casos/casa-da-costa-variacoes.json'));
const prox=()=>new Promise(r=>setTimeout(r,15));
function ambiente(t,mode='solo') {
  const html='<div id="app"></div><div id="modal"><h2 id="modal-title"></h2><iframe id="modframe"></iframe><button id="moddone"></button></div>';
  const dom=new JSDOM(html,{url:'https://exemplo.test/'+mode+'/index.html',runScripts:'outside-only'});
  const w=dom.window;
  t.after(()=>w.close());
  const run=f=>vm.runInContext(file(f),dom.getInternalVMContext(),{filename:f});
  const exec=x=>vm.runInContext(x,dom.getInternalVMContext());
  w.scrollTo=()=>{};
  w.fetch=async input=>{
    const {pathname}=new URL(input,w.location.href);
    assert.match(pathname,/^\/a-mesa\/casos\/casa-da-costa(-variacoes)?\.json$/);
    return {ok:true,json:async()=>JSON.parse(file(pathname.slice(1)))};
  };
  const calls=[];
  w.MosaicoCaso={iniciar:d=>calls.push(d),fecharPartida:()=>({parecer:'Conclusão local'}),abrir(){}};
  run('a-mesa/js/criterios-casa.js');
  return {w,run,exec,calls,el:q=>w.document.querySelector(q)};
}
test('Casa · 90 perguntas nas 15 variantes, sem gabarito ambíguo',async t=>{
  const {w,run}=ambiente(t);
  run('a-mesa/js/variacoes-casa.js');
  let curtas=0,total=0;
  for(const [id,v] of Object.entries(variantes.variacoes)){
    const c=await w.CasaVariacoesSolo.preparar(original(),id);
    const h=c.hipoteses.find(x=>x.canonica&&['H8','H9'].includes(x.id));
    assert.equal(c.selecao.cinco.hipotese,h.id);
    assert.ok(!c.selecao.cinco.derruba.includes(h.id));
    if(h.id==='H8')curtas++;
    assert.ok(c.relacoes.find(r=>r.id==='R10').efeito.includes(v.tempo.toLowerCase()));
    if(id==='v08')assert.match(c.relacoes.find(r=>r.id==='R8').efeito,/envelope/);
    for(const p of Object.values(c.partidas)){
      total++;
      for(const f of p.campos){
        assert.equal(f.opcoes.filter(op=>w.CriteriosCasa.corresponde(op,f.resposta)).length,1,id+' '+f.id);
        assert.equal(new Set(f.opcoes).size,f.opcoes.length);
      }
    }
  }
  assert.equal(total,90);assert.equal(curtas,8);
  assert.ok(w.CriteriosCasa.corresponde('A morte do proprietário','O falecimento do proprietário'));
});
test('Mesa · o tempo não paga mais do que uma explicação completa',t=>{
 const {w,run}=ambiente(t);
 run('a-mesa/js/mosaico-v5.js');
 const jogadores=['A','B','C'].map(id=>({id,nome:id}));
 const deducoes=jogadores.map(({id},i)=>({id,submetidoMs:1+i*15000,camposCorretos:i===0?0:6,totalSecundarios:6,respostaPrincipalCorreta:true,sustentada:i>0}));
 const placar=w.MosaicoV5.calcular({jogadores,deducoes});
 assert.equal(placar[0].id,'B');
 assert.equal(placar[1].id,'C');
 assert.ok(placar[0].componentes.tempo<=2);
 assert.equal(placar[2].componentes.tempo,0);
});
test('Solo · pergunta seguinte, outra ocorrência e retomada sem nova rotação', async t=>{
 const {w,run,exec,calls}=ambiente(t);
 run('a-mesa/js/ac-ritmo.js');
 run('a-mesa/js/variacoes-casa.js');
 run('solo/mesa-solo.js');
 run('solo/estado-solo.js');
 await prox();
 assert.equal(exec('state.phase'),'marco');
 assert.equal(exec('state.key'),'sete');
 const id=exec('state.variacaoId');
 assert.ok(id);
 await w.nextRun(false);
 assert.equal(exec('state.variacaoId'),id);
 assert.equal(exec('state.key'),'cinco');
 exec("state.phase='mercado';render()");
 w.lerMercado(4);w.acaoMercado('F13');w.acaoMercado('copia');
 assert.equal(w.pontosMercado(),5);
 w.acaoMercado('F33');w.lerMercado(5);
 assert.equal(w.pontosMercado(),20);
 w.gravarSolo(true);
 const d=ambiente(t);
 d.w.localStorage.setItem('mosaico_solo_costa_cloud',w.localStorage.getItem('mosaico_solo_costa_cloud'));
 d.run('a-mesa/js/ac-ritmo.js');d.run('a-mesa/js/variacoes-casa.js');d.run('solo/mesa-solo.js');await prox();
 assert.equal(d.exec('state.variacaoId'),id);
 assert.equal(d.exec('state.phase'),'mercado');assert.equal(d.w.pontosMercado(),20);
 assert.equal(d.calls[0].rodada,calls[1].rodada);
 await w.nextRun(true);
 assert.notEqual(exec('state.variacaoId'),id);
 assert.equal(exec('state.key'),'apagao');
});
test('Noite · ata, 15 decisões, uma revisão sem reiniciar o relógio e releitura sem editar',async t=>{
 const {w,run,el,calls}=ambiente(t,'a-noite');
 run('a-noite/noite-auto.js');await prox();
 const ler=()=>JSON.parse(w.localStorage.getItem('mosaico_noite_costa_ata_v2'));
 let soma=0,cont=0;
 for(let i=0;i<15;i++){
   assert.doesNotMatch(el('#app').textContent,/Sete dentro da casa|Cinco meses/);
   el('#comecar').click();
   const p=w.CriteriosCasa.preparar(original()).partidas[ler().partida];
   while(el('[data-mod]')){el('[data-mod]').click();await el('#moddone').onclick();}
   assert.equal(ler().aberto,2);
   for(const x of w.document.querySelectorAll('[data-ata]')){x.value=x.dataset.ata;x.oninput();}
   el('#assinar').click();assert.equal(ler().aberto,3);
   el('#decidir').click();const inicio=ler().inicioTurno;
   const primeiro=el('[data-c="'+p.campos[0].id+'"]').innerHTML;
   el('#voltar').click();el('#decidir').click();
   assert.equal(ler().inicioTurno,inicio);assert.ok(el('#voltar').disabled);
   assert.equal(el('[data-c="'+p.campos[0].id+'"]').innerHTML,primeiro);
   for(const campo of p.campos){
     const s=el('[data-c="'+campo.id+'"]');cont++;
     soma+=Number(s.options[1].value===campo.resposta);s.value=campo.resposta;s.onchange();
   }
   el('#enviar').click();assert.equal(el('.big').textContent,p.campos.length+'/'+p.campos.length);
   assert.match(el('#app').textContent,/Ata em aberto/);
   el('#rever').click();assert.ok(!el('#decidir'));el('#retornar').click();el('#outra').click();
 }
 assert.ok(soma<cont*.7);assert.equal(cont,75);assert.equal(calls.length,15);
});
test('Mesa · o Mestre cobra a aposta, preserva o recibo e autoriza uma revisão', async t=>{
 const {w,run}=ambiente(t);
 const f={id:'teste',frag:'F01',txt:'Xícaras na copa',hora:'21h'};
 const eu={id:'p',moedas:12,pistas:[f],acoesMercado:0};
 const doc={ativa:true,fase:'mercado',partidaId:'sete',balaio:[]};
 w.STATE={doc,jogadores:[eu],eu:{id:'p',codigo:'A'},mesa:{codigo:'A'},v5:{acoes:[]}};
 w.CASO=w.CriteriosCasa.preparar(original());w.souMestreDaMesa=()=>true;w.meuJogador=()=>eu;
 w.minhasPistas=()=>eu.pistas;
 // Executa o árbitro real da Mesa, com leituras isoladas e confirmação em lote.
 const fonte=file('a-mesa/MOSAICO-mesa.html');
 const metodo=fonte.match(/async arbitrarMercado\([\s\S]*?\n  \},/);
 assert.ok(metodo);
 Object.assign(w,{
  autenticar:async()=>{},db:'db',RAIZ:'salas',doc:(...partes)=>partes.join('/'),
  runTransaction:async(_,aplicar)=>{
   const docs=new Map([['db/salas/A',doc],['db/salas/A/jogadores/p',eu],['db/salas/A/acoes/pedido',w.STATE.v5.acoes[0]]]);
   const pendentes=[];
   const resultado=await aplicar({
    get:async ref=>{
     assert.equal(pendentes.length,0);
     return {exists:()=>docs.has(ref),data:()=>structuredClone(docs.get(ref))};
    },
    update:(ref,campos)=>{assert.ok(docs.has(ref));pendentes.push([docs.get(ref),campos]);}
   });
   for(const [destino,campos] of pendentes)Object.assign(destino,campos);
   return resultado;
  }
 });
 const fb=w.eval('({'+metodo[0]+'})');
 w.esperarFB=async()=>fb;
 run('a-mesa/js/mercado-casa-da-costa.js');
 const acao=async a=>{
  w.STATE.v5.acoes=[{id:'pedido',jogadorId:'p',...a}];
  await w.processarAcoesMestre();
  assert.equal(w.STATE.v5.acoes[0].processada,true);
  return w.STATE.v5.acoes[0].resultado;
 };
 assert.equal(await acao({tipo:'mercadoArriscar',campo:'contagemReal',resposta:'6'}),'ok');
 assert.equal(eu.moedas,9);
 assert.equal(await acao({tipo:'mercadoConsignar',frag:'F01'}),'ok');
 assert.equal(eu.pistas.length,0);assert.equal(eu.recibosCasa[0].frag,'F01');
 assert.equal(await acao({tipo:'mercadoRever',campo:'contagemReal',frag:'F18'}),'sem-registro');
 assert.equal(await acao({tipo:'mercadoRever',campo:'contagemReal',frag:'F01'}),'ok');
 assert.equal(eu.revisoesCasa.contagemReal.fonte,'F01');
 assert.equal(eu.travados.contagemReal,undefined);assert.equal(eu.moedas,9);
 assert.equal(await acao({tipo:'mercadoArriscar',campo:'contagemReal',resposta:'7'}),'sem-acao');
});
test('Noite · dois aparelhos na mesma sala veem lotes iguais e registram atas separadas',async t=>{
 const iniciar=async uid=>{
  const {w,run,el}=ambiente(t,'a-noite');
  const sala={
   onSnapshot:fn=>fn({exists:true,data:()=>({modsFeitos:['vidro','escuro']})}),
   collection:()=>({where:()=>({onSnapshot:(op,fn)=>fn({docs:[]})}),onSnapshot:fn=>fn({docs:[]})})
  };
  w.MosaicoSala={online:true,roomCode:'TESTE',roomData:{criadaEmMs:777,partidaId:'cinco'},role:'player',
    auth:{currentUser:{uid}},db:{collection:()=>({doc:()=>sala})}};
  run('a-noite/noite-auto.js');await prox();el('#comecar').click();
  el('[data-ata="hipotese"]').value=uid;
  el('[data-ata="hipotese"]').oninput();
  return JSON.parse(w.localStorage.getItem('mosaico_noite_costa_ata_v2|TESTE|cinco|777|0|0|'+uid));
 };
 const [a,b]=await Promise.all([iniciar('A'),iniciar('B')]);
 assert.deepEqual(a.tercos,b.tercos);
 assert.equal(a.aberto,2);assert.equal(a.ata.hipotese,'A');assert.equal(b.ata.hipotese,'B');
});
test('Casa · um confronto possível para cada pergunta e origens repetidas sem crédito',async t=>{
 const {w,run}=ambiente(t);
 run('a-mesa/js/variacoes-casa.js');
 const cc=w.CriteriosCasa;
 for(const id of [null,...Object.keys(variantes.variacoes)]){
  const c=id?await w.CasaVariacoesSolo.preparar(original(),id):cc.preparar(original());
  for(const k of Object.keys(c.partidas)){
   const fontes=cc.registros(k,c);
   const disponiveis=c.selecao[k].centrais;
   const temRota=lista=>lista.some(a=>lista.some(b=>cc.confronto(k,c,[a,b])||
     lista.some(d=>cc.confronto(k,c,[a,b,d]))));
   assert.ok(temRota(fontes),id+' '+k);
   assert.ok(temRota(disponiveis),id+' '+k);
   assert.ok(!fontes.some(a=>cc.confronto(k,c,[a,a])));
   assert.ok(!cc.confronto(k,c,['F10','F36']));
   assert.ok(!cc.confronto(k,c,['F31','F32']));
  }
  assert.equal(cc.confronto('nome',c,['F09','F27']),true);
  assert.equal(cc.confronto('nome',c,['F08','F27']),false);
  assert.equal(cc.confronto('sete',c,['F01','F02','F03']),false);
  assert.equal(cc.confronto('sete',c,['F06','F21']),!id);
  assert.equal(cc.confronto('sete',c,['F07','F21']),false);
  assert.equal(cc.confronto('apagao',c,['F07','F21']),false);
  if(id==='v08')assert.equal(cc.confronto('perceber',c,['F09','F35']),false);
 }
});
test('Mesa e Solo · 15 locais exigem vistoria, chamada e presença simultânea fora dos postos',async t=>{
 const {w,run}=ambiente(t);run('a-mesa/js/variacoes-casa.js');
 const cc=w.CriteriosCasa;
 for(const id of Object.keys(variantes.variacoes)){
  const c=await w.CasaVariacoesSolo.preparar(original(),id);
  const f=c.fragmentos;
  const arquivos=cc.registros('sete',c);
  const respostas=Object.fromEntries(c.partidas.sete.campos.map(x=>[x.id,x.resposta]));
  assert.equal(cc.minimoFontes('sete',c),3);
  assert.equal(cc.respostaSustentavel('sete',c,respostas),true);
  assert.equal(cc.respostaSustentavel('sete',c,{...respostas,contagemReal:'Ninguém a mais'}),false);
  assert.equal(cc.respostaSustentavel('sete',c,{...respostas,localizacao:''}),false);
  for(const a of arquivos)for(const b of arquivos){
   assert.equal(cc.confronto('sete',c,[a,b]),false,id+' '+a+' '+b);
   for(const d of arquivos){
    const acervo=[a,b,d];
    const pertinente=acervo.includes('F34')&&acervo.includes('F21')&&acervo.some(f=>['F06','F07'].includes(f));
    assert.equal(cc.confronto('sete',c,acervo),pertinente,id+' '+acervo.join(' '));
   }
  }
  for(const relato of ['F06','F07']){
   assert.match(f[relato].d,/chamada das 21h30/);
   assert.ok(cc.confronto('sete',c,['F34','F21',relato]),id);
  }
  assert.ok(!cc.confronto('apagao',c,['F06','F21']));
  assert.ok(cc.confronto('apagao',c,['F07','F20']));
  assert.ok(cc.confronto('corpo',c,['F20','F32']));
  assert.ok(!cc.confronto('corpo',c,['F20','F07']));
  assert.equal(cc.confronto('corpo',c,['F20','F26']),id==='v01');
  assert.match(f.F34.d,/Etiqueta R\d+/);
  assert.ok(f.F21.d.includes(f.F34.d.match(/Etiqueta R\d+/)[0]));
  assert.match(f.F06.d,/“/);assert.match(f.F07.d,/“/);
  const antes=JSON.stringify(f);cc.preparar(c);assert.equal(JSON.stringify(f),antes);
 }
 run('a-mesa/js/mosaico-v5.js');assert.equal(w.MosaicoV5.pontosQualidade(3,false,3,true),24);
});
test('Solo · vistoria e pegadas bastam para o uso, mas não para a presença simultânea',async t=>{
 const {w,run,exec,el}=ambiente(t);
 run('a-mesa/js/ac-ritmo.js');
 run('a-mesa/js/variacoes-casa.js');
 run('solo/mesa-solo.js');run('solo/estado-solo.js');await prox();
 w.abrirMapa();
 const escolher=id=>{const caixa=el('[data-citar="'+id+'"]'); caixa.checked=true;w.citarSolo(caixa)};
 escolher('F34');escolher('F10');
 assert.equal(w.provaSolo(),false);
 w.irParaDecisao();
 exec('state.correct=state.caso.partidas.sete.campos.length;state.answers=Object.fromEntries(state.caso.partidas.sete.campos.map(c=>[c.id,c.resposta]));prepararPontuacao()');
 assert.equal(exec('state.pontuacao.qualidade'),14);
 const inicio=exec('state.relogios.decision.inicio');
 w.abrirMapa();escolher('F21');assert.equal(w.provaSolo(),false);escolher('F34');escolher('F06');
 assert.equal(w.provaSolo(),true);
 const salvo=JSON.parse(w.localStorage.getItem('mosaico_solo_costa_cloud'));
 assert.deepEqual(salvo.fontesDecisao,['F21','F34','F06']);
 w.irParaDecisao();assert.equal(exec('state.relogios.decision.inicio'),inicio);
 for(const c of w.CASO.partidas.sete.campos)el('#f-'+c.id).value=c.resposta;
 w.finish();
 assert.equal(exec('state.pontuacao.qualidade'),20);
 assert.equal(exec('state.phase'),'result');
 await w.nextRun(false);
 assert.equal(w.fontesSolo().length,0);
});
test('Mesa · a consulta final chega sem compras e não duplica uma origem da mão',async t=>{
 const {w,run,el}=ambiente(t);
 w.STATE={doc:{partidaId:'sete'},eu:{id:'p',codigo:'ABCD'},v5:{deducoes:[]},jogadores:[{id:'p',pistas:[]}]};
 w.CASO=w.CriteriosCasa.preparar(original());
 w.meuJogador=()=>w.STATE.jogadores[0];w.render=()=>{};
 w.opcao=(id,t)=>'<option value="'+id+'">'+t+'</option>';
 run('a-mesa/js/casa-da-costa-v2.js');
 el('#app').innerHTML=w.telaDeducao();
 assert.ok(el('[value="arquivo-F06"]'));assert.ok(el('[value="arquivo-F21"]'));
 w.STATE.jogadores[0].pistas=[{id:'compra',adquirida:true,frag:'F06'}];
 w.STATE.jogadores[0].recibosCasa=[{id:'recibo',frag:'F06'}];
 el('#app').innerHTML=w.telaDeducao();
 assert.ok(el('[value="compra"]'));assert.ok(!el('[value="arquivo-F06"]'));assert.ok(!el('[value="recibo"]'));
});
test('Noite · escolha do trecho, inversão dos papéis, nota na margem e retorno ao resultado',async t=>{
 const {w,run,el}=ambiente(t,'a-noite');
 run('a-noite/noite-auto.js');await prox();
 const ler=()=>JSON.parse(w.localStorage.getItem('mosaico_noite_costa_ata_v2'));
 const pauta=el('#pauta');assert.equal(pauta.options.length,6);pauta.value='apagao';pauta.onchange();
 el('#comecar').click();assert.equal(ler().partida,'apagao');
 while(el('[data-mod]')){el('[data-mod]').click();await el('#moddone').onclick();}
 assert.equal(el('[data-papel]').dataset.papel,'Apresentar');
 const ponto=el('#ponto-ata');ponto.value='1';ponto.onchange();
 for(const x of w.document.querySelectorAll('[data-ata]')){x.value=x.dataset.ata;x.oninput();}
 el('#assinar').click();
 assert.equal(el('[data-papel]').dataset.papel,'Contestar');
 assert.match(el('[data-papel]').textContent,/21h52/);assert.match(ler().ata.trecho,/21h52/);
 el('#margem').value='O trecho contradiz a frase';el('#margem').onchange();
 el('#decidir').click();assert.equal(el('#margem').value,'O trecho contradiz a frase');
 el('#enviar').click();assert.match(el('#app').textContent,/Revisão fundamentada/);
 el('#rever').click();assert.equal(el('#margem'),null);
});
test('Noite · dois aparelhos alternam as funções na mesma sala mesmo sem trocar mensagens',async t=>{
 for(const [uid,primeira,segunda] of [['A','Contestar','Apresentar'],['B','Apresentar','Contestar']]){
  const {w,run,el}=ambiente(t,'a-noite');
  const sala={
   onSnapshot:fn=>fn({exists:true,data:()=>({modsFeitos:['vidro','escuro']})}),
   collection:n=>({where:()=>({onSnapshot:(op,fn)=>fn({docs:[]})}),onSnapshot:fn=>fn({docs:n==='jogadores'?[{id:'B'},{id:'A'}]:[]})})
  };
  w.MosaicoSala={online:true,roomCode:'TESTE',roomData:{criadaEmMs:778,partidaId:'cinco'},role:'player',
    auth:{currentUser:{uid}},db:{collection:()=>({doc:()=>sala})}};
  run('a-noite/noite-auto.js');await prox();
  assert.equal(el('#pauta'),null);el('#comecar').click();
  assert.equal(el('[data-papel]').dataset.papel,primeira);
  for(const x of w.document.querySelectorAll('[data-ata]')){x.value=x.dataset.ata;x.oninput();}
  el('#assinar').click();assert.equal(el('[data-papel]').dataset.papel,segunda);
  assert.ok(!el('#decidir').disabled);
 }
});

test('Mesa · F34 e F10 não pagam o bônus de simultaneidade nem o de compra',async t=>{
 const {run,w}=ambiente(t);
 run('a-mesa/js/variacoes-casa.js');
 run('a-mesa/js/mosaico-v5.js');
 run('a-mesa/js/casa-da-costa-v2.js');
 w.CASO=await w.CasaVariacoesSolo.preparar(original(),'v01');
 const campos=w.CASO.partidas.sete.campos;
 const deducao={id:'p',submetidoMs:12345,...Object.fromEntries(campos.map(x=>[x.id,x.resposta]))};
 const pessoa={id:'p',nome:'Lia',pistas:[{id:'compra',frag:'F34',adquirida:true}]};
 w.STATE={doc:{partidaId:'sete'},mesa:{codigo:'ABC123'},jogadores:[pessoa],votos:[],
   v5:{deducoes:[deducao],nucleos:[],negociacoes:[],tarefas:[]}};
 w.ACPontuacao={carregar:async()=>({}),aplicar:p=>p};
 let linha;
 w.esperarFB=async()=>({gravarPlacar:async(c,placar)=>{linha=placar[0]},atualizarMesa:async()=>{}});
 for(const falta of [['arquivo-F10'],['arquivo-F21'],['arquivo-F10','arquivo-F21']]){
  deducao.pistasUsadas=['compra',...falta];await w.finalizarPartida();
  assert.equal(linha.componentes.qualidade,34);
  assert.equal(linha.componentes.tempo,0);assert.equal(linha.economia.gasto,2);
 }
 deducao.pistasUsadas=['compra','arquivo-F06','arquivo-F21'];await w.finalizarPartida();
 assert.equal(linha.componentes.qualidade,40);assert.equal(linha.economia.gasto,5);
 deducao.contagemReal='Ninguém a mais';await w.finalizarPartida();
 assert.equal(linha.componentes.qualidade,30);assert.equal(linha.economia.gasto,2);
});

test('Noite · nem o contrato, nem a poeira, nem as atividades antecipam o período do hidrômetro',async t=>{
 for(const nome of ['janela-do-norte','vidro-embacado','mapa-do-escuro','sala-as-escuras']){
  const html=file('a-noite/modulos/'+nome+'.html');
  assert.doesNotMatch(html,/(?:cinco|5) meses/i);
  if(nome==='mapa-do-escuro')assert.match(html,/21h30, não distinguiu ninguém.*21h52/);
 }
 const {w,run,el}=ambiente(t,'a-noite');
 const estado='mosaico_noite_costa_ata_v2';
 w.localStorage.setItem(estado,JSON.stringify({sequencia:'exemplo',partida:'cinco',fase:'dossie',
  tercos:[['F02'],['F09'],['F13']],dossie:['F02','F09','F13'],aberto:2,modsFeitos:['vidro','escuro']}));
 run('a-noite/noite-auto.js');await prox();
 assert.match(el('#app').textContent,/catorze meses/);assert.doesNotMatch(el('#app').textContent,/cinco meses/i);
 for(const n of w.document.querySelectorAll('[data-ata]')){n.value=n.dataset.ata;n.oninput();}
 el('#assinar').click();
 assert.match(el('#app').textContent,/cinco meses/i);
});

function salaComAtas(t){
 const jogadores=[['A','Lia'],['B','Bia'],['C','João'],['D','Automático']];
 const acoes=new Map(),ouvintes=new Set();
 const docs=()=>Array.from(acoes,([id,item])=>({id,data:()=>item}));
 const avisar=()=>ouvintes.forEach(fn=>fn({docs:docs()}));
 let falhar=false;
 const sala={
  onSnapshot:fn=>fn({exists:true,data:()=>({modsFeitos:['vidro','escuro']})}),
  collection:n=>({
   doc:id=>({id,n}),
   where(campo,op,valor){
    assert.equal(n,'acoes');assert.equal(campo,'rodada');assert.equal(op,'==');
    return {onSnapshot(opcoes,fn){
     assert.equal(opcoes.includeMetadataChanges,true);
     const ler=s=>fn({docs:s.docs.filter(d=>d.data().rodada===valor)});
     ouvintes.add(ler);ler({docs:docs()});
    }};
   },
   onSnapshot(fn){
    if(n==='jogadores')fn({docs:jogadores.map(([id,nome])=>({id,data:()=>({nome,bot:id==='D'})}))});
    else{assert.equal(n,'tarefas');fn({docs:[]})}
   }
  })
 };
 async function aparelho(uid,marca=40,salvo=null){
  const a=ambiente(t,'a-noite'),{w,run,el}=a;
  const chave='mosaico_noite_costa_ata_v2|TESTE|cinco|30|'+marca+'|0|'+uid;
  if(salvo)w.localStorage.setItem(chave,salvo);
  const db={
   collection:n=>({doc:c=>{assert.equal(n,'noite');assert.equal(c,'TESTE');return sala}}),
   runTransaction:async fn=>{
    if(falhar)throw new Error('permission-denied');
    await fn({
     get:async({id,n})=>{
      assert.equal(n,'acoes');assert.ok(jogadores.some(([id])=>id===uid));
      return {exists:acoes.has(id),data:()=>acoes.get(id)};
     },
     set:({id,n},valor)=>{
      assert.equal(n,'acoes');assert.equal(valor.tarefa,undefined);
      assert.equal(valor.jogadorId,uid);assert.equal(acoes.has(id),false);
      acoes.set(id,structuredClone(valor));
     }
    });
    avisar();
   }
  };
  w.MosaicoSala={online:true,roomCode:'TESTE',roomData:{criadaEmMs:30,partidaId:'cinco',iniciadaEmMs:marca},
   role:uid==='A'?'master':'guest',auth:{currentUser:{uid}},db};
  run('a-noite/noite-auto.js');await prox();
  function preencher(q,v){const n=el(q);n.value=v;(n.onchange||n.oninput)()}
  if(!salvo){
   el('#comecar').click();preencher('#ponto-ata',uid==='A'?'1':'0');
   preencher('[data-ata="hipotese"]',uid==='A'?'Só o Morador gastou água <img src=x>':'O uso foi diário.');
   preencher('[data-ata="rival"]','Nota privada '+uid);
   preencher('[data-ata="teste"]','Teste privado '+uid);
   el('#assinar').click();
  }
  return {...a,preencher,salvo:()=>w.localStorage.getItem(chave)};
 }
 return {aparelho,acoes,avisar,recusar:v=>{falhar=v}};
}
test('Noite · outra pessoa contesta a declaração e o autor retifica a leitura na mesma rodada',async t=>{
 const {aparelho,acoes,avisar,recusar}=salaComAtas(t);
 const a=await aparelho('A'),b=await aparelho('B');
 assert.equal(acoes.size,0);assert.equal(b.el('#contestar-sala'),null);
 recusar(true);await a.el('#publicar-ata').onclick();
 assert.match(a.el('#estado-troca').textContent,/não confirmou/);
 assert.ok(!a.el('#decidir').disabled);assert.equal(acoes.size,0);
 recusar(false);await a.el('#publicar-ata').onclick();
 assert.equal(a.el('#contestar-sala'),null);assert.equal(a.el('#publicar-ata'),null);
 assert.match(b.el('#troca-ata').textContent,/Declaração de Lia/);
 assert.match(b.el('#troca-ata').textContent,/Só o Morador gastou água <img/);
 assert.equal(b.el('#troca-ata img'),null);
 assert.doesNotMatch(JSON.stringify([...acoes.values()]),/Nota privada|Teste privado/);
 const d=[...acoes.values()][0],id=[...acoes.keys()][0];
 acoes.set('A_revisao_'+d.rodada,{...d,tipo:'revisao',declaracaoId:id,revisorId:'A',
  motivo:'Eu mesmo contesto',fonte:'F13',parecer:'Contesto a declaração'});
 acoes.set('D_declaracao_'+d.rodada,{...d,jogadorId:'D',autorId:'D',texto:'Mensagem automática'});
 avisar();assert.equal(a.el('#responder-sala'),null);
 assert.doesNotMatch(b.el('#troca-ata').textContent,/Mensagem automática/);
 await b.el('#contestar-sala').onclick();
 assert.match(b.el('#estado-troca').textContent,/cite um registro/);
 b.preencher('#parecer-sala','Contesto a declaração');b.preencher('#fonte-sala','F13');
 b.preencher('#motivo-sala','O hidrômetro não identifica quem abriu a torneira.');
 const c=await aparelho('C');await c.el('#publicar-ata').onclick();
 assert.equal(b.el('#autor-ata').value,id);
 assert.match(b.el('#motivo-sala').value,/torneira/);
 await b.el('#contestar-sala').onclick();
 assert.equal(b.el('#contestar-sala'),null);assert.equal(c.el('#responder-sala'),null);
 assert.match(a.el('#troca-ata').textContent,/Bia · Contesto a declaração/);
 assert.match(a.el('#troca-ata').textContent,/torneira/);
 const revisao=acoes.get('B_revisao_'+d.rodada);
 assert.equal(revisao.declaracaoId,id);assert.equal(revisao.autorId,'A');assert.equal(revisao.revisorId,'B');
 const volta=await aparelho('A',40,a.salvo());
 assert.ok(volta.el('#responder-sala'));
 volta.preencher('#posicao-sala','Retifico a leitura');await volta.el('#responder-sala').onclick();
 assert.match(b.el('#troca-ata').textContent,/Resposta de Lia · Retifico a leitura/);
 volta.el('#decidir').click();assert.equal(volta.el('[data-c="revisao"]').value,'Retifico a leitura');
 volta.el('#enviar').click();assert.match(volta.el('#app').textContent,/Bia · Contesto a declaração/);
 assert.equal(volta.el('#responder-sala'),null);
 const seguinte=await aparelho('B',41);
 assert.equal(seguinte.el('#contestar-sala'),null);
 assert.doesNotMatch(seguinte.el('#troca-ata').textContent,/torneira|Resposta de Lia/);
});

test('Noite · regras da sala separam módulos, ações da ata e telemetria restrita',async t=>{
 const {w,el,run}=ambiente(t,'a-noite');
 const vistos=[];
 const sala={
  onSnapshot:fn=>fn({exists:true,data:()=>({modsFeitos:[]})}),
  collection:n=>({
   onSnapshot:fn=>fn({docs:n==='jogadores'?[{id:'A'},{id:'B'}]:[]}),
   where:()=>({onSnapshot:(op,fn)=>fn({docs:[]})}),
   doc:id=>({set:async v=>{
    assert.equal(v.jogadorId,'B');
    if(n==='tarefas'){
     assert.ok(['vidro','janela','escuro','sala'].includes(v.tarefa));
     assert.equal(v.rodada,'TESTE|cinco|22|0|0');
     assert.equal(id,'B_'+v.tarefa+'_'+v.rodada);
    }else{
     assert.equal(n,'eventos');assert.equal(typeof v.tipo,'string');assert.ok(Number.isInteger(v.ms));
    }
    vistos.push([n,v]);
   }})
  })
 };
 w.MosaicoSala={online:true,roomCode:'TESTE',roomData:{criadaEmMs:22,partidaId:'cinco'},
  role:'guest',auth:{currentUser:{uid:'B'}},db:{collection:()=>({doc:()=>sala})}};
 run('a-noite/noite-auto.js');await prox();
 el('#comecar').click();el('[data-mod]').click();await el('#moddone').onclick();
 run('a-noite/telemetria-teste.js');await prox();
 assert.equal(vistos[0][0],'tarefas');assert.equal(vistos[0][1].tarefa,'vidro');
 assert.equal(vistos[1][0],'eventos');
});

test('Noite · reentrada de convidado mantém a identidade e só atualiza campos permitidos',async t=>{
 const {w,el,run}=ambiente(t,'a-noite');
 let atualizou,criou=false;
 const user={isAnonymous:true,uid:'revisor'};
 const antigo={nome:'Ana',entrouMs:100,pronto:true,votos:3,moedas:7,total:2};
 const sala={
  get:async()=>({exists:true,data:()=>({ativa:true,caseId:'casa-da-costa'})}),
  onSnapshot:()=>()=>{},
  collection:n=>({
   orderBy:()=>({onSnapshot:()=>()=>{}}),
   doc:id=>{
    assert.equal(n,'jogadores');assert.equal(id,'revisor');
    return {get:async()=>({exists:true,data:()=>antigo}),set:async()=>{criou=true},update:async v=>{atualizou=v}};
   }
  })
 };
 w.firebase={apps:[{}],auth:()=>({currentUser:user}),firestore:()=>({collection:()=>({doc:()=>sala})})};
 run('a-noite/room-shell.js');
 el('#join').click();el('#code').value='ABC123';el('#name').value='Outro nome';await el('#enter').onclick();
 assert.ok(el('#objectiveOk'));assert.equal(criou,false);
 assert.deepEqual(Object.keys(atualizou).sort(),['atualizadoEmMs','forma']);
});

test('Noite · a volta de uma pessoa não devolve o Mestre à preparação',async t=>{
 const {w,el,run}=ambiente(t,'a-noite');
 let escutar,atualizarLista;
 const user={isAnonymous:false,uid:'mestre'};
 const dados={mestreUid:user.uid,ativa:true,caseId:'casa-da-costa',fase:'sala',criadaEmMs:2};
 const ficha={nome:'Ana',entrouMs:2,pronto:true,mestre:true};
 const sala={
  get:async()=>({exists:true,data:()=>dados}),
  onSnapshot:fn=>{escutar=fn;return ()=>{}},
  collection:()=>({
   orderBy:()=>({onSnapshot:fn=>{atualizarLista=fn;return ()=>{}}}),
   doc:()=>({get:async()=>({exists:true,data:()=>ficha}),update:async()=>{}})
  })
 };
 w.firebase={apps:[{}],auth:()=>({currentUser:user}),firestore:()=>({collection:()=>({doc:()=>sala})})};
 run('a-noite/room-shell.js');el('#join').click();
 el('#code').value='ABC123';el('#name').value='Ana';await el('#enter').onclick();
 el('#objectiveOk').click();assert.ok(el('#salaBtn'));
 escutar({exists:true,data:()=>({...dados,fase:'dossie',iniciadaEmMs:12})});
 assert.equal(w.MosaicoSala.role,'master');
 el('#app').innerHTML='<p id="jogo-em-curso">Ata provisória</p>';
 atualizarLista({docs:[{id:user.uid,data:()=>ficha},{id:'guest',data:()=>({nome:'Bia'})}]});
 assert.ok(el('#jogo-em-curso'));assert.equal(el('#salaBtn'),null);
});
