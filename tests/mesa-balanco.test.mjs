import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {JSDOM} from 'jsdom';

const ler=f=>readFileSync(new URL('../'+f,import.meta.url),'utf8');
function montar(t){
 const {window:w}=new JSDOM('<div id="app"></div>',{url:'https://teste.invalid/solo/index.html',runScripts:'dangerously'});
 t.after(()=>w.close());
 const carregar=f=>{const s=w.document.createElement('script');s.textContent=ler(f);w.document.body.appendChild(s)};
 w.fetch=async f=>({ok:true,json:async()=>JSON.parse(ler(new URL(f,w.location).pathname.slice(1)))});
 w.scrollTo=()=>{};
 const chamadas=[],contextos=[];
 carregar('investigar.js');
 const original=w.MosaicoCaso;
 w.MosaicoCaso={...original,iniciar(d){contextos.push(d);return original.iniciar(d)},
   abrirBalanco(d){chamadas.push(d);return original.abrirBalanco(d)}};
 carregar('a-mesa/js/criterios-casa.js');
 const app=w.document.getElementById('app');
 const botao=()=>[...app.querySelectorAll('button')].find(b=>b.textContent==='Minha investigação');
 return {w,carregar,chamadas,contextos,app,botao};
}

test('Mesa · só a própria pessoa vê as apostas, revisões e fontes ao final',t=>{
 const {w,carregar,chamadas,contextos,app,botao}=montar(t);
 w.telaResultado=()=>'<h2>Pódio</h2>';
 carregar('a-mesa/js/casa-da-costa-v2.js');
 w.CASO=w.CriteriosCasa.preparar(JSON.parse(ler('a-mesa/casos/casa-da-costa.json')));
 const p=w.CASO.partidas.sete;
 const d={id:'A',partidaId:'sete',pistasUsadas:[],...Object.fromEntries(p.campos.map(c=>[c.id,c.resposta]))};
 w.STATE={tela:'resultado',eu:{id:'A',codigo:'Q'},doc:{fase:'resultado',partidaId:'sete'},
   jogadores:[{id:'B',travados:{[p.principal]:{resposta:'Do colega'}}},{id:'A',revisoesCasa:{[p.principal]:{anterior:'Minha aposta',fonte:'F21'}}}],
   v5:{deducoes:[{id:'B',[p.principal]:'Do colega'},d]}};
 const original=w.MosaicoCaso.fecharPartida;w.MosaicoCaso.fecharPartida=()=>({...original(),parecer:'Parecer reservado'});
 w.etapaRevelacao=()=>0;
 w.encerramentoPendente=()=>true;
 app.innerHTML=w.telaResultado();assert.ok(!botao());
 w.encerramentoPendente=()=>false;
 app.innerHTML=w.telaResultado();botao().click();
 const painel=w.document.querySelector('#mosaico-balanco').shadowRoot;
 painel.querySelector('[data-ver=jogo]').click();assert.match(painel.querySelector('main').textContent,/Minha aposta/);
 painel.querySelector('[data-ver=sair]').click();assert.ok(!w.document.querySelector('#mosaico-balanco'));
 assert.equal(contextos[0].pessoa,'A');
 assert.match(JSON.stringify(chamadas[0]),/Minha aposta/);
 assert.doesNotMatch(JSON.stringify(chamadas[0]),/Do colega/);
 assert.match(chamadas[0].find(e=>e.reflexao).texto,/ainda não a demonstram/);
 d.pistasUsadas=['arquivo-F21','arquivo-F06'];w.etapaRevelacao=()=>4;
 app.innerHTML=w.telaResultado();botao().click();
 assert.match(chamadas[1].find(e=>e.reflexao).texto,/sustentou a conclusão/);
 w.STATE.tela='painel';
 for(const etapa of [0,4]){
  w.etapaRevelacao=()=>etapa;app.innerHTML=w.telaResultado();
  assert.ok(!botao());assert.doesNotMatch(app.textContent,/Parecer reservado|Minha aposta/);
  w.balancoDaCasa();assert.equal(chamadas.length,2);
 }
});

test('Solo · rastreia mudança de hipótese, cópia e decisão mesmo sem abrir o Caderno',async t=>{
 const {w,carregar,chamadas,contextos,botao}=montar(t);
 carregar('a-mesa/js/ac-ritmo.js');carregar('a-mesa/js/variacoes-casa.js');carregar('solo/mesa-solo.js');
 await new Promise(r=>setImmediate(r));
 assert.equal(contextos[0].modo,'solo');assert.ok(!botao());
 w.eval(`state.phase='mercado';render();lerMercado(4);acaoMercado(DILEMAS[state.key][1]);acaoMercado('copia');lerMercado(5);
 state.phase='result';state.resultadoVista='podio';state.fontesDecisao=['F21','F06','F34'];
 state.answers=Object.fromEntries(state.caso.partidas[state.key].campos.map(f=>[f.id,f.resposta]));
 render();`);
 botao().click();
 const painel=w.document.querySelector('#mosaico-balanco').shadowRoot;
 painel.querySelector('[data-ver=jogo]').click();assert.match(painel.querySelector('main').textContent,/única origem/);
 painel.querySelector('[data-ver=sair]').click();
 assert.match(chamadas[0][1].texto,/única origem/);assert.equal(chamadas[0][2].titulo,'Hipótese revista');
 assert.match(chamadas[0].find(x=>x.reflexao).texto,/encontra apoio/);
 w.eval("state.relogios.decision={esgotado:true};state.answers={};state.fontesDecisao=[];render()");
 botao().click();
 assert.match(JSON.stringify(chamadas[1]),/fora do prazo/);
 assert.doesNotMatch(JSON.stringify(chamadas[1]),/encontra apoio/);
});
