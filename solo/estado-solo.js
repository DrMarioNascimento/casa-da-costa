/* MOSAICO — ponte de estado do Modo Solo para a sincronização Firebase.
   O jogo continua com estado em memória para ser rápido; esta camada cria
   um snapshot pequeno no localStorage. firebase-user.js sincroniza esse
   snapshot com usuarios/{uid}/experiencias/casa-da-costa-solo. */
(function(){
  "use strict";
  var KEY="mosaico_solo_costa_cloud",ultima="";
  function snap(){
    return typeof instantaneoSolo==='function'?instantaneoSolo():null;
  }
  function save(force){
    var s=snap();if(!s)return;var txt=JSON.stringify(s);if(!force&&txt===ultima)return;ultima=txt;
    try{localStorage.setItem(KEY,txt)}catch(e){}
    if(force&&window.MosaicoUserCloud&&window.MosaicoUserCloud.sincronizarAgora)window.MosaicoUserCloud.sincronizarAgora();
  }
  // O carregador só começa após mosaico-cloud-ready e restaura o instantâneo
  // com a ocorrência correta. Uma sincronização atrasada não substitui uma partida viva.
  window.gravarSolo=save;
  setInterval(function(){save(false)},800);
  document.addEventListener("visibilitychange",function(){if(document.visibilityState==="hidden")save(true)});
  window.addEventListener("pagehide",function(){save(true)});
})();
