/* Critérios comuns às três leituras da Casa. Os arquivos gerados ficam intactos.
   Normalizar depois de resolver os nomes, antes de distribuir ou corrigir. */
(function(g) {
  'use strict';
  const chaves = new Map([
    ['a morte do proprietário', 'falecimento'],
    ['o falecimento do proprietário', 'falecimento'],
    ['o falecimento do antigo dono', 'falecimento']
  ]);
  function chave(valor) {
    const texto = String(valor || '').trim().normalize('NFC').toLowerCase();
    return chaves.get(texto) || texto;
  }
  function corresponde(valor, esperado) {
    return !!valor && !!esperado && chave(valor) === chave(esperado);
  }
  function opcoes(campo) {
    const vistos = new Set(), resposta = chave(campo.resposta);
    campo.opcoes = (campo.opcoes || []).filter(o => {
      const id = chave(o);
      if (vistos.has(id)) return false;
      vistos.add(id);
      return true;
    }).map(o => chave(o) === resposta ? campo.resposta : o);
    if (vistos.has('falecimento') && campo.opcoes.length < 4 && !vistos.has('a primeira visita da equipe de avaliação'))
      campo.opcoes.push('A primeira visita da equipe de avaliação');
  }
  function mudar(p,id,certo,rotulo) {
    const f = p.campos.find(x => x.id === id);
    f.opcoes = f.opcoes.map(x => x === f.resposta ? certo : x);
    f.resposta = certo;
    if (rotulo) f.rotulo = rotulo;
  }

  // Diferenças observáveis do mesmo cômodo em dois momentos. A conferência
  // posterior é uma nova vistoria. O alcance da conclusão varia com o caso.
  const inventario = {
    v01:'No teste do relógio de corda, um tranco no móvel reproduziu a parada dos ponteiros.',
    v02:'A ficha de retirada indica a gaveta da sala de mapas. A equipe encontrou nela a capa vazia da carta.',
    v03:'O desenho da pilha de promissórias no catálogo do cofre difere da ordem encontrada pela equipe.',
    v04:'A equipe pesou os mantimentos da despensa e conferiu o estoque de antes do apagão.',
    v05:'A louça voltou à copa com uma xícara molhada por dentro e o encaixe da colher vazio na bandeja.',
    v06:'O armário de medicação estava lacrado. A ficha de distribuição situava o último frasco na mesa de cabeceira do quarto norte.',
    v07:'A equipe contou as páginas e alinhou a numeração com o canhoto que ficou no livro de registro.',
    v08:'A equipe comparou as marcas dos dois lacres no inventário com o único envelope da mesa. A autorização de retirada não está nesta folha.',
    v09:'A equipe testou a chave da entrada de serviço. O recorte já não correspondia ao cilindro instalado.',
    v10:'No teste de continuidade, o circuito do quarto sul só voltou a receber corrente ao religar a extensão no porão.',
    v11:'A equipe encontrou a amarra da embarcação menor no cais, sem fibras cortadas.',
    v12:'A sequência de páginas da pasta sobre a mesa tem uma lacuna de três números consecutivos.',
    v13:'Na cópia do sensor de luz da sala de mapas há um pico breve às 21h30. O sensor não registra a origem da luz.',
    v14:'A equipe tentou abrir a janela do norte pelo lado de fora. O trinco interno segurou a folha.',
    v15:'No registro de luz do corredor superior, o foco se deslocou às 21h30 e se apagou. O circuito do teto estava sem energia.'
  };
  // O relato oral e o campo visual não identificam a pessoa. As duas
  // testemunhas preservam a posição e o sentido que usaram em cada variante.
  function observadores(f,vid){
    if (!f.F06.d.includes('“')) {
      const a=vid==='v13'?'Quis saber se alguém ia tocar nos papéis. Ouvi o ar entrar e sair muito perto. Não ouvi um nome.':
        vid==='v06'?'Parei no degrau para escutar. Ouvi o ar entrar e sair, sem uma palavra.':
        'Parei de anotar e prendi a respiração. O som continuou. Dali não dava para ver o rosto.';
      f.F06.d+=' “'+a+'”';
    }
    if (!f.F07.d.includes('“')) {
      const a=vid==='v14'?'Eu acompanhava a janela, de frente para a claridade. Perdi o contorno assim que saiu dali.':
        vid?'Estava de olho na passagem. Contra a luz eu via o movimento, sem distinguir as feições.':
        'Quando vi o movimento, conferi meu relógio. Não vi quem estava ali durante a falta de luz.';
      f.F07.d+=' “'+a+'”';
    }
    if(!vid)return;
    if(!f.F06.d.includes('Durante a chamada'))f.F06.d+=' Durante a chamada das 21h30, a respiração vinha de fora dos postos marcados.';
    if(!f.F07.d.includes('Durante a chamada'))f.F07.d+=' Durante a chamada das 21h30, o vulto atravessou uma passagem fora dos postos marcados.';
    // A numeração relaciona a rouparia ao local vistoriado. Não contém o
    // nome do ocupante. Os controles anteriores continuam sem alteração.
    const lote='R'+(31+(Number(vid.slice(1))*17)%57);
    if(!f.F21.d.includes('Rouparia ·'))f.F21.d+=' Rouparia · na chamada, a encarregada relatou que encontrou um jogo de cama usado na caixa de coleta de hoje cedo. Etiqueta '+lote+'. A folha de troca não indica o cômodo nem o nome.';
    if(!f.F34.d.includes('Etiqueta '))f.F34.d+=' Etiqueta '+lote+' na cabeceira, usada apenas para a roupa de cama deste cômodo.';
    if(inventario[vid]&&!f.F32.d.includes(inventario[vid]))f.F32.d+=' '+inventario[vid];
  }
  function preparar(c) {
    if (!c || !c.partidas?.sete || !c.fragmentos?.F21 || !c.relacoes) return c;
    const {partidas:p, fragmentos:f, selecao:s} = c;
    const h = id => c.hipoteses.find(o => o.id === id);
    const rel = id => c.relacoes.find(o => o.id === id);
    const vid = c.variacao?.id;
    if(c.configuracao?.pesos)Object.assign(c.configuracao.pesos,{tempo:2,qualidade:40});
    p.sete.titulo = 'Quem estava na casa?';
    p.cinco.titulo = 'Quando a rotina mudou?';
    f.F22.t = 'Posição anterior';
    f.F32.t = 'Conferência das 22h10';
    f.F32.d = f.F32.d.replace('sumiu três páginas','sumiram três páginas').replace('sumiu pão e queijo','sumiram pão e queijo');
    // O registro de queda antecede o apagão. A descoberta do talher veio depois.
    f.F05.h = 'Após 21h31';
    f.F05.d = 'No corredor, depois da volta da luz, encontraram uma colher. Às 21h19 o piso estava livre.';
    if(vid === 'v05') f.F20.d = f.F20.d.replace('a colher dela ficou no chão do corredor','depois da volta da luz, encontraram uma colher no corredor');
    // A planta descreve uso do cômodo, não a posição exata durante o apagão.
    f.F34.t = 'Vistoria do cômodo';
    if(vid){
      f.F02.d = f.F02.d.replace('compatíveis com cinco meses de casa fechada','cobertos por uma camada antiga de poeira');
      f.F33.d = f.F33.d.replace('com o consumo da casa','com os registros de uso');
      h('H5').d='Um objeto fora do lugar pode indicar tentativa de furto. Confira a vistoria e a autorização de retirada.';
      h('H4').d='Um vestígio anterior à chegada dos convocados exige verificar quando começou a ocupação.';
    }
    f.F20.d=f.F20.d.replace('e nada foi subtraído','e nada faltava em seu interior');
    if(!f.F21.d.includes('21h30 ·')) f.F21.d += vid
      ? ' Conferência das 21h30 · o registro de chamada situa os seis convocados nos postos marcados. A equipe de serviço confirmou separadamente seus postos. Não há identificação de pessoas por imagem.'
      : ' Conferência das 21h30 · as seis vozes são reconhecidas nos postos marcados. A lista não identifica quem possa estar fora deles.';
    f.F21.t='Chegadas e conferência de postos';f.F21.h='21:02–21:30';
    if(!s.sete.centrais.includes('F21'))s.sete.centrais.push('F21');
    
    f.F08.d=f.F08.d.replace('reinicia às 21h31 e reproduz','emite às 21h31');
    f.F27.d = f.F27.d.replace(/u\.m/g,'um').replace('preexistente: ','preexistente, ');
    f.F13.d = f.F13.d.replace('a casa esteve vazia','a casa constava como vazia');
    p.sete.pergunta = vid
      ? 'Durante o apagão, havia alguém além dos convocados e de quem já trabalhava na casa? Que cômodo vinha sendo usado?'
      : 'Às 21h30, quantas pessoas havia na casa, incluindo quem já estava ali quando o portão se abriu?';
    p.sete.campos.find(x=>x.id==='localizacao').rotulo='Que cômodo vinha sendo usado?';
    p.sete.campos.find(x=>x.id==='duracao').rotulo='Há quanto tempo a rotina mudou?';
    p.cinco.campos.find(x=>x.id==='duracao').rotulo='Duração da mudança de rotina';
    // Mantém o trajeto e o local disponíveis inclusive em uma reunião curta.
    for (const id of ['F22','F10','F20']) if(!s.apagao.centrais.includes(id))s.apagao.centrais.push(id);
    if(!s.sete.centrais.includes('F34'))s.sete.centrais.push('F34');
    mudar(p.sete,'confirmacao','Sete xícaras + ausência seletiva de poeira','Que combinação sugere uso doméstico fora da rotina declarada?');
    if (!vid) {
      f.F02.d = 'Cozinha e corredor sem poeira. Nos demais cômodos, a equipe encontrou uma camada antiga de pó.';
      f.F21.d = f.F21.d.replace('21h11 Advogado','21h11 Morador');
      f.F07.t = 'O vulto após a volta da luz';
      mudar(p.apagao,'sinais','Respiração no escuro. A colher caiu antes e o vulto apareceu depois.','Que registro coincide com o apagão?');
      p.apagao.pergunta='Que trajeto é compatível com os registros antes, durante e depois do apagão?';
      p.apagao.revelacao='A respiração coincide com a falta de luz. A colher caiu às 21h27 e o vulto apareceu às 21h52. A reconstituição do trajeto depende também dos sinais de acesso ao jardim e da posição anterior.';
      rel('R4').t='Respiração, vulto e conferência de postos';
      rel('R4').efeito='A observação das 21h52 é posterior ao apagão. A chegada pelo portão não determina a posição de uma pessoa às 21h30.';
      h('H9').t='Ocupação de longa duração';
      h('H10').t='Presença fora da lista';
    } else {
      mudar(p.apagao,'sinais','Respiração e vulto no escuro. A colher caiu antes.','Que registros coincidem com o apagão?');
      rel('R4').t='Respiração, vulto e conferência de postos';
      rel('R4').efeito='O relato e o vulto são contemporâneos. A lista de chegadas, sozinha, não localiza ninguém durante o apagão.';
      rel('R2').t='Água, rotina e dias de visita';
      rel('R2').efeito='Compare os dias de uso com os dias de visita. Essa diferença não identifica quem estava na casa.';
      rel('R5').t='O nome e o documento';
      rel('R5').efeito='O documento vincula um nome à casa. Para situar uma pessoa na noite, procure uma fonte de presença.';
      rel('R8').t='Impacto e conferência dos bens';
      rel('R8').efeito=vid==='v08'
        ? 'A conferência das 22h10 anotou a ausência do segundo envelope. As duas anotações vêm da mesma vistoria. Ainda é preciso verificar a autorização para a retirada.'
        : 'O tranco pode explicar a parada do relógio. A conferência das 22h10 informa o que falta. Para atribuir a retirada, procure o trajeto.';
      rel('R10').t='Documento, consumo e mudança de rotina';
      rel('R10').efeito='Os registros permitem estimar uma mudança há '+p.cinco.campos.find(x=>x.id==='duracao').resposta.toLowerCase()+'. Eles não datam a primeira noite de uma pessoa específica.';
      const curta=!!h('H8').canonica;
      for (const a of Object.values(s)) if (a && ['H8','H9'].includes(a.hipotese)) {
        a.hipotese=curta?'H8':'H9';
        a.derruba=(a.derruba||[]).map(id=>curta&&id==='H8'?'H9':id).filter(id=>id!==a.hipotese);
      }
      const periodo=['F09','F13','F14','F33','F35'];
      Object.assign(h(curta?'H8':'H9'),{apoia:periodo,enfraquece:[],d:'Compare a primeira mudança de consumo com os registros datados e os dias de visita.'});
      Object.assign(h(curta?'H9':'H8'),{apoia:['F01','F02','F03','F12'],enfraquece:['F13','F35'],d:'Sinais de rotina sugerem uso da casa. Confronte a estimativa com a data dos registros.'});
      // O motivo é uma hipótese de leitura. A confirmação só vem no desfecho.
      p.perceber.campos.find(x=>x.id==='motivo').rotulo='Que motivo é mais compatível com o conjunto de indícios?';
      p.cinco.campos.find(x=>x.id==='marco').rotulo='Que acontecimento coincide com a mudança?';
      if (vid==='v01') {
        mudar(p.perceber,'motivo','Há sinais de apoio. O motivo continua sem confirmação.','Que motivo os registros permitem afirmar?');
        p.perceber.revelacao='A caderneta documenta o apoio. A promessa só é conhecida depois, no relato de encerramento. '+p.perceber.revelacao;
      }
    }
    observadores(f,vid);
    if(vid){
      for(const id of ['F06','F07','F10','F11','F22','F34'])if(!s.sete.centrais.includes(id))s.sete.centrais.push(id);
      if(!s.corpo.centrais.includes('F26'))s.corpo.centrais.push('F26');
      if(!s.corpo.centrais.includes('F10'))s.corpo.centrais.push('F10');
      p.apagao.pergunta='Que percurso é compatível com os relatos do apagão e as marcas encontradas depois?';
      p.apagao.campos.find(x=>x.id==='movimento').rotulo='Que deslocamento os registros ajudam a reconstituir?';
      f.F21.t='Conferência dos postos e da rouparia';
    }
    p.cinco.pergunta='Há quanto tempo os registros apontam uma mudança regular no uso da casa?';
    for (const pergunta of Object.values(p)) for (const campo of pergunta.campos) opcoes(campo);
    return c;
  }

  const FONTE = {
    F01:'Copa', F02:'Vistoria da casa', F03:'Despensa', F04:'Escada', F05:'Piso do corredor',
    F06:'Relato da sala', F07:'Relato da janela', F08:'Áudio da secretária', F09:'Arquivo de documentos',
    F10:'Vestígios no piso', F11:'Exame do acesso', F12:'Cadeira', F13:'Hidrômetro', F14:'Boiler', F15:'Rede da rua',
    F16:'Quadro da casa', F17:'Caixa de passagem', F18:'Vistoria da água', F19:'Higrômetro', F20:'Móvel da sala',
    F21:'Controle de presença', F22:'Posição anterior', F23:'Escada', F24:'Piso do corredor', F25:'Cronologia',
    F26:'Relógio de corda', F27:'Registro de reinício', F28:'Arquivo pessoal', F29:'Aviso de chegada',
    F30:'Vistoria do acesso', F31:'Conferência dos bens', F32:'Conferência dos bens', F33:'Agenda de visitas',
    F34:'Vistoria do cômodo', F35:'Arquivo datado', F36:'Vestígios no piso'
  };
  function origem(id,c) {
    const v=c?.variacao?.id;
    if (v==='v08' && ['F09','F35'].includes(id)) return 'Protocolo do cartório';
    if (v && id==='F20') return 'Exame da cena';
    if (v && id==='F21') return 'Chamada e controle da rouparia';
    if (v && id==='F06') return 'Escuta no escuro';
    if (v && id==='F07') return 'Testemunho em contraluz';
    if (v && id==='F09') return c.fragmentos.F09.t;
    if (v && id==='F14') return 'Registro de uso';
    if (v && id==='F35') return c.fragmentos.F35.t;
    return FONTE[id] || 'Registro da casa';
  }
  // O arquivo de fechamento abre para todos na decisão. As versões de uma
  // peça têm o mesmo id de origem no Mercado, no recibo e na cópia coletiva.
  const pares = {
    sete:      [['F21'],['F06','F07']],
    cinco:     [['F13'],['F09','F14','F33','F35']],
    apagao:    [['F06','F07'],['F10','F20','F21','F22','F36']],
    nome:      [['F09'],['F08','F27']],
    corpo:     [['F20'],['F07','F10','F32']],
    perceber:  [['F35'],['F09','F11','F14','F34']]
  };
  const arquivo = {
    sete:     ['F01','F02','F06','F07','F10','F11','F13','F19','F21','F22','F34'],
    cinco:    ['F02','F03','F09','F13','F14','F33','F35'],
    apagao:   ['F06','F07','F10','F15','F16','F20','F21','F22','F24','F25'],
    nome:     ['F08','F09','F13','F27','F28','F35'],
    corpo:    ['F04','F06','F07','F10','F12','F19','F20','F26','F32'],
    perceber: ['F09','F11','F13','F14','F33','F34','F35']
  };
  const objetivos = {
    sete:'Confronte a presença de quem estava nos postos com uma observação do mesmo intervalo.',
    cinco:'Relacione a mudança de consumo a outro registro da rotina.',
    apagao:'Confronte uma observação durante o apagão com um registro de posição ou deslocamento.',
    nome:'Relacione a origem do som ao documento que identifica a pessoa.',
    corpo:'Confronte a vistoria do objeto com outro registro da cena.',
    perceber:'Confronte o registro de quem cuidava da casa com outra fonte de acesso, de uso ou de identidade.'
  };
  function objetivo(id,c){
    if(c.variacao && id==='sete')return 'Cite três registros. Compare os postos ocupados com um relato do mesmo instante no apagão. Para identificar o cômodo em uso, confira a etiqueta da rouparia na vistoria.';
    if(c.variacao && id==='corpo')return 'Confronte o exame da cena com uma segunda verificação do objeto ou do que mudou.';
    if(c.variacao && id==='apagao')return 'Confronte uma observação feita no escuro com vestígios da passagem ou do seu destino.';
    if(c.variacao && id==='perceber')return 'Relacione o registro pessoal a outra pista sobre o vínculo, o acesso ou a rotina. O vínculo não prova a intenção.';
    if(!c.variacao && id==='corpo')return 'Distinga o que a estrutura explica do que indica atividade humana.';
    if(!c.variacao && id==='perceber')return 'Compare a verificação que ficou pendente com um sinal de uso ou acesso.';
    return objetivos[id]||'';
  }
  function registros(id,c){return (arquivo[id]||[]).filter(x=>c.fragmentos[x]);}
  // Somente as combinações que dizem respeito ao campo principal recebem
  // o bônus. Uma pista verdadeira sobre outro cômodo não serve de corroboração.
  const provaDeConhecimento={
    v01:['F09','F14','F34'],v02:['F09','F11','F34'],v03:['F09','F11','F14','F34'],
    v04:['F09','F11','F14'],v05:['F09','F14','F34'],v06:['F09','F14'],
    v07:['F09','F11','F34'],v08:['F11','F14','F34'],v09:['F09','F14'],
    v10:['F09','F11','F14','F34'],v11:['F09','F11','F14'],v12:['F09','F11','F14','F34'],
    v13:['F09','F14'],v14:['F09','F14'],v15:['F09','F14','F34']
  };
  function paresCaso(id,c){
    const v=c.variacao.id;
    if(id==='apagao')return [['F06','F07'],['F10','F20','F22','F36']];
    if(id==='corpo'){
      const apoio=['F32'];
      if(v==='v01')apoio.push('F26');
      if(['v04','v08','v09','v10','v11','v14','v15'].includes(v))apoio.push('F10');
      return [['F20'],apoio];
    }
    if(id==='perceber')return [['F35'],provaDeConhecimento[v]||['F34']];
    if(id==='cinco'){
      const apoio=['F14','F33'];
      if(['v01','v03','v05','v08','v09','v10','v11'].includes(v))apoio.push('F09');
      if(['v01','v03','v05','v08','v11','v12','v14'].includes(v))apoio.push('F35');
      return [['F13'],apoio];
    }
    return pares[id];
  }
  function minimoFontes(id,c){return id==='sete'&&c.variacao?3:2;}
  function respostaSustentavel(id,c,respostas){
    const p=c.partidas[id];
    const campos=minimoFontes(id,c)===3?['localizacao','contagemReal']:[p.principal];
    return campos.every(k=>corresponde(respostas[k],p.campos.find(x=>x.id===k)?.resposta));
  }
  function confronto(id,c,citados){
    if(!Array.isArray(citados)||citados.length<2||citados.length>3||!Object.hasOwn(pares,id))return false;
    const usadas=citados.filter(x=>c.fragmentos[x]);
    // As pegadas vistas às 23h05 não datam a passagem. A vistoria situa o
    // quarto em uso, a chamada situa o grupo e a testemunha observa o excedente.
    if(minimoFontes(id,c)===3){
      return usadas.includes('F34') && usadas.includes('F21') &&
        (usadas.includes('F06') || usadas.includes('F07'));
    }
    let [primeira,segunda]=c.variacao?paresCaso(id,c):pares[id];
    if(!c.variacao){
      if(id==='sete'||id==='apagao'){ // O vulto das 21h52 não situa ninguém no apagão.
        primeira=['F06'];segunda=id==='sete'?['F21']:['F10','F21','F22','F36'];
      }
      if(id==='corpo'){primeira=['F18','F19'];segunda=['F04','F06','F07','F12','F20'];}
    }
    return usadas.some(a=>primeira.includes(a)&&usadas.some(b=>segunda.includes(b)&&origem(a,c)!==origem(b,c)));
  }
  let ultima='', final=null;
  function iniciar(modo,id,pessoa,rodada) {
    if (!g.MosaicoCaso || !rodada || !id) return;
    const chave = [modo,id,pessoa,rodada].join('|');
    if (ultima===chave) return;
    g.MosaicoCaso.iniciar({modo,id,variante:id,pessoa:pessoa||'local',rodada:String(rodada)});
    ultima=chave;
    final=null;
  }
  function botao() {
    return g.MosaicoCaso && ultima ? '<button type="button" class="btn btn-frio btn-ghost" onclick="window.MosaicoCaso.abrir()">Caderno de provas</button>' : '';
  }
  function fecho() {
    if (!ultima || !g.MosaicoCaso) return '';
    if (!final) final=g.MosaicoCaso.fecharPartida();
    if(!final?.parecer)return '';
    const estado={sustentado:'Parecer sustentado',rever:'Rever a conclusão',hipotese:'Hipótese em aberto',limite:'Limite demonstrado',pendente:'Conclusão suspensa'};
    const texto=String(final.parecer).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
    return '<div class="quote"><b>Caderno de provas · '+(estado[final.estado]||'Parecer')+'</b><p>'+texto+'</p></div>';
  }
  g.CriteriosCasa={preparar,corresponde,origem,objetivo,registros,minimoFontes,respostaSustentavel,confronto,iniciar,botao,fecho};
})(window);
