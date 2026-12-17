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
 const doc={fase:'mercado',partidaId:'sete',balaio:[]};
 w.STATE={doc,jogadores:[eu],eu:{id:'p',codigo:'A'},mesa:{codigo:'A'},v5:{acoes:[]}};
 w.CASO=w.CriteriosCasa.preparar(original());w.souMestreDaMesa=()=>true;w.meuJogador=()=>eu;
 w.minhasPistas=()=>eu.pistas;
 let recebido='';
 w.esperarFB=async()=>({
  atualizarJogador:async(code,uid,m)=>Object.assign(eu,m),
  atualizarMesa:async(code,m)=>Object.assign(doc,m),
  gravar:async(code,k,id,m)=>{recebido=m.resultado;}
 });
 run('a-mesa/js/mercado-casa-da-costa.js');
 const acao=async a=>{
  w.STATE.v5.acoes=[{id:'pedido',jogadorId:'p',...a}];
  await w.processarAcoesMestre();return recebido;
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
   collection:()=>({onSnapshot:fn=>fn({docs:[]})})
  };
  w.MosaicoSala={online:true,roomCode:'TESTE',roomData:{criadaEmMs:777,partidaId:'cinco'},role:'player',
    auth:{currentUser:{uid}},db:{collection:()=>({doc:()=>sala})}};
  run('a-noite/noite-auto.js');await prox();el('#comecar').click();
  el('[data-ata="hipotese"]').value=uid;
  el('[data-ata="hipotese"]').oninput();
  return JSON.parse(w.localStorage.getItem('mosaico_noite_costa_ata_v2|TESTE|777|'+uid));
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
   assert.ok(fontes.some(a=>fontes.some(b=>cc.confronto(k,c,[a,b]))),id+' '+k);
   assert.ok(disponiveis.some(a=>disponiveis.some(b=>cc.confronto(k,c,[a,b]))),id+' '+k);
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
test('Mesa e Solo · 15 locais com vistoria e marca independente, sem transformar sombra em prova do cômodo',async t=>{
 const {w,run}=ambiente(t);run('a-mesa/js/variacoes-casa.js');
 const cc=w.CriteriosCasa;
 for(const id of Object.keys(variantes.variacoes)){
  const c=await w.CasaVariacoesSolo.preparar(original(),id);
  const f=c.fragmentos;
  assert.ok(cc.confronto('sete',c,['F34','F21']),id);
  assert.ok(!cc.confronto('sete',c,['F06','F21']),id);
  assert.equal(cc.confronto('sete',c,['F34','F22']),id!=='v01',id);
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
test('Solo · respostas lembradas, sem par de provas, não rendem a pontuação integral',async t=>{
 const {w,run,exec,el}=ambiente(t);
 run('a-mesa/js/ac-ritmo.js');
 run('a-mesa/js/variacoes-casa.js');
 run('solo/mesa-solo.js');run('solo/estado-solo.js');await prox();
 w.abrirMapa();
 const escolher=id=>{const caixa=el('[data-citar="'+id+'"]'); caixa.checked=true;w.citarSolo(caixa)};
 escolher('F01');escolher('F02');
 assert.equal(w.provaSolo(),false);
 w.irParaDecisao();
 exec('state.correct=state.caso.partidas.sete.campos.length;state.answers=Object.fromEntries(state.caso.partidas.sete.campos.map(c=>[c.id,c.resposta]));prepararPontuacao()');
 assert.equal(exec('state.pontuacao.qualidade'),14);
 const inicio=exec('state.relogios.decision.inicio');
 w.abrirMapa();escolher('F34');escolher('F21');
 assert.equal(w.provaSolo(),true);
 const salvo=JSON.parse(w.localStorage.getItem('mosaico_solo_costa_cloud'));
 assert.deepEqual(salvo.fontesDecisao,['F34','F21']);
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
   collection:n=>({onSnapshot:fn=>fn({docs:n==='jogadores'?[{id:'B'},{id:'A'}]:[]})})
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
