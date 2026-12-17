/* Studio Dragon Games · MOSAICO · Caderno de provas · 2026-12
   Toda decisão é local ao participante. IDs de origem acompanham transcrições.
   Somente os vereditos assinados podem render mérito. Sem dependência de rede. */
(function (w) {
  'use strict';
  const livro = {
  "id": "costa",
  "cor": "#f3ca83",
  "modos": {
    "mesa": {
      "nome": "Inventário",
      "banco": "casa",
      "vistas": [
        "Moldura",
        "Contraluz",
        "Clarões",
        "Ensaio"
      ],
      "gestos": [
        "Gire a peça e examine a marca no registro da casa.",
        "Ouça de onde a testemunha observou a cena.",
        "Confira a sequência antes de atribuir uma presença.",
        "Compare duas posições na reconstituição."
      ],
      "minimo": null,
      "tardia": [
        4,
        8,
        13
      ]
    },
    "noite": {
      "nome": "Reunião da noite",
      "banco": "casa",
      "vistas": [
        "Moldura",
        "Contraluz",
        "Clarões",
        "Ensaio"
      ],
      "gestos": [
        "Gire a peça e examine a marca no registro da casa.",
        "Ouça de onde a testemunha observou a cena.",
        "Confira a sequência antes de atribuir uma presença.",
        "Compare duas posições na reconstituição."
      ],
      "minimo": null,
      "tardia": [
        4,
        8,
        13
      ]
    },
    "solo": {
      "nome": "Diligência individual",
      "banco": "casa",
      "vistas": [
        "Moldura",
        "Contraluz",
        "Clarões",
        "Ensaio"
      ],
      "gestos": [
        "Gire a peça e examine a marca no registro da casa.",
        "Ouça de onde a testemunha observou a cena.",
        "Confira a sequência antes de atribuir uma presença.",
        "Compare duas posições na reconstituição."
      ],
      "minimo": null,
      "tardia": [
        4,
        8,
        13
      ]
    },
    "impostor": {
      "nome": "A casa e o relógio",
      "banco": "imp",
      "vistas": [
        "Moldura",
        "Contraluz",
        "Clarões",
        "Ensaio"
      ],
      "gestos": [
        "Gire a peça e examine a marca no registro da casa.",
        "Ouça de onde a testemunha observou a cena.",
        "Confira a sequência antes de atribuir uma presença.",
        "Compare duas posições na reconstituição."
      ],
      "minimo": [
        1,
        5,
        2,
        3,
        5,
        3,
        5,
        5,
        5,
        6,
        6,
        6,
        5,
        5,
        6
      ],
      "tardia": [
        4,
        8,
        13
      ]
    }
  },
  "bancos": {
    "casa": [
      [
        "Quem entrou pela frente?",
        "O porteiro conferiu os convites. Na cozinha ficaram sete xícaras e, no balcão, um maço de canhotos.",
        "Entraram seis convidados. A equipe já estava na casa.",
        "Entraram cinco convidados e um integrante da equipe.",
        "Há seis canhotos de convite rasgados na entrada. Os crachás do serviço ficam em outra caixa.",
        "«Conferi seis convites, um por pessoa. O pessoal da casa já tinha posto a mesa.»",
        "O turno da equipe começou antes da primeira das seis chegadas anotadas no portão.",
        "Ao separar as vias do porteiro das cópias da cozinha, sobram seis convites usados, um por nome.",
        "Entraram sete convidados. Dois usaram o mesmo convite."
      ],
      [
        "Qual horário a louça permite recuperar?",
        "Na ficha da copa, uma gota cobriu o nome da tarefa ao lado das 17h. Havia louça e café no balcão.",
        "A lavagem da última leva de louça.",
        "O serviço da última rodada de café.",
        "Ao lado da hora lê-se «fim da lavagem». As bases estão molhadas em graus diferentes.",
        "«Recolhi a louça em duas viagens. Olhei o relógio quando terminei de lavar a segunda leva.»",
        "A ficha recebe uma hora por turno, no fim da lavagem. Os pedidos de café ficam sem horário.",
        "Lavar no fim do turno duas peças usadas com horas de diferença deixa as duas pingando juntas.",
        "O preparo da primeira rodada de café."
      ],
      [
        "Por onde passou o sapato com barro?",
        "Uma pegada cruza a soleira da passagem lateral. A porta foi consertada e o chão, lavado.",
        "Do jardim para dentro, depois da limpeza.",
        "Da casa para o jardim, depois da limpeza.",
        "A ponta da sola aponta para dentro. O barro recobre os riscos deixados pelo rodo.",
        "«Quando guardei o rodo, a soleira estava limpa. Depois vi as marcas sumirem à medida que entravam na casa.»",
        "Primeiro veio o conserto, depois a lavagem. Só então a chuva amoleceu a terra do jardim.",
        "Entrar do jardim com as solas úmidas reproduz a sequência observada, da marca cheia às manchas cada vez menores.",
        "Do jardim para dentro, durante o conserto."
      ],
      [
        "Quando houve consumo de água?",
        "O livro prevê visitas em dois dias da semana. A conta inclui água quente e fria.",
        "Também houve consumo nos intervalos entre as visitas.",
        "O consumo coincidiu com os dois turnos de visita.",
        "As fotos do medidor mostram avanço entre a saída de uma visita e a véspera da seguinte.",
        "«Anotei o medidor nas duas manhãs em que o portão ficou fechado. Na segunda, a leitura tinha subido.»",
        "O aquecedor registrou fluxo de água em dois dias fora dos turnos de visita.",
        "Descontar do total os litros medidos durante as visitas ainda deixa uma diferença positiva.",
        "O consumo se concentrou no primeiro turno de visita."
      ],
      [
        "Qual semana abre a nova rotina de compras?",
        "O livro de mantimentos foi dividido em três semanas. A estrela assinala a semana de referência, há cerca de {tempo}.",
        "A semana assinalada com a estrela.",
        "A semana anterior à da estrela.",
        "A mancha cobre as datas diárias. O cabeçalho da semana e o novo total continuam legíveis.",
        "«Foi na semana que marquei com uma estrela. Juntei os pedidos antes de passar a limpo.»",
        "O primeiro total maior é o da semana de referência. Os pedidos foram somados no fechamento semanal.",
        "Tanto iniciar o acréscimo no primeiro dia quanto no último permite reproduzir o total registrado naquela semana.",
        "A semana seguinte à da estrela."
      ],
      [
        "Qual era a origem do áudio?",
        "Ao voltar a luz, ouviu-se um nome perto do telefone. O aparelho inclui uma secretária, um viva-voz e um interfone.",
        "Uma gravação armazenada na secretária.",
        "Uma ligação recebida no viva-voz.",
        "A fita guardada no aparelho contém a voz, inclusive um pequeno soluço antes do nome.",
        "«Ouvi o clique da máquina e, pelo alto-falante, o mesmo soluço que eu já conhecia daquela fita.»",
        "O registro telefônico aponta a última chamada antes do apagão. À volta da luz consta o reinício do aparelho.",
        "Com a linha desconectada, religar o aparelho faz soar o mesmo soluço seguido do nome.",
        "Uma chamada vinda do interfone."
      ],
      [
        "O que se pode marcar na planta do salão?",
        "O croqui da lareira traz uma cruz e a palavra «respiração». A legenda se perdeu.",
        "A posição de quem ouviu o som durante o apagão.",
        "A posição de quem respirava atrás do anteparo.",
        "A cruz está do lado da poltrona, de onde o anteparo encobre a outra face da lareira.",
        "«Desenhei a cruz onde eu estava. Parecia respiração, mas o som tanto podia vir do canto como do corredor.»",
        "A cruz foi traçada ao refazer o trajeto de quem depôs. A busca pela origem do som veio depois.",
        "Na posição marcada, uma respiração atrás do anteparo e outra no corredor parecem igualmente próximas.",
        "A posição de quem respirava na entrada do corredor."
      ],
      [
        "Que período a anotação cobre?",
        "A folha de diligência cita uma passagem pelo corredor. O apagão durou das 21h29 às 21h31.",
        "Um avistamento às 21h52, depois da volta da luz.",
        "Uma vigília das 21h29 às 21h52, sem interrupção.",
        "A anotação «21h52» está na coluna de passagem. Os campos de início e fim de vigília estão vazios.",
        "«Olhei o relógio quando a pessoa passou. Eram 21h52. Eu acabara de chegar ao corredor.»",
        "Entre a volta da luz e a única observação registrada decorreram 21 minutos.",
        "É possível sair do corredor, voltar por outro caminho e ainda passar pelo ponto indicado às 21h52.",
        "Uma passagem às 21h31, anotada na folha às 21h52."
      ],
      [
        "A quem se refere o nome na fita?",
        "O nome ouvido na secretária eletrônica não aparece entre os convocados. Um trecho da fala está abafado.",
        "A alguém citado numa lembrança da casa.",
        "A quem deixou a mensagem na secretária.",
        "Na etiqueta da fita lê-se «Recordações da casa». Antes do nome ouve-se «Lembra de quando…».",
        "«Reconheci a voz. Era de outra pessoa, contando uma história antiga daqui e perguntando se eu me lembrava daquele nome.»",
        "Na sequência gravada, a pessoa se apresenta, recorda um episódio da casa e só depois menciona o nome em questão.",
        "Ao reduzir a velocidade, distinguem-se a saudação a outra pessoa e, antes do nome, a frase «naquele verão aqui na casa».",
        "A quem a mensagem foi dirigida na abertura."
      ],
      [
        "Quantas pessoas viram a maçaneta?",
        "O livro de ronda e uma folha avulsa descrevem o mesmo risco no metal.",
        "Houve uma observação direta e um repasse.",
        "Houve duas observações em rondas distintas.",
        "O livro traz um desenho assinado «vi na porta». A folha avulsa cita o número dessa página.",
        "«Eu vi o risco e desenhei no livro. Quem preencheu a outra folha ficou na mesa, lendo por cima do meu ombro.»",
        "A folha foi concluída antes que seu autor deixasse a mesa para a primeira ronda. A vistoria do colega já havia terminado.",
        "Ao cobrir o desenho feito diante da porta, o autor da folha avulsa já não consegue indicar em que lado fica o risco.",
        "Houve dois repasses de um relato anônimo."
      ],
      [
        "Quando o copo tocou o móvel?",
        "Um anel no tampo chama a atenção da equipe que arrumou a cama e encerou o móvel.",
        "Depois da saída da equipe de limpeza.",
        "Durante a aplicação da cera pela equipe.",
        "O anel rompe a película já endurecida da cera nova. O centro também está encerado.",
        "«Guardei os copos e saí com a equipe. A cera ainda estava mole e o tampo estava liso.»",
        "A equipe saiu minutos após a aplicação. A cera leva mais de uma hora para formar a película que o anel rompeu.",
        "Apoiar o copo na cera fresca forma uma borda grossa. Só a cera endurecida reproduz a fratura fina do anel.",
        "Antes de a equipe começar a encerar."
      ],
      [
        "Quem podia notar a duplicação de compras?",
        "Um pedido foi dividido entre entregas. A administração e o entregador guardaram vias diferentes.",
        "A administração, ao comparar os totais do livro.",
        "O entregador, ao comparar os totais no recibo.",
        "A via do portão traz um volume e uma assinatura. O livro interno traz os totais antigos e novos.",
        "«Eu só via o número do pacote. Deixava tudo na soleira e a administração somava os pedidos da semana.»",
        "A administração fechava o total após a última entrega. Cada recibo externo cobria uma única remessa.",
        "Com os recibos de uma rota, duas semanas de totais diferentes parecem iguais. O livro completo revela a duplicação.",
        "Ambos, ao conferir o resumo semanal na entrega."
      ],
      [
        "Que registro acompanhou a entrega?",
        "O arquivo de compras da casa reúne fichas de entrega, pedidos de favor e recibos de dívida. Recupere o documento ligado aos mantimentos.",
        "Uma ficha com a relação de itens e o recebimento.",
        "Um recibo com o valor da dívida e a quitação.",
        "Na ficha constam os itens e a assinatura de recebimento. O espaço para a finalidade ficou em branco.",
        "«Vi passar a sacola de uma mão para a outra. Quando cheguei, a conversa já tinha acabado.»",
        "A anotação foi feita depois da entrega. O livro começa naquele dia, sem registro do acordo anterior.",
        "Preencher a ficha para um favor, uma promessa ou uma dívida produz os mesmos itens e a mesma assinatura.",
        "Um pedido com o nome e o compromisso de entrega."
      ],
      [
        "Que detalhe da pegada ajuda a separar os dois pares?",
        "Há dois pares de sapatos para confronto e uma impressão parcial junto à passagem.",
        "Um defeito de uso que ainda precisa ser recuperado.",
        "A diferença de tamanho visível no contorno da sola.",
        "As duas solas têm a mesma medida e desenho. A área do calcanhar, onde uma delas tem um corte, está borrada.",
        "«Vendi os dois pares. Mesmo número, mesmo modelo. Depois consertei o salto de um deles.»",
        "O catálogo registra dois pares idênticos na venda. O reparo em um calcanhar antecede a noite da reunião.",
        "Sobrepor as impressões faz coincidir as bordas e os sulcos. A diferença fica na área perdida da marca original.",
        "A diferença de modelo visível nos sulcos da sola."
      ],
      [
        "Qual vestígio veio depois da última visita?",
        "O inventário reúne uma gravação, um lacre de papel no quarto de serviço e uma ficha da equipe de limpeza. Qual registro permite revisar a ocupação do cômodo?",
        "A ruptura do lacre de uso do quarto.",
        "A gravação que cita uma pessoa pelo nome.",
        "No fim da visita, a equipe colou uma tira entre a cama feita e a cabeceira. Uma dobra do lençol usado atravessa a tira rasgada. Não há nome na roupa.",
        "«Terminamos a limpeza antes de fechar a visita. Na manhã seguinte a cama estava desfeita e a tira rompida. Não vi quem dormiu ali.»",
        "A gravação antecede a visita. A limpeza terminou com a cama lacrada. Na vistoria seguinte, o lacre estava rompido e a cama desfeita.",
        "Na réplica, limpar o quarto e sair conserva o lacre posto ao final da visita. Usar os lençóis rompe a tira, qualquer que seja o ocupante.",
        "A passagem da equipe de limpeza pelo quarto."
      ]
    ],
    "imp": [
      [
        "O que o vigia viu da lancha?",
        "Três clarões iluminaram a janela. O vigia fez um esboço a cada clarão.",
        "Um vulto no primeiro e no terceiro, sem traços do rosto.",
        "Um vulto nos dois primeiros, de perfil no segundo.",
        "Na folha, dois contornos sem feições ladeiam um quadro em branco.",
        "“No primeiro clarão e no último vi um contorno. No do meio, a água cobriu o vidro. Não distingui rostos.”",
        "O clarão do meio coincidiu com a passagem de uma onda diante da lancha.",
        "Na posição do vigia, o contraluz deixa visível a cabeça, mas apaga as feições.",
        "Um vulto nos dois últimos, sem traços do rosto."
      ],
      [
        "Quantas observações chegaram ao plantão?",
        "No rádio e no livro de serviço aparece a mesma frase sobre a janela.",
        "Uma observação transmitida e depois copiada no livro.",
        "Uma observação escrita e depois lida pelo rádio.",
        "A frase consta no campo de mensagens recebidas, com o indicativo do farol.",
        "“Eu estava na cabine sem janelas. Anotei o que ouvi do faroleiro.”",
        "O áudio começa às 21h04. A página só foi aberta às 21h06.",
        "Da mesa do livro, mesmo com a porta aberta, a parede encobre a janela vigiada.",
        "Duas observações simultâneas de postos diferentes."
      ],
      [
        "A luz marca a saída de quem vigiava?",
        "No ensaio, um assistente leva uma lanterna até a porta e depois sai pelo corredor.",
        "A luz ficou junto à porta depois da saída.",
        "A luz apagou junto à porta antes da saída.",
        "A foto tirada após a saída mostra a lanterna acesa no apoio.",
        "“Ouvi a porta bater e ainda via o mesmo círculo de luz na parede.”",
        "O sensor da saída disparou aos 18 s. O ponto fixo sumiu aos 26 s.",
        "A base cabe no apoio. Ali a lanterna acesa reproduz o círculo mesmo com o corredor vazio.",
        "A luz acompanhou o assistente pelo corredor."
      ],
      [
        "Quem pode ter usado o casaco no ensaio?",
        "Duas pessoas cruzaram o corredor em momentos diferentes. O casaco de uma delas apareceu no vidro.",
        "Ambas tiveram acesso ao casaco antes das travessias.",
        "Só a dona teve acesso ao casaco antes das travessias.",
        "O cabide fica no vestíbulo comum, fora dos armários individuais.",
        "“As duas ficaram perto do cabide. Pelo vidro, só distingui a gola.”",
        "O casaco foi pendurado antes da entrada das duas e recolhido após a última passagem.",
        "As duas alcançam o cabide pela entrada comum e a gola cobre o queixo de ambas.",
        "Só a visitante teve acesso ao casaco antes das travessias."
      ],
      [
        "Quais mangas reproduzem o clarão?",
        "O ensaio compara três peças da casa com a faixa clara vista junto ao relógio.",
        "A de linho e a de algodão.",
        "A de algodão e a de lã.",
        "As amostras de linho e algodão têm o mesmo brilho na foto. A lã ficou escura.",
        "“A lã sumiu contra a parede. Das outras duas, não distingui nem a costura.”",
        "O vídeo mostra faixas claras na primeira e na última provas. A lã entrou na segunda.",
        "Repetido o clarão, só a manga de lã se confunde com o fundo escuro.",
        "A de lã e a de linho."
      ],
      [
        "De onde a voz podia ser ouvida?",
        "No ensaio, um ouvinte fica atrás da divisória. A mesma frase é dita em três postos.",
        "Do corredor e da escada.",
        "Da escada e do pátio.",
        "A fresta dá para o corredor, ao pé da escada. Uma porta maciça separa o pátio.",
        "“Ouvi duas frases inteiras. Na vez de quem estava lá fora, só ouvi o vento.”",
        "A gravação contém falas aos 5 e 15 s. O turno do pátio foi aos 10 s.",
        "Com a porta fechada, a voz do pátio se perde. A frase chega com volume semelhante dos dois postos internos.",
        "Do pátio e do corredor."
      ],
      [
        "Quando se chega ao relógio a passo?",
        "O ensaio começa no posto ao primeiro sinal. O segundo soa 12 s depois. Use o ritmo da planta.",
        "Um segundo depois do segundo sinal.",
        "Um segundo antes do segundo sinal.",
        "A planta divide o trajeto em dois trechos consecutivos de 8 s e 5 s.",
        "“Ao segundo sinal ainda me faltava um passo de um segundo.”",
        "A partida ocorreu aos 40 s do ensaio. O sensor de chegada marcou 53 s.",
        "Em três caminhadas no ritmo indicado, o cronômetro marcou 13 s.",
        "No instante exato do segundo sinal."
      ],
      [
        "Que rota o selo permite descartar?",
        "Os três acessos da sala têm uma porta. O vigia fez uma vistoria antes da passagem e outra depois.",
        "A passagem pelo jardim, na portinhola.",
        "A passagem pelo corredor, na porta dupla.",
        "A fita numerada une a portinhola ao batente. As duas fotos mostram as mesmas fibras intactas.",
        "“Conferi a fita na portinhola nas duas vistorias. Estava inteira.”",
        "As leituras do selo intacto na portinhola ocorreram aos 20 e 40 s. A passagem foi aos 32 s.",
        "Abrir a portinhola rasga a fita de teste. Pela escada ou pelo corredor chega-se à sala sem tocá-la.",
        "A passagem pela escada, na porta de serviço."
      ],
      [
        "Dá tempo de chegar antes do clarão?",
        "Um assistente parte ao ouvir a voz. O clarão revela uma manga no destino aos 72 s. Compare os tempos a passo.",
        "Faltariam dez segundos de caminhada.",
        "Sobrariam seis segundos de espera.",
        "O mapa marca 16 s entre os pontos. A fita de áudio traz a deixa aos 66 s.",
        "“Saí quando o contador mostrou 66. No clarão eu ainda estava longe da porta.”",
        "A voz soa aos 66 s. O percurso previsto termina aos 82 s.",
        "Na repetição sincronizada com a gravação, o assistente chega dez segundos depois do clarão.",
        "Faltariam seis segundos de caminhada."
      ],
      [
        "Que documento acompanhava a fala?",
        "Ao ver o adendo, a Acompanhante disse “{fala}”. Ela deixou um objeto junto à pasta. Qual registro veio com ele?",
        "{origemBio}",
        "Uma lista de convocados da reunião.",
        "{objeto}",
        "“Eu estava ao lado da pasta. Lembro deste detalhe. {objeto}”",
        "A fotografia feita antes de recolher as listas de presença e as escalas já registra o objeto. {objeto}",
        "Ao reconstruir a mesa, as marcas do objeto se alinham com a área reservada aos papéis pessoais. {objeto}",
        "Uma cópia da escala de serviço."
      ],
      [
        "Qual pergunta provocou a pausa?",
        "A entrevista alternou entre assuntos da casa. A ata registra oito segundos de silêncio.",
        "A pergunta sobre o uso futuro do quarto.",
        "A pergunta sobre o horário do apagão.",
        "O traço que marca a pausa fica sob a linha “Quem vai morar aqui?”.",
        "“Ela já me respondera sobre a luz. Quando perguntei onde ia dormir, baixou os olhos.”",
        "O apagão foi discutido às 9h10, a moradia às 9h12 e a chave às 9h15. A pausa começou às 9h12.",
        "Sincronizando o áudio com os lábios do entrevistador, o silêncio segue a palavra “quarto”.",
        "A pergunta sobre a entrega da chave."
      ],
      [
        "O que a tinta permite comparar?",
        "Duas linhas azuis foram escritas durante o ensaio. A equipe recolheu três canetas numeradas.",
        "As duas linhas são compatíveis com as canetas 1 e 3.",
        "As duas linhas são compatíveis com as canetas 1 e 2.",
        "As amostras das duas linhas e das canetas ímpares têm o mesmo tom. A outra é violeta.",
        "“Só a segunda deixou um risco roxo ao lado das linhas azuis.”",
        "No vídeo, a troca de cor ocorre na segunda das três amostras, feitas em ordem numérica.",
        "Em papel igual, a caneta 2 destoa das duas linhas. As demais reproduzem o azul.",
        "As duas linhas são compatíveis com as canetas 2 e 3."
      ],
      [
        "A distração abriu tempo para a passagem?",
        "No ensaio, um ruído faz a guarda desviar o olhar. Uma pessoa cruza o corredor.",
        "A travessia começou e terminou durante o desvio.",
        "A travessia começou antes e terminou durante o desvio.",
        "Na sequência de fotos, a guarda já olha para fora quando surge o primeiro pé e continua assim na saída.",
        "“Quando me virei o corredor estava vazio. Voltei a olhar depois de ouvir a porta fechar.”",
        "A guarda desviou o olhar dos 31 aos 39 s. Os sensores da passagem marcaram 33 e 38 s.",
        "Repetindo os sinais gravados, sobram dois segundos antes da entrada e um após a saída.",
        "A travessia começou durante e terminou após o desvio."
      ],
      [
        "Qual foi a última posição observada?",
        "A escala, o depoimento e a foto de uma ronda mencionam três pontos. Interessa a última visão antes do apagão.",
        "O patamar da escada.",
        "A porta do posto.",
        "Na última chapa antes do escuro, o distintivo aparece junto ao corrimão do patamar.",
        "“Vi a pessoa deixar o corredor e parar no alto dos degraus. A luz caiu em seguida.”",
        "A escala indica o posto às 20h. Às 20h04 houve a visão no corredor e às 20h05 a foto na escada.",
        "Do ângulo da última foto, só no patamar o distintivo fica alinhado com a curva do corrimão.",
        "A entrada do corredor."
      ],
      [
        "Como registrar a decisão sobre o quarto?",
        "A reunião precisa tratar da moradia e da responsabilidade pelo relógio. A secretaria confere o procedimento combinado.",
        "Votar o uso do quarto em separado da questão do relógio.",
        "Votar o uso do quarto junto com a questão do relógio.",
        "A ordem do dia reserva uma cédula à moradia e outra ao relógio, ambas para hoje.",
        "“Combinamos duas votações hoje. A do quarto poderia vir primeiro.”",
        "A pauta prevê decisão sobre o quarto às 18h e abertura do debate sobre o relógio às 19h.",
        "No ensaio da secretaria, a ata aceita fechar a votação da moradia com a do relógio ainda em aberto.",
        "Adiar a votação do quarto até a decisão sobre o relógio."
      ]
    ]
  },
  "variantes": {
    "v01": {
      "tempo": "cinco meses"
    },
    "v02": {
      "tempo": "três meses"
    },
    "v03": {
      "tempo": "sete semanas"
    },
    "v04": {
      "tempo": "dois meses"
    },
    "v05": {
      "tempo": "quatro meses"
    },
    "v06": {
      "tempo": "cinco meses"
    },
    "v07": {
      "tempo": "três semanas"
    },
    "v08": {
      "tempo": "dez dias"
    },
    "v09": {
      "tempo": "um ano e meio"
    },
    "v10": {
      "tempo": "seis semanas"
    },
    "v11": {
      "tempo": "doze dias"
    },
    "v12": {
      "tempo": "dois meses"
    },
    "v13": {
      "tempo": "duas semanas"
    },
    "v14": {
      "tempo": "seis semanas"
    },
    "v15": {
      "tempo": "nove dias"
    },
    "base": {
      "tempo": "cinco meses"
    }
  },
  "bio": {
    "guardia": {
      "fala": "Então ele assinou.",
      "alcance": "A surpresa é compatível com quem temia perder a moradia.",
      "objeto": "A cuidadora guardava o uniforme junto ao papel sobre moradia.",
      "origemBio": "Um papel sobre moradia."
    },
    "explosiva": {
      "fala": "Cadê a outra folha?",
      "alcance": "A pergunta indica uma busca por reconhecimento.",
      "objeto": "Na pasta familiar, uma primeira folha numerada e um campo de filiação em branco.",
      "origemBio": "Uma folha de filiação."
    },
    "ardilosa": {
      "fala": "Está assinado. Isso vale.",
      "alcance": "Há interesse em negociar o valor da renúncia.",
      "objeto": "Na pasta de contas há uma minuta do incorporador.",
      "origemBio": "Uma minuta do incorporador."
    },
    "quieta": {
      "fala": "É a letra dele.",
      "alcance": "O reconhecimento da letra é uma declaração pessoal.",
      "objeto": "O caderno da afilhada traz desenhos do quarto e escrita antiga.",
      "origemBio": "Um caderno da afilhada."
    }
  },
  "diligencias": {
    "casa": {
      "1": [
        [
          "Virar os crachás",
          "Os crachás da equipe trazem a marca da entrada de serviço, anterior à abertura do portão. Há seis etiquetas de visitante na urna.",
          "Conferir a louça",
          "Sete xícaras, uma com batom. A anotação “sétima visita” veio de uma suposição na mesma ficha, sem conferência de entrada."
        ],
        [
          "Ouvir quem serviu o café",
          "“Eu já servia a equipe quando a porta da frente abriu. Levei um cartão de mesa para cada convidado. Foram seis.”",
          "Ouvir a telefonista",
          "“Disseram que eram sete.” A ligação era do mesmo porteiro, que naquele momento falava das xícaras."
        ],
        [
          "Cruzar a escala da cozinha",
          "O ponto já registrava a equipe completa. Depois, o contador da porta avançou seis unidades, todas de entrada.",
          "Consultar o total diário",
          "O resumo soma seis passagens e uma reentrada. A classificação veio do mesmo livro, sem separar o retorno."
        ],
        [
          "Testar o contador da porta",
          "Na réplica, cada abertura gera um pulso. Os seis pulsos da entrada principal correspondem aos seis cartões individuais. A equipe entrou pelos fundos.",
          "Reproduzir o café",
          "Com a mesma louça, servir uma pessoa duas vezes também deixa sete xícaras usadas. O ensaio não mede entradas."
        ]
      ],
      "15": [
        [
          "Examinar o criado-mudo",
          "A base de um copo rompe a camada de cera já seca. A cera estava fresca quando a visita terminou.",
          "Contar xícaras",
          "Há sete, uma com batom. A marca reaparece na foto da véspera e não situa ninguém no quarto."
        ],
        [
          "Ouvir a rouparia",
          "“Entreguei roupa de cama antes da saída dos visitantes. Na manhã seguinte recebi de volta os lençóis usados.”",
          "Perguntar na portaria",
          "Dois funcionários negam entradas. Ambos citam a mesma observação do porteiro, de costas para o jardim."
        ],
        [
          "Consultar o ramal do quarto",
          "O sensor do chuveiro registrou fluxo no quarto depois da visita. O teste de manutenção terminou antes da saída.",
          "Somar o consumo mensal",
          "A curva sobe todos os dias. O resumo inclui a caldeira automática e um vazamento em outro ramal."
        ],
        [
          "Testar a passagem do jardim",
          "A entrada lateral reproduz o contato que o sensor interno registrou depois da visita. A própria porta principal ficou fechada.",
          "Escutar o degrau",
          "O rangido se repete com a madeira úmida mesmo sem carga. Ouvi-lo não identifica uma passagem."
        ]
      ]
    },
    "imp": {
      "1": [
        [
          "Ampliar a chapa da lancha",
          "Dois borrões à altura da cabeça, um em cada borda da sequência. Na imagem central há espuma.",
          "Comparar o casaco",
          "A mesma gola nas duas pontas sugere continuidade. A tomada intermediária só mostra água e não exclui uma troca."
        ],
        [
          "Perguntar ao timoneiro",
          "“Vi a sombra duas vezes, no início e no fim. No meio abaixei a cabeça por causa da onda.”",
          "Ouvir a cabine",
          "O operador confirma três aparições. O rádio reproduziu duas vezes o último recado do vigia."
        ],
        [
          "Sincronizar o sensor de ondas",
          "O registro de altura cobre a linha da janela só no clarão central. Os detectores nas pontas indicam sombra, sem detalhes.",
          "Somar a duração dos clarões",
          "O total inclui o segundo clarão, durante o qual a água cobriu a janela."
        ],
        [
          "Mudar o ponto de observação",
          "Na posição da câmera auxiliar, a onda cobre o segundo clarão. No primeiro e no último só se distinguem contornos.",
          "Repetir com o mesmo ator",
          "Um único ator reproduz os esboços. A troca entre duas pessoas com o mesmo casaco também."
        ]
      ]
    }
  }
};
  const cor = livro.cor;
  const rotas = ['Material','Testemunhal','Lógica','Experimental'];
  const fonte = ['Vestígio','Depoimento','Cronologia','Reconstituição'];
  const deriva = ['Ampliação da imagem','Caderno do plantão','Relatório de turno','Parecer da oficina'];
  const funcoes = ['Investigador','Cético','Arquivista','Cronista','Decisor'];
  const dicas = ['Qual pista pode mudar sua decisão?', 'O que derrubaria sua primeira ideia?', 'A segunda fonte é independente?', 'Separe o horário do fato da hora em que ele foi conhecido.', 'Que frase você conseguiria defender agora?'];
  const escape = t=> String(t??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const hash = t=>Array.from(String(t)).reduce((n,c)=>Math.imul(n^c.charCodeAt(0),16777619)>>>0,2166136261);
  const misturar = (a,key)=>a.map((x,i)=>({x,h:hash(key+'-'+i+'-'+key)})).sort((a,b)=>a.h-b.h).map(o=>o.x);
  const memoria = Object.create(null);
  let ctx, k, arquivo, ficha, menu, casa, dialog, root, etapa, face, acesso2D, origemFoco, bloqueio=false, tmp=false;
  let mao=null, painel=0, anterior, status='', inicioX, temporizador;
  function ler(chave) {
    try {return (tmp && memoria[chave]) || JSON.parse(w.localStorage.getItem(chave)) || memoria[chave];} catch {tmp=true;return memoria[chave];}
  }
  function guardar(chave,valor) {
    memoria[chave]=valor;
    try {w.localStorage.setItem(chave,JSON.stringify(valor));} catch {tmp=true;}
  }
  function salvar(){guardar(k,arquivo);}
  function chaveTurno(o){return JSON.stringify([String(o.rodada||o.id),String(o.pessoa||'local')]);}
  function iniciar(o) {
    if (!o || !Object.hasOwn(livro.modos,o.modo)||!o.id) return;
    const novo='mosaico:provas:1:'+livro.id+':'+JSON.stringify([o.modo,String(o.id),String(o.variante||''),String(o.pessoa||'local')]);
    const turno=chaveTurno(o);
    if(ctx && novo===k && turno===chaveTurno(ctx)){ctx=o;return resumo();}
    sair();k=novo;ctx=o;
    casa=livro.modos[o.modo];menu=livro.bancos[casa.banco];
    arquivo=ler(k);
    if(!arquivo || !Array.isArray(arquivo.historico))arquivo={historico:[],seq:0,pares:[],funcao:0};
    if(!arquivo.atual || turno!==arquivo.atual.turno) nova();
    else {ficha=arquivo.atual;ficha.turno=turno;salvar();}
    anterior=o.modo==='noite'&&o.anterior?.parecer ? o.anterior:null;
    return resumo();
  }
  function nova() {
    ficha=arquivo.atual={turno:chaveTurno(ctx),indice:arquivo.seq%menu.length,leads:[],rascunho:null,decisao:null,confianca:'',fim:false,desvios:0,par:[],operacoes:[],papel:arquivo.funcao};
    face=0;status='';painel=0;mao=null;salvar();
  }
  function dados(){
    const v=livro.variantes[String(ctx.variante)]||{};
    const tags=Object.assign({peso:ctx.peso,atraso:ctx.atraso,margem:60-Number(ctx.atraso||0)},v,livro.bio?.[ctx.personalidade]||{});
    const preencher=x=>String(x).replace(/\{(\w+)\}/g,(_,ch)=>tags[ch]??'—');
    const card=menu[ficha.indice].map(preencher);
    const ramos=livro.diligencias[casa.banco]?.[ficha.indice+1]?.map(d=>d.map(preencher));
    return {ramos,q:card[0],fato:card[1],teses:[card[2],card[3],card[8]],obs:card.slice(4,8)};
  }
  function origens(){return [...new Set(ficha.leads.map(l=>l.origem))];}
  function pontosLivres(){return Math.max(0,(casa.tardia?.includes(ficha.indice)?4:3)-ficha.operacoes.length);}
  function chave(i){return (ficha.indice+1)+'·'+['M','T','L','E'][i%4]+(i>=4?'2':'');}
  function tituloFonte(i){return i<4?fonte[i]:dados().ramos[i-4][0];}
  function resumo(){
    if(!ficha) return {estado:'aberto',parecer:'',pontos:0,origens:[],rota:'',confianca:''};
    const card=dados(),o=origens(),assinado=ficha.decisao!=null;
    const valido=assinado && ficha.decisao===0 && ficha.par.length===2 && ficha.par.every(i=>o.includes(i)) && ficha.par[0]!==ficha.par[1];
    const estado=!assinado?'aberto':!valido&&ficha.decisao!==0?'rever':valido?'sustentado':'hipotese';
    return {estado,parecer:assinado?card.teses[ficha.decisao]:'',pontos:valido?3:0,origens:o.map(chave),rota:rotas[o[0]]||'',confianca:ficha.confianca,
      pergunta:card.q,partida:ficha.indice+1,perfil:funcoes[ficha.papel],desvios:ficha.desvios,acoes:ficha.operacoes.length,
      hipotese:ficha.rascunho==null?'':card.teses[ficha.rascunho],revisao:assinado&&ficha.rascunho!==null&&ficha.decisao!==ficha.rascunho,
      par:ficha.par.map(chave),inedito:!!ficha.inedito};
  }
  function gravarAta() {
    if(ficha.fim || ficha.decisao==null)return;
    const r=resumo(), par=ficha.par.slice().sort().join('/');
    if(r.pontos===3 && !arquivo.pares.includes(par)){ficha.inedito=true;arquivo.pares.push(par);}
    ficha.fim=true;
    const entry={...resumo(),fontes:ficha.leads.map(l=>({chave:chave(l.origem),titulo:l.eco?'Pista inconclusiva':tituloFonte(l.origem),nota:l.texto})),caminho:ficha.operacoes.slice(),hora:Date.now()};
    arquivo.historico.push(entry);arquivo.historico=arquivo.historico.slice(-30);arquivo.seq++;salvar();
  }
  function fecharPartida(){
    if(!ctx)return resumo();
    if(ficha.decisao!=null)gravarAta();
    sair();return resumo();
  }
  function lancar(i,eco=false) {
    if(ficha.fim||!pontosLivres()||!Number.isInteger(i)||i<0||i>7)return;
    if(i>=4 && (eco||!dados().ramos||!origens().includes(i-4)))return;
    const o=origens(),card=dados();
    if(eco && (!o.includes(i)||ficha.leads.some(l=>l.eco&&l.origem===i)))return;
    if(!eco && o.includes(i))return;
    const texto=eco ? (card.ramos?.[i][3] || [
      'A ampliação usa o mesmo negativo. O recorte deixa de fora as bordas que permitiriam conferir o contexto.',
      'A outra voz parece confirmar o fato. Ao conferir os horários, descobre-se que ela ouviu o primeiro relato no rádio.',
      'O total do relatório coincide com o primeiro registro. A planilha apenas importou a mesma linha.',
      'O laudo reproduz o resultado anterior. A oficina não repetiu o ensaio com outro controle.'
    ][i]) : i>=4 ? card.ramos[i-4][1] : card.obs[i];
    ficha.leads.push({origem:i,eco,texto});
    ficha.operacoes.push((eco?'via ':'')+chave(i));
    if(eco)ficha.desvios++;
    status=eco?(pontosLivres()?'Essa pista não acrescenta uma origem.':'Consultas esgotadas. Confira as origens antes de assinar.'):'';
    etapa='campo';painel=1;mao=null;delete ficha.minuta;salvar();
  }
  function redigir(i){
    if(ficha.fim||!ficha.leads.length||![0,1,2].includes(i))return;
    if(ficha.rascunho===null){ficha.rascunho=i;etapa='campo';painel=1;}
    else {mao=ficha.minuta=i;etapa='ata';}
    salvar();
  }
  function assinar() {
    if(ficha.fim || mao===null || !ficha.confianca || !ficha.par.length || bloqueio)return;
    bloqueio=true;ficha.decisao=mao;gravarAta();etapa='fim';bloqueio=false;
  }
  function marcos(){
    if(typeof ctx.capitulo!=='function')return 0;
    return Math.max(0,Number(casa.minimo?.[ficha.indice]||0)-Number(ctx.capitulo()||0));
  }
  function bot(acao,t,classe='',des=false){return '<button type="button" data-a="'+acao+'" class="'+classe+'" '+(des?'disabled':'')+'>'+t+'</button>';}
  function inf(t){return '<p class="mi">'+escape(t)+'</p>';}
  function bloco(t){return '<p class="paper">'+escape(t)+'</p>';}
  function abas(){
    return '<nav>'+[['campo','Pistas'],['ata','Parecer'],['arquivo','Histórico']].map(([id,t])=>bot(id,t,(etapa===id||(etapa==='fim'&&id==='ata'))?'ativo':'',id==='ata'&&ficha.rascunho==null)).join('')+'</nav>';
  }
  function relatorio(x){
    const nomes={aberto:'Em aberto',rever:'Rever conclusão',hipotese:'Hipótese sem confronto',sustentado:'Conclusão sustentada'};
    return '<div class="label">'+nomes[x.estado]+' · '+x.pontos+'/3</div>'+bloco(x.parecer)+inf([x.perfil,x.rota,x.confianca,x.par?.length?'Fontes citadas '+x.par.join(' + '):''].filter(Boolean).join(' · '));
  }
  function opcoes(card){
    return '<div class="stack">'+misturar([0,1,2],k+'|'+arquivo.seq).map(i=>bot('t'+i,escape(card.teses[i]),mao===i?'ativo':'')).join('')+'</div>';
  }
  function historico(){
    return '<h2>Memória do caso</h2>'+inf('Neste aparelho · '+arquivo.seq+' pareceres · '+arquivo.pares.length+' pares de rotas distintos.' )+
    (!arquivo.historico.length?bloco('Seu primeiro parecer ficará aqui. Você pode consultar os anteriores sem gastar uma ação.'):
    arquivo.historico.slice().reverse().map(x=>'<details><summary>'+escape(x.partida+' · '+x.pergunta)+'</summary>'+relatorio(x)+
    inf('Primeira leitura · '+x.hipotese)+inf((x.revisao?'Revisão · ':'')+x.acoes+' ações · '+x.desvios+' desvios')+x.fontes.map(l=>bloco(l.chave+' · '+(l.titulo?l.titulo+' · ':'')+l.nota)).join('')+'</details>').join(''))+
    bot('campo','Voltar à pergunta','prim');
  }
  function modelo(){
    const i=face, tipo=casa.banco==='casa'&&ficha.indice===0?'convites':livro.id;
    const rot=acesso2D?0:i*-90;
    const vistas=[0,1,2,3].map(j=>'<div class="lado l'+j+(i===j?' atual':'')+'" aria-hidden="true"><b>'+(tipo==='convites'?['Canhotos','Portaria','Escala','Conferência'][j]:casa.vistas[j])+'</b><div class="arte '+tipo+' a'+j+'"><i></i><i></i><i></i><i></i></div><small>'+('0'+(j+1))+' / 04</small></div>').join('');
    const v3='<div class="scene '+(acesso2D?'plano':'')+'"><div class="obj" style="--graus:'+rot+'deg;--lado:'+i+'">'+vistas+'</div></div>';
    const olhou=origens().includes(i);
    return '<div class="insp"><div class="vistas">'+bot('prev','‹','flecha')+v3+bot('next','›','flecha')+'</div>'+
      '<div class="stack">'+bot('plano',acesso2D?'Girar em 3D':'Vistas em 2D','alt')+
      '<div class="label">'+fonte[i]+'</div>'+
      '<p>'+escape(tipo==='convites'?['Inspecione os canhotos do portão.','Pergunte a quem conferiu os convites.','Compare as chegadas com o turno da equipe.','Separe os originais das cópias da cozinha.'][i]:casa.gestos[i])+'</p>'+bot('p'+i,olhou?'Ver fonte '+chave(i):'Consultar · 1 ação','prim',!olhou&&!pontosLivres())+'</div></div>'+
      '<div class="pills">'+rotas.map((t,j)=>bot('f'+j,(origens().includes(j)?'✓ ':'')+t,i===j?'ativo':'')).join('')+'</div>';
  }
  // Uma só origem. Mudar o ângulo, remover a capa ou voltar na linha do tempo
  // nunca conta como outra testemunha. O texto dá a mesma leitura na vista 2D.
  function bancada(){
    const n=ficha.indice, b=casa.banco, dadosCaso=livro.variantes[ctx.variante]||{};
    if(!origens().some(i=>i===0||i===3))return '';
    let tit='',rot=[],vis=[],tipo=livro.id;
    if(b==='imp' && tipo==='costa' && n===0){
      tit='Esboços do vigia';rot=['1º clarão','2º clarão','3º clarão'];
      vis=['Contorno à esquerda, sem feições','Vidro encoberto pela onda','Contorno à direita, sem feições'];
    }else if(b==='casa' && n===0){
      tipo='convites';tit='Controle da entrada';rot=['Frente','Verso'];
      vis=['Três pares de canhotos','Caixa de crachás da equipe à parte'];
    }else if(tipo==='banco' && ((b==='manha' && n===3)||(b==='captura' && n===1)||(b==='imp' && n===1))){
      tit='Lacre e invólucro';rot=['Sob a dobra','Comparar a saída'];
      vis=['Removido · '+(b==='imp'?'ML-8842':dadosCaso.antigo),'Despachado · '+(b==='imp'?'ML-8847':dadosCaso.novo)];
    }else if(tipo==='eco' && n===4){
      tit='Mídias sem a capa';rot=['Pessoal','Distribuidor'];
      vis=['18 g · contatos separados',(18+Number(ctx.peso))+' g · ponte de cobre'];
    }else return '';
    const j=Math.min(ficha.pos||0,vis.length-1);
    return '<details class="bancada"><summary>Examinar · '+escape(tit)+'</summary><div class="label">'+tit+' · inspeção</div><div class="mesa"><div class="arte '+tipo+' a'+([0,2,1][j])+' vista'+j+'" aria-hidden="true"><i></i><i></i><i></i><i></i></div><strong>'+escape(vis[j])+'</strong></div><div class="pills">'+rot.map((r,i)=>bot('z'+i,r,i===j?'ativo':'')).join('')+'</div></details>';
  }
  function notas(){
    return ficha.leads.map(l=>'<div class="nota"><div class="label">'+chave(l.origem)+' · '+(l.eco?'Pista inconclusiva':escape(tituloFonte(l.origem)))+'</div><p>'+escape(l.texto)+'</p></div>').join('');
  }
  function desenhar(mantem=false){
    if(!root||!dialog||!dialog.open||!ctx)return;
    const c=dados(),o=origens(),livres=pontosLivres(),f=ficha;
    const contador=()=>'<div class="row"><strong>'+livres+' '+(livres===1?'ação restante':'ações restantes')+'</strong>'+(livres&&!painel?bot('notas','Anotações ('+f.leads.length+')','alt'):'')+'</div>';
    const papel=()=>'<details class="papel"><summary>'+funcoes[f.papel]+' · mudar papel</summary><div class="pills">'+funcoes.map((s,i)=>bot('r'+i,s,i===f.papel?'ativo':'')).join('')+'</div>'+inf(dicas[f.papel])+'</details>';
    if(f.fim && etapa!=='arquivo' && etapa!=='nova')etapa='fim';
    let body='',intro='';
    if(etapa==='arquivo')body=historico();
    else if(marcos()>0 && !f.fim){
      body='<h2>Registro ainda lacrado</h2>'+bloco('Esta pergunta depende do capítulo '+casa.minimo[f.indice]+'. Volte ao caderno quando a cena acontecer.')+bot('x','Voltar ao jogo','prim');
    }else if(etapa==='fim'){
      const x=resumo();
      body='<h2>'+escape(c.q)+'</h2>'+relatorio(x)+
      (x.estado==='sustentado'?bloco(x.revisao?'Você reviu a primeira leitura. A ata conserva as duas versões.':'O par citado sustenta esta leitura.')+
        (f.inedito?inf('Novo par de rotas registrado no caderno.'):''):
        bloco(x.estado==='hipotese'?'A afirmação é compatível com o caso. Para sustentá-la faltou citar uma segunda origem independente.':'O confronto permite registrar o seguinte. '+c.teses[0])+
        inf(x.estado==='hipotese'?x.desvios?'O segundo documento repassou sua hipótese. Os dois registros têm a mesma origem e contam uma vez.':'Tente conferir a fonte por outro caminho na próxima investigação.':'A primeira interpretação precisa de revisão. '+ (c.obs.find((_,i)=>!o.includes(i)) || 'Confira as fontes.')))+
      '<details><summary>Conferir as quatro vias</summary>'+c.obs.map((obs,i)=>bloco(fonte[i]+' · '+obs)).join('')+'</details>'+
      inf('A ata está salva. O placar principal do jogo continua separado.')+
      bot('x','Voltar ao jogo','prim')+bot('mais',arquivo.seq%15===0?'Reabrir a série':'Reabrir o caso com outra pergunta','sec');
    }else if(etapa==='nova'){
      body='<h2>Reabrir o mesmo caso?</h2>'+bloco('As provas anteriores ficam no histórico. A pergunta e o orçamento de ações mudam. A próxima ata substitui o parecer ativo para esta etapa.')+
        bot('iniciar','Investigar a próxima dúvida','prim')+bot('ata','Manter o parecer','sec');
    }else {
      intro='<div class="label">'+escape(casa.nome)+' · '+(f.indice+1)+'/15</div><h2>'+escape(c.q)+'</h2>'+bloco(c.fato);
      if(etapa==='ata'){
        intro='<h2>'+escape(c.q)+'</h2>';
        const citadas=f.par.length;
        body='<details><summary>Rever as anotações ('+f.leads.length+')</summary>'+notas()+'</details>'+
          '<h3>O que entra na ata?</h3>'+opcoes(c)+
          '<h3>Quais fontes sustentam a frase? · '+citadas+'/2</h3>'+
          '<div class="pills fontes">'+o.map(x=>bot('v'+x,(f.par.includes(x)?'✓ ':'')+chave(x)+' '+escape(tituloFonte(x)),f.par.includes(x)?'ativo':'')).join('')+'</div>'+
          (citadas<2?inf('Com uma única origem, a assinatura vale como hipótese.'):'')+
          '<div class="pills">'+['Com ressalva','Com segurança'].map((t,j)=>bot('c'+j,t,f.confianca===t?'ativo':'')).join('')+'</div>'+
          bot('assinar',citadas===1?'Assinar apenas como hipótese':'Assinar e encerrar esta dúvida','prim',mao==null||!f.confianca||!citadas)+bot('campo','Retomar investigação','sec');
      }else if(!o.length){
        if(anterior)body+='<details><summary>Despacho da manhã</summary>'+bloco(anterior.parecer)+'</details>';
        body+='<div class="row"><strong>Qual pista investigar?</strong><span class="label">'+livres+' ações</span></div>'+modelo()+papel();
      }else if(f.rascunho==null){
        body=notas()+'<h3>Qual é sua primeira hipótese?</h3>'+inf('Você pode mudar de ideia depois de conferir outra fonte.')+opcoes(c)+bancada();
      }else {
        intro='<div class="label">'+escape(casa.nome)+' · '+(f.indice+1)+'/15</div><h2>'+escape(c.q)+'</h2>';
        body=contador();
        if(!painel && livres)body+=modelo();
        else {
          if(o.length>1&&f.leads.length>2){
            const ult=f.leads.at(-1);
            body+='<div class="nota"><div class="label">'+chave(ult.origem)+' · '+(ult.eco?'Pista inconclusiva':escape(tituloFonte(ult.origem)))+'</div><p>'+escape(ult.texto)+'</p></div><details><summary>Rever todas as pistas ('+f.leads.length+')</summary>'+notas()+'</details>';
          }else body+=notas();
          if(livres){
            const i=o.filter(j=>j<4).at(-1);
            const isDup=f.leads.some(l=>l.eco&&l.origem===i);
            const r=c.ramos?.[i];
            const acts=[];
            if(r&&!o.includes(i+4))acts.push(bot('p'+(i+4),escape(r[0])+' · 1 ação'));
            if(!isDup&&(o.length>=2||livres>1))acts.push(bot('e'+i,escape(r?.[2]||deriva[i])+' · 1 ação'));
            body+='<div class="stack">'+misturar(acts,k+f.indice+o.length).join('')+'</div>'+bot('outra','Explorar outra via','prim');
          }else body+=inf('As consultas terminaram. Você ainda pode rever as provas e assinar.');

        }
        body+=bot('ata','Redigir parecer',!livres?'prim':'sec')+bancada();
        if(typeof ctx.maquete==='function' && (!ctx.liberada || ctx.liberada()))body+=bot('maquete','Explorar a maquete do jogo','sec');
        body+='<details><summary>Minha hipótese · '+funcoes[f.papel]+'</summary>'+bloco(c.teses[f.rascunho])+inf(dicas[f.papel])+bloco(c.fato)+'</details>';
      }
    }
    const oldScroll=root.querySelector('main').scrollTop;
    const aberto=root.querySelector('.bancada[open]')!==null;
    const selecao=root.querySelector('.papel[open]')!==null;
    const old=root.querySelector('main');
    old.dataset.tela=etapa==='campo'&&o.length===0?'inicio':etapa;
    old.innerHTML=abas()+intro+(status?'<p aria-live="polite" class="aviso">'+escape(status)+'</p>':'')+body+(tmp?inf('Armazenamento indisponível. Histórico apenas nesta tela.'):'');
    if(aberto&&root.querySelector('.bancada'))root.querySelector('.bancada').open=true;
    if(selecao&&root.querySelector('.papel'))root.querySelector('.papel').open=true;
    old.scrollTop=mantem?oldScroll:0;
    root.querySelectorAll('.pills button, .stack button[data-a^="t"],nav button').forEach(b=>b.setAttribute('aria-pressed',String(b.classList.contains('ativo'))));
    const btn=root.querySelector('.flecha');if(btn){btn.setAttribute('aria-label','Vista anterior');root.querySelectorAll('.flecha')[1]?.setAttribute('aria-label','Próxima vista');}
  }
  function agir(a){
    if(!ctx||!a)return;
    const i=Number(a.slice(1)),op=a[0];
    status='';
    if(a==='x')return sair();
    if(a==='maquete'&&typeof ctx.maquete==='function'&&(!ctx.liberada||ctx.liberada())){sair();ctx.maquete();return;}
    if(a==='arquivo'||a==='campo'||a==='ata'){etapa=a;if(a==='ata'&&ficha.rascunho===null)etapa='campo';}
    else if(a==='mais'&&ficha.fim){etapa='nova';}
    else if(a==='iniciar'&&ficha.fim){nova();etapa='campo';}
    else if(!ficha.fim && !marcos()){
      if(a==='assinar')assinar();
      else if(a==='notas')painel=1-painel;
      else if(a==='plano')acesso2D=!acesso2D;
      else if(a==='outra'){painel=0;for(let j=1;j<=4;j++)if(!origens().includes((face+j)%4)){face=(face+j)%4;break;}}
      else if(a==='prev'||a==='next'){face=(face+(a==='prev'?3:1))%4;}
      else if(Number.isInteger(i)){
        if(op==='r' && funcoes[i] && !ficha.leads.length){ficha.papel=arquivo.funcao=i;salvar();}
        if(op==='f' && i>=0&&i<=3)face=i;
        if(op==='z'&&i>=0&&i<=2){ficha.pos=i;salvar();}
        if(op==='p'){if(origens().includes(i))painel=1;else lancar(i);}
        if(op==='e')lancar(i,true);
        if(op==='t')redigir(i);
        if(op==='v' && origens().includes(i)){const p=ficha.par;if(p.includes(i))p.splice(p.indexOf(i),1);else{if(p.length===2)p.shift();p.push(i);}salvar();}
        if(op==='c' && [0,1].includes(i)){ficha.confianca=['Com ressalva','Com segurança'][i];salvar();}
      }
    }
    const anteriorGrau=root.querySelector('.obj')?.style.getPropertyValue('--graus');
    desenhar(etapa==='ata'&&/^[ctv]\d$/.test(a) || /^[rfz]\d$|^(prev|next|plano)$/.test(a));
    const obj=root.querySelector('.obj');
    if(obj && anteriorGrau && !acesso2D && !w.matchMedia?.('(prefers-reduced-motion: reduce)').matches){
      const n=Number.parseInt(anteriorGrau,10),alvo=Number.parseInt(obj.style.getPropertyValue('--graus'),10);
      const delta=((alvo-n+540)%360)-180;
      if(delta)obj.animate?.([{transform:'rotateY('+n+'deg)'},{transform:'rotateY('+(n+delta)+'deg)'}],{duration:380,easing:'ease-out'});
    }
  }
  function sair(){
    clearInterval(temporizador);
    if(dialog?.open){if(dialog.close)dialog.close();else dialog.removeAttribute('open');}
    if(origemFoco?.isConnected)origemFoco.focus?.({preventScroll:true});
    origemFoco=null;
  }
  function abrir(){
    if(!ctx)return false;
    const d=w.document;
    if(!root){
      const host=d.createElement('div');host.id='mosaico-caderno';root=host.attachShadow({mode:'open'});
      root.innerHTML='<style>'+css+'</style><dialog aria-label="Caderno de provas"><header><div><span>MOSAICO</span><b>Caderno de provas</b></div>'+bot('x','Fechar','alt')+'</header><main></main></dialog>';
      dialog=root.querySelector('dialog');
      root.addEventListener('click',e=>{
        const b=e.target.closest('button');
        if(!b||b.disabled)return;
        e.stopPropagation();
        const a=b.dataset.a;
        agir(a);
        if(e.isTrusted&&e.detail===0&&dialog.open){
          const item=root.querySelector('button[data-a="'+a+'"]:not(:disabled)') || root.querySelector('main h2');
          if(item){if(item.tagName==='H2')item.tabIndex=-1;item.focus({preventScroll:false});}
        }
      });
      root.addEventListener('keydown',e=>{if(e.key==='Escape')sair();e.stopPropagation();});
      dialog.addEventListener('cancel',sair);
      dialog.addEventListener('click',e=>{if(e.target===dialog)sair();});
      root.addEventListener('pointerdown',e=>{inicioX=e.target.closest('.scene')?e.clientX:null;});
      root.addEventListener('pointerup',e=>{if(inicioX!=null&&Math.abs(e.clientX-inicioX)>25)agir(e.clientX<inicioX?'next':'prev');inicioX=null;});
    }
    if(!dialog.open){
      const pai=d.fullscreenElement||d.body;
      if(root.host.parentNode!==pai)pai.appendChild(root.host);
      etapa=ficha.fim?'fim':'campo';face=0;painel=ficha.leads.length?1:0;mao=ficha.minuta??null;status='';origemFoco=d.activeElement;
      if(dialog.showModal)dialog.showModal();else {dialog.setAttribute('open','');dialog.style.zIndex='2147483647';dialog.style.boxShadow='0 0 0 100vmax #040b13d9';}
      if(typeof ctx.capitulo==='function'){
        let m=marcos();
        temporizador=setInterval(()=>{if(!dialog.open){clearInterval(temporizador);return;}if(m!==marcos()){m=marcos();desenhar();}},800);
      }
    }
    desenhar();return true;
  }
  const css=":host{all:initial;--oro:#f3ca83;--ink:#0f1e29;--edge:#435967;--txt:#f5f1e8;--mut:#bfd0d9}\n*{box-sizing:border-box}\ndialog{padding:0;position:fixed;inset:0;margin:auto;width:min(620px,96vw);max-width:none;max-height:94vh;max-height:94dvh;overflow:hidden;background:linear-gradient(145deg,#172e3a,#0c1620 64%);color:var(--txt);border:1px solid #667e85;border-radius:20px;box-shadow:0 28px 94px #000a;font:16px/1.4 system-ui,sans-serif;color-scheme:dark;text-align:left}\ndialog[open]{display:flex;flex-direction:column}\ndialog::backdrop{background:#040b13d9;backdrop-filter:blur(5px)}\nheader,.row,.vistas,nav,.pills,.insp{display:flex;align-items:center;gap:8px}\nheader,.row{justify-content:space-between}\nheader{padding:13px 20px;background:linear-gradient(125deg,#1e3947,#172732);border-bottom:1px solid var(--edge)}\nheader b,header span{display:block}header b{font:600 22px Georgia,serif}header span,.label{color:var(--oro);text-transform:uppercase;font-weight:750;font-size:12px;letter-spacing:1.4px}\nmain{overflow:auto;overscroll-behavior:contain;padding:14px 20px max(22px,env(safe-area-inset-bottom));scrollbar-width:thin}\nnav{margin:0 0 15px;border-bottom:1px solid var(--edge);padding-bottom:11px}\nbutton,summary{font:600 15px/1.35 system-ui,sans-serif;cursor:pointer;color:inherit;min-height:44px;padding:10px 13px;touch-action:manipulation}\nbutton{border:1px solid #536d7c;box-shadow:0 3px #081521;background:linear-gradient(#2c4657,#1d3444);border-radius:11px;text-align:center;overflow-wrap:anywhere}\nbutton:focus-visible,summary:focus-visible{outline:3px solid var(--oro);outline-offset:2px}\nbutton:not(:disabled):hover{border-color:var(--oro);filter:brightness(1.08)}\nbutton:not(:disabled):active{transform:translateY(2px);box-shadow:none}\nbutton:disabled{opacity:.46;cursor:default}nav button,.pills button{flex:1;padding:7px;font-size:14px}\nnav button,.alt{background:transparent;box-shadow:none}\n.ativo{background:#0c1924;border-color:var(--oro);color:var(--oro);box-shadow:inset 0 -3px var(--oro)}\n.prim,.sec{width:100%;margin:6px 0}.prim{background:var(--oro);color:#12202b;border-color:#fffc;box-shadow:0 3px #08131d;font-weight:800}\nh2{font:600 clamp(22px,4.3vw,29px)/1.12 Georgia,serif;margin:7px 0 13px;text-wrap:balance}\nh3{font-size:16px;margin:15px 0 7px}.mi{color:var(--mut);font-size:14px}p{margin:8px 0 12px;overflow-wrap:anywhere}\n.paper,.aviso,.nota{border-left:3px solid var(--oro);background:#fff1;padding:12px 14px;border-radius:0 10px 10px 0;margin-bottom:12px}\n.aviso{background:#12272a;color:#c5f5e7;border-color:#81d5b8;font-size:14px}\n.nota p{margin-bottom:0}.row{margin:10px 0}.stack{display:grid;gap:8px;flex:1}.stack button:not(.prim){text-align:left}.pills{flex-wrap:wrap;margin:12px 0}.pills button{flex:1 0 auto}\ndetails{margin:9px 0;border-bottom:1px solid var(--edge)}summary{padding-left:0}\n.vistas{justify-content:center;gap:0;isolation:isolate}.flecha{min-width:44px;font:28px/1 Georgia,serif;padding:7px;z-index:2}\n.scene{--tam:150px;--z:75px;width:202px;height:220px;display:grid;place-items:center;perspective:660px;touch-action:pan-y;user-select:none;position:relative}\n.obj{width:var(--tam);height:var(--tam);position:relative;transform-style:preserve-3d;transform:rotateY(var(--graus));}\n.lado{position:absolute;inset:0;transform:rotateY(var(--ang)) translateZ(var(--z));backface-visibility:hidden;background:linear-gradient(140deg,#425969,#0e2131);border:1px solid #9fb5b9;border-radius:9px;box-shadow:inset 0 0 26px #0004;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:10px;text-align:center}\n.l0{--ang:0deg}.l1{--ang:90deg}.l2{--ang:180deg}.l3{--ang:270deg}\n.lado small{font:11px ui-monospace,monospace;letter-spacing:2px;color:#f4e7c7}\n.lado b{font:600 14px Georgia,serif}.plano .lado{display:none;transform:none}.plano .lado.atual{display:flex}\n.arte{width:97px;height:75px;position:relative;border:3px solid #0f1d26;box-shadow:0 5px 8px #0006,inset 0 0 8px #0008;background:#123144}\n.arte i{display:block;position:absolute}\n.costa{background:linear-gradient(140deg,#a6c1cb,#345a70 60%,#192d3c);border:5px ridge #b68a59}\n.costa i:nth-child(1){width:4px;left:47%;inset-block:0;background:#c29268;z-index:1}\n.costa i:nth-child(2){height:4px;top:39%;inset-inline:0;background:#c29268;z-index:1}\n.costa i:nth-child(3){border-radius:100% 100% 8% 8%;bottom:0;left:23%;width:20px;height:32px;background:#1d3138;box-shadow:0 -13px 0 -3px #1d3138}\n.costa i:nth-child(4){width:50%;height:100%;right:0;background:linear-gradient(108deg,transparent 27%,#fff4 30%,transparent 52%)}\n.costa.a1 i:nth-child(3){left:50%}.costa.a2 i:nth-child(3){opacity:0}.costa.a3 i:nth-child(3){left:38%}\n.banco{border-radius:11px;background:repeating-linear-gradient(30deg,#88785b,#88785b 1px,#726348 2px,#726348 4px);border-color:#ceb589}\n.banco i:nth-child(1){inset:10px -3px auto;height:5px;background:repeating-linear-gradient(90deg,#564c43 0 2px,#e4cf9e 2px 4px)}\n.banco i:nth-child(2){left:29px;top:23px;background:#e8e4cc;width:45px;height:30px;transform:rotate(-4deg);border:1px solid #dec7a1}\n.banco i:nth-child(3){top:4px;left:14px;height:33px;width:9px;background:#cf6254;border:1px solid #ffb497;border-radius:3px;transform:rotate(15deg)}\n.banco i:nth-child(4){background:repeating-linear-gradient(90deg,#121c26 0 2px,transparent 2px 3px);left:35px;top:31px;width:31px;height:14px}\n.banco.a1 i:nth-child(3){transform:rotate(-35deg)}.banco.a2 i:nth-child(2){background:#b7c5bf}.banco.a3 i:nth-child(3){left:69px;background:#c67536}\n.eco{border-color:#92bfdc;border-radius:4px 4px 13px 4px;background:repeating-linear-gradient(90deg,#164768 0 8px,#338194 8px 9px)}\n.eco i:nth-child(1){left:32px;top:12px;width:25px;height:26px;background:#07151e;border:3px inset #4b585d;box-shadow:0 1px 4px #000}\n.eco i:nth-child(2){left:8px;right:8px;bottom:0;height:14px;background:repeating-linear-gradient(90deg,#ecb964 0 5px,#113049 5px 9px)}\n.eco i:nth-child(3){top:8px;left:8px;width:8px;height:8px;border-radius:50%;background:var(--oro);box-shadow:0 0 7px var(--oro)}\n.eco.a2 i:nth-child(4),.eco.a3 i:nth-child(4){bottom:10px;left:14px;width:13px;height:7px;border:2px solid #e1ebff;border-bottom:none}\n@media(max-width:560px){main{padding:10px 14px 20px}header{padding:9px 14px}header b{font-size:19px}.insp{flex-direction:column;gap:0}.scene{height:179px;--tam:139px;--z:69.5px}.insp .stack{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:4px}.insp .stack p{width:100%;margin:1px 0}.insp .alt{order:1}nav{margin-bottom:10px}.pills button{font-size:13px}.insp .label{order:0}.insp p{order:2}.insp .prim{order:3}.mi{margin:6px 0}.paper{padding:10px}}\n@media(max-height:460px){header{padding:4px 14px}header span{display:none}main{padding-block:6px}}\n\n.bancada{border:1px solid #607582;border-radius:14px;background:#152733;padding:14px 12px;margin-bottom:14px}\n.bancada .mesa{display:flex;align-items:center;gap:18px;justify-content:center;perspective:420px;margin-top:10px}\n.mesa .arte{flex:none;transform:rotateY(16deg) rotateX(8deg);box-shadow:4px 4px #06121a,6px 10px 12px #0005}\n.mesa .vista1{transform:rotateY(-15deg) rotateX(4deg)}\n.mesa .vista2{transform:rotateY(-26deg) rotateX(-3deg)}\n.mesa .banco.a2 i:nth-child(3){left:57px;transform:rotate(-18deg)}\n.bancada .pills{margin-bottom:0}\n.convites{background:linear-gradient(150deg,#483b31,#8f714e);border:2px solid #b1926e;border-radius:7px}\n.convites i{width:72px;height:29px;left:9px;top:22px;background:repeating-linear-gradient(90deg,#e6cca0 0 22px,#876641 22px 23px);border:2px solid #ffe5af;border-radius:3px;box-shadow:0 3px 4px #0006;transform:rotate(10deg)}\n.convites i:nth-child(2){transform:translateY(-8px) rotate(-12deg)}\n.convites i:nth-child(3){transform:translateY(9px) rotate(6deg)}\n.convites i:nth-child(4){width:16px;height:16px;top:30px;left:38px;background:radial-gradient(#cc7553,#993729);border-radius:50%;border:2px solid #c35c3e}\n.convites.a1 i:nth-child(3){transform:rotate(-28deg)}.convites.a2 i:nth-child(3){transform:rotate(0deg) translateY(16px)}.convites.a3 i:nth-child(2){transform:translateY(-18px)}\n.bancada{padding:0 13px}.bancada[open]{padding-bottom:10px}.bancada[open] .label{display:none}\n.pills button{white-space:normal;max-width:100%;overflow-wrap:anywhere}\n.stack,.insp,.insp .stack,.vistas{min-width:0}.stack{grid-template-columns:minmax(0,1fr)}\n.stack .prim{margin-block:3px}.pills.fontes{gap:6px}\n.papel{border:none;margin:3px 0}.papel summary{color:var(--mut);font-size:14px}\ndialog{max-width:calc(100vw - env(safe-area-inset-left) - env(safe-area-inset-right) - 12px);max-height:min(95dvh,calc(100dvh - env(safe-area-inset-top) - env(safe-area-inset-bottom) - 8px))}\n@media(max-width:560px){\n .pills{margin-block:7px}.insp .pills{display:grid;grid-template-columns:1fr 1fr;width:100%;gap:6px}.insp{gap:0}\n .insp .stack{width:100%}.scene{width:min(196px,54vw);height:165px;--tam:129px;--z:64.5px}\n .lado{gap:6px}.label{letter-spacing:1px;font-size:11px}\n .row{margin:7px 0}p{margin:5px 0 8px}.paper,.aviso,.nota{margin-bottom:8px}\n h3{margin:8px 0 6px}h2{font-size:22px;margin:6px 0 9px}nav{padding-bottom:7px;margin-bottom:9px}\n main{padding:10px 12px 14px}header{padding:7px 14px}\n .bancada .mesa{gap:9px;font-size:14px}.bancada .mesa strong{overflow-wrap:anywhere}\n}\n@media(max-height:480px) and (min-width:561px){\n header{padding:4px 16px}header span{display:none}main{padding-top:6px}nav{margin-bottom:6px;padding-bottom:4px}.scene{height:161px;--tam:130px;--z:65px}\n}\nsummary{list-style:none}summary::-webkit-details-marker{display:none}\nsummary:before{content:'›';display:inline-block;width:17px;color:var(--oro);font:bold 20px/1 Georgia}\ndetails[open]>summary:before{transform:rotate(90deg);transform-origin:28% 53%}\n@media(max-height:510px) and (min-width:700px){\n dialog{width:min(95vw,910px)}\n main[data-tela=inicio]{display:grid;grid-template-columns:minmax(0,1.04fr) minmax(0,1fr);gap:5px 19px;align-items:start;padding:7px 15px}\n main[data-tela=inicio] nav{grid-row:1;grid-column:1;margin:0}\n main[data-tela=inicio] .label,main[data-tela=inicio] h2,main[data-tela=inicio] .paper,main[data-tela=inicio] .papel{grid-column:1;margin:1px 0}\n main[data-tela=inicio] h2{font-size:21px}\n main[data-tela=inicio] .paper{padding:7px 10px;font-size:14px}\n main[data-tela=inicio] .row{grid-area:1/2;margin:0;align-self:center}\n main[data-tela=inicio] .insp{display:grid;grid-template-columns:1fr 1fr;grid-area:2/2/6/3;gap:6px}\n main[data-tela=inicio] .insp .vistas{grid-column:1;gap:0}\n main[data-tela=inicio] .scene{width:127px;--tam:104px;--z:52px;height:132px}\n main[data-tela=inicio] .lado{gap:2px}.lado .arte{transform:scale(.88)}\n main[data-tela=inicio] .flecha{min-width:34px;padding:2px}\n main[data-tela=inicio] .insp .stack{gap:4px}\n main[data-tela=inicio] .insp .stack p{margin:0;font-size:13px}\n main[data-tela=inicio] .insp .stack button{font-size:13px;padding:4px;margin:0}\n main[data-tela=inicio] .insp .label{display:none}\n main[data-tela=inicio] .insp .pills{grid-column:1/-1;gap:4px;margin:2px 0}\n main[data-tela=inicio] .insp .pills button{font-size:12px;padding:4px}\n}\n@media(max-width:360px), (max-height:690px) and (max-width:560px){\n header{padding:4px 10px}header span{display:none}header b{font-size:18px}\n main{padding:6px 10px 10px;font-size:14px}h2{font-size:19px;margin:6px 0}\n button{font-size:14px;padding:6px 8px}\n .paper,.aviso,.nota{padding:6px 8px}\n .row,.pills{margin:4px 0}.insp .stack p{font-size:13px}\n .scene{height:127px;--tam:102px;--z:51px}.lado{gap:1px}.lado .arte{transform:scale(.9)}\n main[data-tela=inicio] .insp .pills{display:flex;gap:4px}\n main[data-tela=inicio] .insp .pills button{padding:4px 3px;font-size:12px}\n}\n";
  w.MosaicoCaso=Object.freeze({iniciar,abrir,fecharPartida,resumo,fechar:sair});
})(window);
