import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {JSDOM} from 'jsdom';
const ler=arq=>readFileSync(new URL('../'+arq,import.meta.url),'utf8');
const aguardar=()=>new Promise(ok=>setTimeout(ok,15));
function pagina(t) {
  const {window:w}=new JSDOM(ler('a-noite/index.html'),{url:'https://noite.test/a-noite/',runScripts:'outside-only'});
  t.after(()=>w.close());
  const el=id=>w.document.getElementById(id);
  return {w,el,abrir:arq=>w.eval(ler(arq))};
}
test('Noite · o balanço da Casa recupera a trajetória individual sem exigir parecer do Caderno',async t=>{
  const {w,el,abrir}=pagina(t);
  w.fetch=async()=>({ok:true,json:async()=>JSON.parse(ler('a-mesa/casos/casa-da-costa.json'))});
  abrir('investigar.js');
  abrir('a-mesa/js/criterios-casa.js');
  abrir('a-noite/noite-auto.js');
  await aguardar();
  el('comecar').click();
  for(let i=0;i<4;i++){
    const mod=w.document.querySelector('[data-mod]');
    if(!mod)break;
    mod.click();await el('moddone').onclick();
  }
  for(const inp of w.document.querySelectorAll('[data-ata]')){
    inp.value='Minha anotação '+inp.dataset.ata;inp.oninput();
  }
  el('assinar').click();el('decidir').click();
  assert.equal(el('balancoNoite'),null);
  el('voltar').click();el('decidir').click();
  const posicao=w.document.querySelector('[data-c="revisao"]');
  posicao.value='Resta uma dúvida';posicao.onchange();
  el('enviar').click();el('balancoNoite').click();
  const painel=el('mosaico-balanco').shadowRoot;
  assert.match(painel.querySelector('main').textContent,/Fechamento do dossiê/);
  assert.equal(painel.querySelector('[data-ver="linha"]'),null);
  painel.querySelector('nav [data-ver="jogo"]').click();
  const texto=painel.querySelector('main').textContent;
  assert.match(texto,/Minha anotação hipotese/);
  assert.match(texto,/Retorno ao dossiê/);
  assert.match(texto,/Resta uma dúvida/);
  assert.doesNotMatch(texto,/undefined|NaN/);
  painel.querySelector('[data-ver="sair"]').click();
  assert.equal(el('mosaico-balanco'),null);
  assert.ok(el('rever'));
});
async function lobby(t,mestre){
  const {w,el,abrir}=pagina(t);
  let inscricao,publicado,receber,servidor,consultas=0;
  const user={uid:'u',isAnonymous:!mestre,email:mestre?'mestre@teste.invalid':''};
  const snap=()=>({exists:!!publicado,data:()=>publicado});
  const lista={
    doc:()=>({get:async()=>({exists:false}),set:async d=>{inscricao=d}}),
    orderBy:()=>({onSnapshot:fn=>{receber=fn;return ()=>{}}})
  };
  const sala={
    get:async opts=>{if(opts?.source==='server'){consultas++;return servidor||snap()}return snap()},
    set:async d=>{publicado=d},
    collection:()=>lista,
    onSnapshot:fn=>{fn(snap());return ()=>{}}
  };
  const db={collection:tipo=>({doc:()=>tipo==='config'?{get:async()=>({exists:true,data:()=>({emails:[user.email]})})}:sala})};
  w.firebase={apps:[{}],auth:()=>({currentUser:user}),firestore:()=>db};
  w.firebase.firestore.FieldValue={serverTimestamp:()=>1};
  abrir('a-noite/room-shell.js');
  if(mestre){
    el('open').click();await el('openGoogle').onclick();el('understood').click();
  }else{
    publicado={ativa:true,fase:'sala',mestreUid:'outro',caseId:'casa-da-costa'};
    el('join').click();el('code').value='ABCDE2';
  }
  el('name').value='Pessoa';
  await el('enter').onclick();el('objectiveOk').click();
  const emitir=()=>receber({docs:[{id:'u',data:()=>({...inscricao,pronto:true})},
    {id:'y',data:()=>({nome:'Outro',pronto:false,preparacao:{local:false}})},{id:'z',data:()=>({nome:'Antigo',pronto:false})}]});
  emitir();
  return {w,el,emitir,inscricao,consultas:()=>consultas,definir:s=>servidor=s};
}
test('Noite · diagnóstico do Mestre aceita só resposta recente do servidor e identifica armazenamento desconhecido',async t=>{
  const {w,el,emitir,inscricao,consultas,definir}=await lobby(t,true);
  assert.deepEqual(Object.keys(inscricao.preparacao),['local']);assert.equal(inscricao.preparacao.local,true);
  el('salaBtn').click();el('verificarSala').open=true;await aguardar();
  assert.equal(consultas(),1);
  assert.equal(el('verificarRede').dataset.ativo,'sim');
  assert.match(el('verificarSala').textContent,/1 de 3 prontos/);
  assert.match(el('verificarSala').textContent,/1 com restrição · 1 sem diagnóstico/);
  assert.match(el('verificarSala').textContent,/sem telão/);
  assert.ok(el('startGame').disabled);
  emitir();await aguardar();
  assert.ok(el('verificarSala').open);assert.equal(consultas(),1);
  const agora=w.Date.now();
  w.Date.now=()=>agora+61000;emitir();
  assert.equal(el('verificarRede').dataset.ativo,'nao');
  definir({exists:true,data:()=>({ativa:true,fase:'sala',mestreUid:'u'}),metadata:{fromCache:true}});
  await el('verificarAgora').onclick();
  assert.match(el('verificarRede').textContent,/não confirmou/);
  definir(null);await el('verificarAgora').onclick();
  assert.equal(el('verificarRede').dataset.ativo,'sim');
  Object.defineProperty(w.navigator,'onLine',{value:false,configurable:true});
  w.dispatchEvent(new w.Event('offline'));
  assert.match(el('verificarRede').textContent,/Sem rede/);
  assert.equal(el('verificarRede').dataset.ativo,'nao');
});
test('Noite · participantes não veem o diagnóstico do Mestre',async t=>{
  const {el,consultas}=await lobby(t,false);
  assert.equal(el('salaBtn'),null);assert.equal(el('verificarSala'),null);assert.equal(consultas(),0);
});
