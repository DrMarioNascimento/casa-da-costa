/* node tests/imp-casa.cjs · roteiro local em memória. Testar sala e RA também nos aparelhos. */
const fs=require('node:fs'), path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const src=fs.readFileSync(path.join(__dirname,'../o-impostor/mesa.html'),'utf8');
const js=src.split('<script>\n(function(){')[1].split('</script>')[0];
const out='window.z={EU_PAPEL,PARTIDA,P_R2,ACOMP,SLOT_DE,IMPOSTOR_R2,argumentos,apostas,respostas,livroCasa,pistasVistas,pontosDe,alcancaC4,provasAta,registrarFonte,recuperaRegistro,telaAtaCasa,iniciarFinal,telaArgumento,ROTEIROS,M:MATRIZ_C4[P_R2],alternativasRevisao,REVISOES_CASA,T,FUNDO_M,sustentaAta,pontosArgumento,tagDe,papelProibido,setCap(n){capitulo=n},pintarEpilogo,resumoPartida,salvarLivro,lerLivro,reabrirOpcoes};})();';
const run=new vm.Script('(function(){'+js.replace('pintarGrupo();pintarListaPriv();\n})();',out),{filename:'mesa.html'});
function memory(){
  const map=new Map;
  return {setItem(k,v){map.set(k,String(v))},getItem(k){return map.get(k)||null},removeItem(k){map.delete(k)}};
}
function setup(search,storage=memory(),hostname="localhost"){
  const objects=new Map;
  function el(id){
    if(!objects.has(id))objects.set(id,{
      style:{},dataset:{},classList:{add(){},remove(){},toggle(){},contains(){return false}},
      innerHTML:'',textContent:'',hidden:false,
      addEventListener(){},removeEventListener(){},setAttribute(){},removeAttribute(){},
      querySelectorAll:()=>[],querySelector:el,insertBefore(){},insertAdjacentHTML(){},showModal(){},close(){},appendChild(){},play(){},pause(){},remove(){}
    });
    return objects.get(id);
  }
  const document={...el('$'),createElement:id=>id==='span'?{textContent:'',get innerHTML(){return this.textContent.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}}:el(id),body:el('body'),head:el('head')};
  const w={URLSearchParams,URL,document,location:{search,hostname,pathname:'/o-impostor/mesa.html'},console,sessionStorage:storage,localStorage:storage,navigator:{},setTimeout(){},clearTimeout(){},setInterval(){},clearInterval(){},addEventListener(){},getComputedStyle:()=>({})};
  w.window=w;run.runInNewContext(w);
  return {w,z:w.z,el};
}
{
  const real=setup('?teste=1&p=16',memory(),'casa-da-costa.dragongames.dev.br');
  assert.equal(real.w.__oiMesa,undefined);
  assert.notEqual(real.z.P_R2,16);
  assert.ok(setup('?teste=1&p=16').w.__oiMesa);
}
const posicoes=[0,0,0];
for(let i=1;i<=18;i++){
  const {z,el}=setup('?teste=1&forma=n&partida=noite'+i+'&p='+i);
  assert.equal(z.P_R2,i);assert(!z.papelProibido(i,z.EU_PAPEL));
  assert.equal(z.pistasVistas(6).length,0);
  z.setCap(6);
  const imp=z.IMPOSTOR_R2[i],numero=imp==='acompanhante'?z.ACOMP:z.SLOT_DE[imp];
  z.apostas[2]={numero,confianca:'certeza'};
  assert.equal(z.resumoPartida().faro,1);
  z.apostas[2]={personagem:imp==='acompanhante'?'voz':imp,confianca:'certeza'};
  assert.equal(z.resumoPartida().faro,1);assert.equal(z.resumoPartida().primeiro,2);
  assert(z.ROTEIROS[5].perguntas().at(-1).pergunta.includes('12 segundos'));
  if(i===11)for(const id of z.alcancaC4(11).alcancam)assert(!['E','F'].includes(z.M.postos[id]));
  for(let c=4;c<=6;c++)for(const ev of z.ROTEIROS[c].roteiro)if(ev.id)z.registrarFonte(ev.id,'Cena');
  const mostras=z.provasAta();
  for(const cod of ['r','c','a'])assert(mostras.some(x=>x.i===cod));
  const pistas=z.pistasVistas(6);
  for(const item of [...mostras.map(x=>x.t),...pistas.map(x=>z.T(x.txt))])assert(!/undefined|\{[^{}]*\}/.test(item),item);
  for(const x of pistas){
    if(/galeria.*clarões/.test(x.txt)||/66 s/.test(x.txt))assert.equal(x.ids.length,0);
    if(x.origem.startsWith('planta-'))assert(z.pontosArgumento({quem:x.ids[0],pista:x})<=0);
  }
  const ex=pistas.find(x=>x.ids.length&&!x.origem.startsWith('planta-'));
  if(ex){
    z.argumentos[5]={quem:ex.ids[0],pista:ex};z.argumentos[6]=z.argumentos[5];
    assert.equal(z.resumoPartida().argVal,1);delete z.argumentos[5];delete z.argumentos[6];
  }
  z.telaArgumento(6,()=>{});
  z.iniciarFinal();el('#irFinais').onclick();
  z.respostas.final=['impostor','ajudante'].map(tipo=>({tipo,confianca:'certeza',certa:true}));
  assert.equal(z.resumoPartida().tot,0);assert(!z.sustentaAta('impostor'));
  z.livroCasa.ata=['r','c'];z.livroCasa.ajuda='a';z.telaAtaCasa();
  assert.equal(z.sustentaAta('impostor'),false);
  assert.equal(z.sustentaAta('ajudante'),true);
  assert.deepEqual([...z.alternativasRevisao()].sort(),[1,2,3]);
  assert.equal(new Set(z.REVISOES_CASA[i]).size,4);
  const tamanhos=z.REVISOES_CASA[i].slice(1).map(v=>v.length);
  posicoes[tamanhos.slice().sort((a,b)=>a-b).indexOf(tamanhos[0])]++;
  assert(el('#fechoCorpo').innerHTML.includes(z.REVISOES_CASA[i][0]));
  z.livroCasa.revisao=2;
  assert.equal(z.sustentaAta('impostor'),false);
  z.livroCasa.revisao=1;assert.equal(z.sustentaAta('impostor'),true);
  el('#assinarCasa').onclick();
  assert.equal(z.resumoPartida().tot,20);
  el('#irPlacar').onclick();assert(el('#fechoCorpo').innerHTML.includes('Identificação apoiada'));
  el('#irEpilogo').onclick();el('#fimJogo').onclick();
  assert(el('#fechoCorpo').innerHTML.includes('Reabrir este caso'));
}
assert.ok(posicoes.every(x=>x>=4&&x<=8),'O tamanho da alternativa não pode entregar o teste correto.');
const skip=setup('?teste=1&p=16').z;
skip.setCap(6);for(const id of ['depoimentos','caderno','acareacao','farol'])skip.recuperaRegistro(id);
assert.equal(skip.livroCasa.resgates,3);assert(!skip.livroCasa.fontes.farol);
{
  const st=memory(),series=new Set;
  for(let i=0;i<18;i++){
    st.setItem('oi:partida','A'+i);
    const o='?teste=1&forma=n&perspectiva=variar&casa=15';
    const {z}=setup(o,st);
    assert(!z.papelProibido(z.P_R2,z.EU_PAPEL));
    const again=setup(o,st).z;
    assert.equal(again.P_R2,z.P_R2);
    assert.equal(again.EU_PAPEL,z.EU_PAPEL);
    series.add(z.P_R2);
  }
  assert.equal(series.size,18);
}
for(const [n,m] of [[1,8],[4,12],[7,17],[10,18],[12,18]]){
  const st=memory();
  const {w,z}=setup('?grupo=1&teste=1',st);
  const players=Array.from({length:n},(_,i)=>({id:'p'+i}));
  const seq=[];
  for(let i=0;i<m;i++){
    const r=w.DragonSalaAntesDeIniciar({code:'S-'+i,players}).oi;
    seq.push(r.p);
    assert.equal(new Set(Object.values(r.papeis)).size,n);
    for(const id of Object.values(r.papeis))assert(!z.papelProibido(r.p,id));
  }
  assert.equal(new Set(seq).size,m);
  const rec=setup('?grupo=1&reabrir=1&teste=1',st).w.DragonSalaAntesDeIniciar({code:'ROSS',players}).oi;
  assert.equal(rec.p,seq.at(-1));
}
console.log('Casa · 18 tramas, registro de fontes, ata, 5 tamanhos de sala e reabertura OK.');
