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
        "Na copa ficaram sete xícaras. O porteiro recolheu um canhoto por visitante e separou os crachás da equipe.",
        "Entraram seis convidados. A equipe já estava na casa.",
        "Entraram seis convidados e depois chegou a equipe.",
        "Há seis canhotos distintos, cada um com o carimbo de entrada da noite.",
        "“Eu já servia chá aos funcionários antes de abrirem o portão aos convidados.”",
        "O contador manual do porteiro avançou seis vezes na lista de convocados. Nenhuma reentrada nessa coluna.",
        "Ao alinhar a foto da cozinha à do portão pelo relógio comum, a equipe aparece reunida antes da primeira chegada.",
        "Entraram sete convidados. A equipe já estava na casa."
      ],
      [
        "Qual tarefa terminou às 17h?",
        "Uma gota cobriu parte da linha das 17h na ficha da copa. A pessoa de plantão lavou a louça em duas levas e serviu chá em duas rodadas. Qual delas está na ficha?",
        "A lavagem da última leva.",
        "O serviço da última rodada.",
        "Sob a gota restou a palavra “última”. Cada tarefa tem um campo próprio.",
        "“Anotei a hora de encerrar a última leva. Agora já misturei o que fiz no balcão com o que fiz na pia.”",
        "Na ficha, a linha molhada fica entre duas tarefas do setor de lavagem. O serviço de chá usa outra página.",
        "Ao dobrar a folha pelas marcas antigas, a gota cai na coluna da pia. A coluna das bandejas fica do outro lado.",
        "A lavagem da primeira leva."
      ],
      [
        "Quando se rompeu a tira do acesso?",
        "A equipe usou duas fitas, uma azul e outra verde. Uma lacrou a caixa de ferramentas. A outra marcou {acesso}.",
        "A tira azul se rompeu depois da vistoria.",
        "A tira azul se rompeu durante a vistoria.",
        "A metade que sobrou no acesso tem fios azuis e um rasgo transversal.",
        "“Ao encerrar, deixei as duas fitas inteiras. Mais tarde achei uma rasgada no acesso. Não distingo essas cores.”",
        "O registro de saída inclui a checagem das duas fitas intactas. A primeira ruptura registrada no acesso é posterior.",
        "Só as fibras da amostra azul se ajustam ao fragmento preso no acesso.",
        "A tira verde se rompeu depois da vistoria."
      ],
      [
        "Quando houve consumo de água?",
        "A agenda do Morador prevê duas visitas na semana em análise. Recupere o intervalo da leitura extra.",
        "Na madrugada entre as visitas.",
        "Na madrugada de uma visita em curso.",
        "Duas fotos do mostrador, à 1h e às 2h da mesma data, registram avanço de dois litros.",
        "“Recebi as chaves de volta no fim da tarde. A visita seguinte só começou depois do amanhecer.”",
        "A faixa extra começa uma hora após a meia-noite. A leitura cresce antes das 2h.",
        "Ajustar as fichas de acesso ao relógio oficial deixa a madrugada inteira entre as visitas.",
        "Na tarde entre as visitas."
      ],
      [
        "Qual semana abre a série regular?",
        "A estrela marca a semana de referência. A equipe procura o início do trecho documentado de consumo regular de água. A primeira noite de ocupação segue incerta.",
        "A semana da estrela, com consumo regular.",
        "A semana anterior, com consumo regular.",
        "A primeira cinta da série preservada tem uma estrela perfurada na borda. Os números da frente sumiram.",
        "“No começo da série que me mostraram, a água corria todas as noites. Não vi as datas.”",
        "Os primeiros sete registros completos trazem avanços em noites consecutivas. A coluna do calendário foi arrancada.",
        "A marca lateral do rolo inicial coincide com o molde da estrela. O volume medido não aparece nesse recorte.",
        "A semana da estrela, com um único consumo isolado."
      ],
      [
        "Qual era a origem do áudio das 21h31?",
        "Uma voz disse um nome quando a luz voltou. A mesma caixa liga três aparelhos.",
        "Uma gravação armazenada na secretária.",
        "Uma ligação recebida no viva-voz.",
        "Na fita guardada na secretária há o mesmo nome e um estalo curto antes dele.",
        "“Ouvi essa sequência de voz e estalo quando conferi uma mensagem antiga.”",
        "A operadora registrou a última chamada antes do apagão. Não houve outra até as 22h.",
        "O teste do histórico da central confirma que o canal de chamadas externas não abriu no retorno da luz.",
        "Uma chamada vinda do interfone."
      ],
      [
        "O que significa a cruz na planta?",
        "Durante o apagão, {ouvinte} ouviu uma respiração {posto}. O croqui da reconstituição conserva uma cruz e um círculo, sem legenda.",
        "A posição de quem ouviu a respiração.",
        "A posição de quem produziu o som.",
        "A cruz se sobrepõe à marca de dois pés no piso. O círculo está um passo adiante. Não há nomes.",
        "“Eu ouvia o ruído bem perto. Fiquei de pé no ponto marcado no chão, sem avançar.”",
        "A cruz foi traçada sobre a marca de dois pés. O círculo corresponde ao passo seguinte. O desenho não identifica de quem eram os pés.",
        "Na réplica, os fones de quem escuta ficam exatamente sobre a marca dos pés. O alto-falante pode ocupar lados opostos.",
        "A posição de quem deu o passo seguinte."
      ],
      [
        "O que o relato da janela permite registrar?",
        "Na folha de ronda, {vigia} descreve um vulto que atravessou o campo de visão {visao}. O fornecimento caiu às 21h29 e voltou às 21h31. Que período o relato cobre?",
        "Uma passagem às {hora}, {momento}.",
        "Uma vigília contínua das 21h29 às 21h52.",
        "A borda da fotografia mostra o visor do relógio às {hora}. As imagens vizinhas estão fora da cópia.",
        "“Olhei para o meu pulso quando o corpo cruzou a luz. Marquei {hora}.”",
        "A ronda contém uma única observação nesse ponto. As demais vêm de outro andar.",
        "A reprodução do registro preserva uma passagem e um corte imediato na imagem, sem relógio visível.",
        "Uma passagem às {outro}."
      ],
      [
        "Que vínculo temporal o nome estabelece?",
        "O arquivo inclui {doc}. A equipe precisa avaliar o alcance do nome ouvido às 21h31, independentemente do conteúdo desse documento.",
        "Uma menção anterior à reunião, sem comprovar presença às 21h31.",
        "Uma menção anterior à reunião que situa a pessoa ali às 21h31.",
        "O selo do arquivo sonoro, datado antes da reunião, cobre a emenda do trecho com o nome.",
        "“Ouvi um nome pelo alto-falante. De onde eu estava não via quem passava pela sala.”",
        "O campo de presença às 21h31 está vazio. O relatório da sala identifica o nome apenas como parte do áudio.",
        "A marca de sincronismo da cópia coincide com a do registro de teste anterior à reunião.",
        "Uma menção gravada na reunião, sem comprovar presença às 21h31."
      ],
      [
        "Quantas pessoas viram o risco na maçaneta?",
        "O livro de ronda e uma folha avulsa registram o mesmo corte no metal.",
        "Houve uma observação direta e um repasse.",
        "Houve duas observações em rondas distintas.",
        "No livro, o desenho inclui um decalque feito sobre o próprio metal.",
        "“Copiei o que já estava no livro. Naquele turno não passei pela porta.”",
        "O autor do livro abriu a porta e registrou a vistoria antes de qualquer outro relato.",
        "Ao ocultar a página do livro, o autor da folha já não consegue indicar o lado do risco.",
        "Houve dois repasses de um relato anônimo."
      ],
      [
        "Quando se formou o anel no móvel?",
        "A equipe encerou o tampo de um móvel {local}. Na vistoria seguinte havia a marca de um copo.",
        "Após a saída da equipe, já na cera endurecida.",
        "Antes da saída da equipe, já na cera endurecida.",
        "O anel quebra a película de cera nova. A fratura tem bordas finas e secas.",
        "“Saímos juntos quando a cera ainda cedia sob a ponta do pano.”",
        "A cera leva uma hora para firmar. A equipe saiu cinco minutos depois de aplicar a última camada.",
        "Apenas a cera já dura reproduz a fratura. Na cera fresca o vidro afunda.",
        "Antes da saída da equipe, na cera fresca."
      ],
      [
        "Quem podia comparar as duas semanas?",
        "A casa recebeu mantimentos em várias remessas. Uma funcionária organizou os papéis da administração. Um entregador guardou os seus. Quem recebeu dados suficientes?",
        "Apenas a administração, pelo fechamento semanal.",
        "A administração e o entregador, cada qual por sua via.",
        "As páginas internas mostram, lado a lado, o total anterior e o atual.",
        "“Fiz os dois fechamentos no escritório e arquivei as somas no mesmo livro.”",
        "Cada recibo entregue ao motorista cobre só sua remessa. Há outros fornecedores no mesmo período.",
        "Ao isolar a rota do entregador, duas semanas diferentes dão o mesmo recibo. O formulário dele não traz as outras remessas.",
        "Apenas o entregador, pelo recibo de saída."
      ],
      [
        "Que registro acompanhou a entrega?",
        "O arquivo contém notas de compra, pedidos de favor e recibos de dívida. Que documento seguiu com a sacola?",
        "Uma lista de mantimentos com confirmação de recebimento.",
        "Uma lista de mantimentos que só confirma o envio.",
        "O fragmento superior identifica pão, leite e frutas. O rodapé está dobrado.",
        "“Vi a pessoa receber e assinar a folha. Não consegui ler a parte de cima.”",
        "O protocolo marcava “recebido” no fim do percurso. O sistema não reproduz o cabeçalho.",
        "A faixa superior se ajusta ao modelo que enumera os produtos, sem espaço para declarar uma dívida.",
        "Um recibo de quitação com confirmação de recebimento."
      ],
      [
        "Como separar os dois pares no ensaio?",
        "A oficina trouxe dois pares e uma impressão incompleta para testar o que uma pegada revela. As amostras do ensaio são independentes das marcas da casa.",
        "Recuperar a região do calcanhar para comparar o desgaste.",
        "Comparar o desgaste do calcanhar já visível.",
        "Mesmo tamanho, mesmo desenho. Só uma das solas tem um corte no salto.",
        "“Na impressão que recebi, faltava toda a parte de trás.”",
        "A ficha de venda registra duas solas idênticas. Um reparo posterior alterou somente um dos saltos.",
        "Uma máscara do trecho preservado deixa a ponta exposta e cobre o calcanhar inteiro.",
        "Distinguir os pares pelos sulcos da ponta."
      ],
      [
        "Qual vestígio justifica rever o inventário?",
        "A ata afirma que ninguém usou a cama {local} após a última visita. Qual vestígio permite contestar essa afirmação sem identificar o ocupante?",
        "A ruptura da tira ligada ao lençol após a visita.",
        "A ruptura da tira ligada ao lençol antes da visita.",
        "Fibras do lençol atravessam uma tira de papel rasgada. A cama está arrumada e não há nome na roupa.",
        "“Na saída do grupo, a cama ainda estava intacta. Só na manhã seguinte encontrei um vestígio novo, sem ver a pessoa.”",
        "O inventário registra a ruptura da tira junto ao lençol. A gravação permanecia no arquivo com selo intacto. As datas não constam nessa lista.",
        "Ao sincronizar os flashes, o vestígio novo aparece entre a saída do grupo e a manhã seguinte. O reflexo impede distinguir o objeto.",
        "A quebra do lacre da gravação após a visita."
      ]
    ],
    "imp": [
      [
        "O que o vigia viu da lancha?",
        "Três clarões iluminaram a janela. O vigia separou os esboços para conferir se reconhecia alguém.",
        "Um vulto no primeiro e no terceiro, sem traços do rosto.",
        "Um vulto nos dois primeiros, sem traços do rosto.",
        "Nos desenhos preservados há apenas contornos. A numeração dos quadros saiu com a margem.",
        "“Na primeira e na última vez havia alguém ali. No clarão do meio a onda me cobriu a vista.”",
        "O sensor de sombra registra presença nas pontas da sequência. A onda coincidiu com o segundo clarão.",
        "Da posição do vigia, a luz atrás do vidro apaga as feições até com o mar calmo.",
        "Um vulto no primeiro e no terceiro, de perfil reconhecível."
      ],
      [
        "Quantas observações chegaram ao plantão?",
        "O rádio e o livro trazem uma frase idêntica sobre a janela. Reconstrua o caminho da informação.",
        "Uma observação transmitida e depois copiada no livro.",
        "Uma observação escrita e depois lida pelo rádio.",
        "O indicativo do farol consta da página e da fita. Os dois registram uma única observação, sem esclarecer a ordem.",
        "“Só o faroleiro viu a janela. No plantão, guardamos o relato dele nos dois suportes.”",
        "A gravação começou às 21h04. A página só foi aberta às 21h06.",
        "Sincronizados pelo sino do cais, o áudio de rádio vem antes do primeiro risco na folha.",
        "Duas observações independentes, uma após a outra."
      ],
      [
        "A luz acompanhou a saída?",
        "No ensaio, o assistente leva uma lanterna até a porta e sai. Compare o instante da saída com o último registro luminoso.",
        "A luz ficou na porta depois da saída.",
        "A luz apagou na porta antes da saída.",
        "A foto da soleira mostra o assistente cruzando a linha aos 18 s. O apoio fica fora do quadro.",
        "“Observei a porta até a luz sumir aos 26 segundos. Nem via o corredor.”",
        "O sensor de saída disparou aos 18 s. A folha do sensor não registra iluminação.",
        "O quadro final reproduz um facho na porta aos 26 s. O reflexo impede ver a passagem.",
        "A luz parou na porta no instante da saída."
      ],
      [
        "Quem podia pegar o casaco no ensaio?",
        "A dona e uma visitante cruzaram o corredor. A gola da peça aparece no vidro. Verifique a oportunidade de acesso antes de cada travessia.",
        "As duas podiam pegar o casaco.",
        "Só a dona podia pegar o casaco.",
        "Na foto de preparação, a peça está no cabide comum do vestíbulo, fora dos armários.",
        "“Deixei o casaco no cabide comum ao preparar a cena. Ficou ali até o começo das travessias.”",
        "As duas entradas pelo vestíbulo antecedem a primeira travessia. Os trajetos passam rente ao suporte.",
        "O ensaio de alcance confirma que as duas pessoas chegam ao cabide a partir do vestíbulo. O casaco ainda não foi colocado na réplica.",
        "Só a visitante podia pegar o casaco."
      ],
      [
        "Quais mangas reproduzem a faixa clara?",
        "A oficina escolheu três tecidos entre lã, algodão, seda e linho. Exatamente dois produziram a faixa clara no ensaio do relógio.",
        "A de linho e a de algodão.",
        "A de algodão e a de lã.",
        "A manga de lã desaparece na chapa escura. As etiquetas das duas mangas claras estão fora de foco.",
        "“Entreguei linho, lã e algodão. Levei a seda de volta antes do ensaio.”",
        "A ordem de empréstimo inclui três mangas. A única devolvida sem uso foi a de seda.",
        "Na posição do clarão, a lã se confunde com o fundo. As outras duas amostras, sem etiqueta, aparecem claras.",
        "A de seda e a de algodão."
      ],
      [
        "De onde chegava a frase inteira?",
        "No ensaio, três pessoas falam uma de cada vez. O ouvinte está atrás da divisória.",
        "Do corredor e da escada.",
        "Da escada e do pátio.",
        "A fita na divisória conserva palavras completas aos 5 e aos 15 segundos. Aos 10 só há vento.",
        "“Dei as deixas. Corredor aos 5, pátio aos 10 e escada aos 15. Usei protetores de ouvido.”",
        "O registro de compreensão marca duas respostas exatas, aos 5 e aos 15 segundos.",
        "A reprodução das luzes de chamada acende corredor, pátio e escada nessa ordem, a cada cinco segundos.",
        "Do pátio e do corredor."
      ],
      [
        "Quando se chega ao relógio a passo?",
        "O auxiliar parte de um posto de ensaio ao primeiro sinal. Compare o percurso marcado na planta com o prazo do segundo sinal.",
        "Um segundo depois do segundo sinal.",
        "Um segundo antes do segundo sinal.",
        "A planta marca dois trechos consecutivos de 8 e 5 segundos, sem espera intermediária.",
        "“Fui eu que acionei os sinais. Contei doze intervalos de um segundo entre os toques.”",
        "A fita de áudio marca os sinais aos 40 e 52 segundos.",
        "No ritmo indicado, três caminhadas completam o percurso em 13 segundos cada.",
        "No instante exato do segundo sinal."
      ],
      [
        "Qual rota o selo exclui na maquete?",
        "Três portas dão acesso à sala de ensaio. Abrir a porta selada rompe a fita de modo irreversível. A passagem ocorreu aos 32 segundos.",
        "A portinhola do jardim.",
        "A porta dupla do corredor.",
        "A foto da montagem mostra o selo 6 sobre a junta da portinhola do jardim.",
        "“Colei a fita 6 no acesso do jardim. Saí antes de começarem as passagens.”",
        "A leitura do selo 6 indica integridade contínua entre os segundos 20 e 40. O aparelho não mostra o local.",
        "A ampliação das duas vistorias que cercam a passagem confirma as mesmas fibras intactas no selo 6.",
        "A porta de serviço da escada."
      ],
      [
        "Dá tempo de chegar antes do clarão?",
        "A oficina reproduz uma voz junto ao filtro e acende a luz no destino. Um auxiliar parte ao ouvir a voz e segue o caminho marcado, a passo.",
        "Faltariam dez segundos de caminhada.",
        "Sobrariam seis segundos de espera.",
        "A tira de controle traz a voz no segundo 66 e a faixa clara no 72.",
        "“Fiz o caminho a passo antes do teste. Contei dezesseis batidas de um segundo.”",
        "Na faixa de sincronização, seis segundos separam a voz do clarão.",
        "A caminhada cronometrada, sem sinais de som ou luz, leva dezesseis segundos.",
        "Faltariam seis segundos de caminhada."
      ],
      [
        "Que registro veio com a fala?",
        "Ao ler o adendo, a Acompanhante disse “{fala}” A sala tinha três pastas, cada uma com um registro diferente. Qual documento estava na mão dela?",
        "{origemBio}",
        "Uma lista de convocados.",
        "No arquivo pessoal há {detalhe}. A imagem não mostra a leitura.",
        "“Antes da reunião ela me mostrou um papel particular. Lembro de {detalhe}. Não assisti à leitura.”",
        "No instante da fala, só a pasta pessoal tinha saído do armário. A lista e a escala foram retiradas depois.",
        "O reflexo reconstituído na moldura mostra a pasta pessoal nas mãos dela ao falar. A dobra cobre o texto.",
        "Uma escala de serviço."
      ],
      [
        "Depois de qual pergunta veio a pausa?",
        "Na manhã seguinte, a entrevista inclui oito segundos sem voz. A Acompanhante já havia mencionado uma questão pessoal, {interesse}. Em que ponto ela parou de falar?",
        "A pergunta sobre o uso futuro do quarto.",
        "A pergunta sobre a hora do apagão.",
        "Na pauta, a luz aparece às 9h10, o quarto às 9h12 e a chave às 9h15.",
        "“Eu controlava o tempo, sem ouvir as perguntas no fone. Anotei o silêncio às 9h12.”",
        "O assunto da moradia fica entre a discussão sobre a luz e a entrega da chave. O índice atribui 9h12 à moradia.",
        "O alinhamento dos relógios situa o início dos oito segundos sem voz às 9h12. A faixa das perguntas está isolada.",
        "A pergunta sobre a entrega da chave."
      ],
      [
        "Que canetas são compatíveis com as duas linhas?",
        "Durante o ensaio foram traçadas duas linhas azuis. Três canetas numeradas produziram amostras separadas. Compare a cor sem atribuir a escrita.",
        "As canetas 1 e 3.",
        "As canetas 1 e 2.",
        "Na tira sem números, só a amostra central destoa do azul das duas linhas.",
        "“A primeira e a última combinavam com as duas linhas. A do meio puxava para o roxo. Não vi os números.”",
        "Os lacres foram abertos em ordem numérica crescente, uma amostra por caneta.",
        "Ao encaixar os suportes nos três espaços, a caneta 2 ocupa o meio. A tira de tinta foi retirada para o teste.",
        "As canetas 2 e 3."
      ],
      [
        "A distração cobriu a passagem inteira?",
        "No ensaio, um ruído faz a guarda voltar o olhar para fora. Uma pessoa cruza o corredor.",
        "A travessia começou e terminou durante o desvio.",
        "A travessia começou antes e terminou durante o desvio.",
        "Na câmera da guarda, o rosto vira no segundo 31 e volta no 39. A passagem fica fora do quadro.",
        "“Observei os pés no corredor. Entraram no segundo 33 e saíram no 38. Não via a guarda.”",
        "O sensor de entrada marca 33 s e o da saída, 38 s. Ambos cobrem a mesma travessia.",
        "Ao sincronizar o espelho com os sinais de referência, a guarda deixa de ver o corredor dos 31 aos 39 s.",
        "A travessia começou durante e terminou depois do desvio."
      ],
      [
        "Qual é a última posição observada no exercício?",
        "A equipe simula uma ronda antes de cortar a luz. A escala, o depoimento e uma foto mencionam pontos diferentes. Onde a pessoa foi vista por último?",
        "No patamar da escada.",
        "Na porta do posto.",
        "Na fotografia, o distintivo aparece ao lado do corrimão curvo do patamar. A borda com a hora está cortada.",
        "“Vi a passagem no corredor antes de dispararem a câmera. Depois da foto a luz caiu. Não enxergava onde a pessoa tinha parado.”",
        "A única curva do corrimão alinhada ao distintivo na foto fica no patamar. O desenho não tem sequência de horários.",
        "O som da câmera situa o disparo entre a última visão no corredor e a queda da luz. O gravador não registra imagens.",
        "Na entrada do corredor."
      ],
      [
        "Como registrar a decisão sobre o quarto?",
        "A Acompanhante disse “{privado}”. A reunião precisa tratar da moradia e da responsabilidade pelo relógio. Que procedimento a mesa combinou?",
        "Votar o quarto em separado, inclusive antes do relógio.",
        "Votar os dois assuntos em uma decisão única.",
        "A secretaria forneceu uma cédula para o quarto e outra para o relógio. Nenhuma traz a ordem de votação.",
        "“Podemos começar e concluir o tema do quarto antes de discutir o relógio. Não vi os formulários.”",
        "O debate e a decisão sobre o quarto podem terminar às 18h. O assunto do relógio só entra em pauta às 19h.",
        "O formulário de conferência aceita totais diferentes para os dois assuntos. A simulação não testa a ordem de votação.",
        "Votar o quarto em separado, sempre depois do relógio."
      ]
    ]
  },
  "variantes": {
    "v01": {
      "lugar": "quarto de serviço",
      "local": "no quarto de serviço, atrás do jardim interno",
      "ouvinte": "quem cobria a história para o jornal",
      "posto": "na sala, junto à lareira",
      "acesso": "a porta externa do quarto de serviço",
      "pista": "Par de pegadas no jardim que entra e não sai, rumo à porta do quarto de serviço, com numeração distinta da dos presentes.",
      "doc": "a ficha de pagamentos",
      "visao": "no corredor, diante da janela do norte",
      "vigia": "quem estava de serviço na polícia",
      "hora": "21h30",
      "momento": "durante a falta de luz",
      "outro": "21h52",
      "marco": "um minuto depois do corte"
    },
    "v02": {
      "lugar": "sótão do vestíbulo",
      "local": "no sótão do vestíbulo",
      "ouvinte": "quem cobria a história para o jornal",
      "posto": "no vestíbulo, ao pé da escada",
      "acesso": "o alçapão do forro do vestíbulo",
      "pista": "No pó fino do vestíbulo, marcas de meia sem sapato vão da cortina à escada e voltam. Não batem com os calçados dos presentes.",
      "doc": "o rascunho da carta",
      "visao": "no vestíbulo, entre a cortina e a janela",
      "vigia": "quem estava de serviço na polícia",
      "hora": "21h30",
      "momento": "durante a falta de luz",
      "outro": "21h52",
      "marco": "um minuto depois do corte"
    },
    "v03": {
      "lugar": "porão sob a despensa",
      "local": "no porão, sob a despensa",
      "ouvinte": "quem cobria a história para o jornal",
      "posto": "na despensa",
      "acesso": "o alçapão da despensa",
      "pista": "Na farinha derramada da despensa, marcas de quem subiu do porão e voltou, com numeração distinta da dos presentes.",
      "doc": "as promissórias",
      "visao": "no corredor, entre a despensa e a sala",
      "vigia": "quem estava de serviço na polícia",
      "hora": "21h30",
      "momento": "durante a falta de luz",
      "outro": "21h52",
      "marco": "um minuto depois do corte"
    },
    "v04": {
      "lugar": "adega",
      "local": "na adega",
      "ouvinte": "quem cobria a história para o jornal",
      "posto": "na cozinha, junto ao fogão",
      "acesso": "a porta da lavanderia",
      "pista": "Pegadas molhadas, de pé descalço, vão do alçapão da despensa até a cozinha e voltam, com numeração distinta da dos presentes.",
      "doc": "o recibo do ancoradouro",
      "visao": "no corredor de serviço, contra a janela da cozinha",
      "vigia": "quem estava de serviço na polícia",
      "hora": "21h30",
      "momento": "durante a falta de luz",
      "outro": "21h52",
      "marco": "um minuto depois do corte"
    },
    "v05": {
      "lugar": "sótão da cozinha",
      "local": "no sótão da cozinha",
      "ouvinte": "quem cobria a história para o jornal",
      "posto": "no corredor, junto à porta da sala",
      "acesso": "a escada de serviço da cozinha",
      "pista": "No assoalho da cozinha, marcas de chinelo de solado gasto vão da escada de serviço ao corredor e voltam. Não batem com os calçados dos presentes.",
      "doc": "a ficha de alta",
      "visao": "no corredor, contra a janela da cozinha",
      "vigia": "quem estava de serviço na polícia",
      "hora": "21h30",
      "momento": "durante a falta de luz",
      "outro": "21h52",
      "marco": "um minuto depois do corte"
    },
    "v06": {
      "lugar": "quarto de serviço",
      "local": "no quarto de serviço, atrás do jardim interno",
      "ouvinte": "quem cobria a história para o jornal",
      "posto": "na escada principal",
      "acesso": "a porta externa do quarto de serviço",
      "pista": "Par de pegadas no jardim que entra e não sai, rumo à porta do quarto de serviço, com numeração distinta da dos presentes.",
      "doc": "o caderno de medicação",
      "visao": "no corredor de cima, diante da janela do norte",
      "vigia": "quem estava de serviço na polícia",
      "hora": "21h30",
      "momento": "durante a falta de luz",
      "outro": "21h52",
      "marco": "um minuto depois do corte"
    },
    "v07": {
      "lugar": "quarto oeste",
      "local": "no quarto oeste",
      "ouvinte": "quem cobria a história para o jornal",
      "posto": "na escada principal",
      "acesso": "a janela do quarto oeste",
      "pista": "No telhado da varanda, sob a janela do quarto oeste, o musgo raspado mostra que alguém entrou e saiu por ali nas últimas semanas.",
      "doc": "o livro da seguradora",
      "visao": "na sala de visitas, contra a janela",
      "vigia": "quem estava de serviço na polícia",
      "hora": "21h30",
      "momento": "durante a falta de luz",
      "outro": "21h52",
      "marco": "um minuto depois do corte"
    },
    "v08": {
      "lugar": "biblioteca, atrás da estante",
      "local": "na biblioteca, atrás da estante leste",
      "ouvinte": "quem cobria a história para o jornal",
      "posto": "na sala, junto à mesa dos envelopes",
      "acesso": "o vão atrás da estante leste da biblioteca",
      "pista": "No tapete da biblioteca, o pelo deitado mostra um caminho da estante leste até a porta, e de volta.",
      "doc": "o protocolo do cartório",
      "visao": "no corredor, entre a biblioteca e a sala",
      "vigia": "quem estava de serviço na polícia",
      "hora": "21h30",
      "momento": "durante a falta de luz",
      "outro": "21h52",
      "marco": "um minuto depois do corte"
    },
    "v09": {
      "lugar": "quarto norte",
      "local": "no quarto norte",
      "ouvinte": "quem cobria a história para o jornal",
      "posto": "na escada de serviço",
      "acesso": "a porta de serviço do térreo",
      "pista": "Na lama da porta de serviço, um par de pegadas entra e sobe, com numeração distinta da dos presentes.",
      "doc": "as contas de luz",
      "visao": "no corredor de cima, diante da janela do norte",
      "vigia": "quem estava de serviço na polícia",
      "hora": "21h30",
      "momento": "durante a falta de luz",
      "outro": "21h52",
      "marco": "um minuto depois do corte"
    },
    "v10": {
      "lugar": "quarto sul",
      "local": "no quarto sul",
      "ouvinte": "quem cobria a história para o jornal",
      "posto": "na despensa, junto ao alçapão",
      "acesso": "a escada principal",
      "pista": "No pó da escada do porão, marcas de sola de borracha descem até o quadro de luz e voltam. Não batem com os calçados dos presentes.",
      "doc": "a ficha da obra",
      "visao": "no pé da escada, contra a janela do vestíbulo",
      "vigia": "quem estava de serviço na polícia",
      "hora": "21h30",
      "momento": "durante a falta de luz",
      "outro": "21h52",
      "marco": "um minuto depois do corte"
    },
    "v11": {
      "lugar": "quarto leste",
      "local": "no quarto leste, sobre a enseada",
      "ouvinte": "quem cobria a história para o jornal",
      "posto": "na varanda leste",
      "acesso": "a porta da varanda leste",
      "pista": "Na areia da varanda leste, um par de pegadas descalças desce ao ancoradouro e não volta.",
      "doc": "o livro do ancoradouro",
      "visao": "no corredor de cima, contra a janela da enseada",
      "vigia": "quem estava de serviço na polícia",
      "hora": "21h30",
      "momento": "durante a falta de luz",
      "outro": "21h52",
      "marco": "um minuto depois do corte"
    },
    "v12": {
      "lugar": "torre",
      "local": "na torre",
      "ouvinte": "quem cobria a história para o jornal",
      "posto": "na escada da torre",
      "acesso": "a escada da torre",
      "pista": "No pó da escada da torre, marcas de meia sobem e descem várias vezes. Não batem com os calçados dos presentes.",
      "doc": "o contrato de busca",
      "visao": "na sala, contra a janela do norte",
      "vigia": "quem estava de serviço na polícia",
      "hora": "21h30",
      "momento": "durante a falta de luz",
      "outro": "21h52",
      "marco": "um minuto depois do corte"
    },
    "v13": {
      "lugar": "alcova",
      "local": "na alcova",
      "ouvinte": "a pessoa que herdaria a casa",
      "posto": "na escada principal",
      "acesso": "a porta da alcova",
      "pista": "No tapete do corredor dos retratos, marcas de meia vão da alcova à escada e voltam. Não batem com os calçados dos presentes.",
      "doc": "o caderno de pauta",
      "visao": "na sala de mapas, contra a janela",
      "vigia": "quem estava de serviço na polícia",
      "hora": "21h30",
      "momento": "durante a falta de luz",
      "outro": "21h52",
      "marco": "um minuto depois do corte"
    },
    "v14": {
      "lugar": "quarto de hóspedes",
      "local": "no quarto de hóspedes",
      "ouvinte": "quem cobria a história para o jornal",
      "posto": "no corredor, junto à janela do norte",
      "acesso": "a porta do quarto de hóspedes",
      "pista": "No tapete do corredor, marcas de meia vão do quarto de hóspedes à janela do norte e voltam. Não batem com os calçados dos presentes.",
      "doc": "o auto de depoimento",
      "visao": "no corredor, diante da janela do norte",
      "vigia": "quem conduzia a investigação",
      "hora": "21h30",
      "momento": "durante a falta de luz",
      "outro": "21h52",
      "marco": "um minuto depois do corte"
    },
    "v15": {
      "lugar": "sótão",
      "local": "no sótão",
      "ouvinte": "quem cobria a história para o jornal",
      "posto": "no corredor de cima",
      "acesso": "o vão do sótão",
      "pista": "No pó do corredor de cima, marcas de tênis pequeno vão da escadinha ao vão do sótão. Não batem com os calçados dos presentes.",
      "doc": "o bilhete da família",
      "visao": "no corredor de cima, diante da janela do norte",
      "vigia": "quem estava de serviço na polícia",
      "hora": "21h30",
      "momento": "durante a falta de luz",
      "outro": "21h52",
      "marco": "um minuto depois do corte"
    },
    "base": {
      "lugar": "quarto de serviço",
      "local": "no quarto de serviço",
      "ouvinte": "quem cobria a história para o jornal",
      "posto": "na sala",
      "acesso": "a porta externa do quarto de serviço",
      "pista": "Par de pegadas no jardim que entra e não sai, com numeração distinta da dos presentes.",
      "doc": "a ficha de pagamentos",
      "visao": "diante da janela",
      "vigia": "quem estava de serviço na polícia",
      "hora": "21h52",
      "momento": "depois da volta da luz",
      "outro": "21h30",
      "marco": "21 minutos após o restabelecimento"
    }
  },
  "bio": {
    "guardia": {
      "fala": "Então ele assinou.",
      "alcance": "A surpresa é compatível com quem temia perder a moradia.",
      "objeto": "A cuidadora guardava o uniforme junto ao papel sobre moradia.",
      "origemBio": "Um papel sobre moradia.",
      "detalhe": "um desenho da cama e uma cláusula de permanência",
      "interesse": "a garantia de um teto",
      "privado": "Eu só queria saber se teria de sair"
    },
    "explosiva": {
      "fala": "Cadê a outra folha?",
      "alcance": "A pergunta indica uma busca por reconhecimento.",
      "objeto": "Na pasta familiar, uma primeira folha numerada e um campo de filiação em branco.",
      "origemBio": "Uma folha de filiação.",
      "detalhe": "um campo de filiação e o número da primeira folha",
      "interesse": "o reconhecimento de um vínculo familiar",
      "privado": "A primeira folha não diz de quem sou filha"
    },
    "ardilosa": {
      "fala": "Está assinado. Isso vale.",
      "alcance": "Há interesse em negociar o valor da renúncia.",
      "objeto": "Na pasta de contas há uma minuta do incorporador.",
      "origemBio": "Uma minuta do incorporador.",
      "detalhe": "uma oferta de compra e a assinatura impressa de uma empresa",
      "interesse": "a negociação com o incorporador",
      "privado": "Uma proposta dessas tem prazo"
    },
    "quieta": {
      "fala": "É a letra dele.",
      "alcance": "O reconhecimento da letra é uma declaração pessoal.",
      "objeto": "O caderno da afilhada traz desenhos do quarto e escrita antiga.",
      "origemBio": "Um caderno da afilhada.",
      "detalhe": "páginas costuradas com desenhos do quarto e uma dedicatória à afilhada",
      "interesse": "a lembrança guardada na escrita",
      "privado": "Reconheci a letra. Só isso"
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
          "Examinar o encaixe da tira",
          "A foto de encerramento mostra a tira de papel inteira. Na vistoria seguinte, fibras do lençol ficaram presas nas duas pontas rasgadas.",
          "Conferir a louça",
          "A xícara com marca de batom já aparece na foto anterior à visita. Ela não identifica quem usou a cama."
        ],
        [
          "Ouvir a rouparia",
          "“Eu mesma pus a tira na cama ao fechar a visita. Quando voltei, estava rompida debaixo do lençol usado.”",
          "Perguntar na portaria",
          "Duas pessoas negam a entrada de visitantes. Ambas repetem uma anotação do mesmo porteiro, que só vigiava o portão da frente."
        ],
        [
          "Sincronizar o inventário",
          "A vistoria final da visita mostra a tira íntegra. A leitura seguinte marca ruptura com tração no lençol. A gravação é anterior.",
          "Somar o consumo mensal",
          "O total inclui vazamentos. Falta vincular um uso de água a esse espaço e a essa noite."
        ],
        [
          "Comparar duas rotinas",
          "A tira instalada no encerramento da visita permanece inteira durante a ventilação. A tração do lençol repete a ruptura observada depois.",
          "Reproduzir a passagem",
          "O acesso funciona na réplica. A possibilidade de passar por ali, sozinha, não demonstra uso da cama."
        ]
      ],
      "2": [
        [
          "Ampliar o vidro da janela",
          "Na foto das 17h, o reflexo mostra o último cesto de louça saindo da pia. A chaleira está guardada.",
          "Buscar a borra de chá",
          "Há folhas molhadas na peneira e água no balcão. O chá frio também foi descartado na lavagem."
        ],
        [
          "Perguntar a quem recolheu a bandeja",
          "“Cheguei no sinal das cinco. Tirei do escorredor a última leva que acabaram de lavar.”",
          "Ouvir o ajudante do turno",
          "“O chá foi às cinco, como sempre.” A escala mostra que ele trocou o turno e saiu ao meio-dia."
        ],
        [
          "Cruzar as reservas da copa",
          "O registro de água fecha o segundo ciclo às 17h. O primeiro acabou às 16h30 e a chaleira só ligou às 18h.",
          "Consultar a pauta da recepção",
          "A previsão era servir às cinco. Na margem, a reserva aparece adiada."
        ],
        [
          "Revelar o carbono",
          "A pressão no mata-borrão recompõe a linha inteira sob a mancha. A última lavagem terminou às 17h.",
          "Medir o calor do bule",
          "A água ainda está quente na réplica após uma hora. O calor retido não data o preparo."
        ]
      ],
      "3": [
        [
          "Examinar a cera do selo",
          "Uma foto do encerramento da vistoria mostra a fita inteira sobre a camada final de cera no acesso. A ampliação permite ver o mesmo fio azul que ficou preso na metade rasgada.",
          "Procurar barro",
          "{pista} As marcas chamam a atenção, mas nenhuma traz a data da ruptura da fita."
        ],
        [
          "Ouvir quem trouxe o lacre",
          "“Depois de saírem, voltei para buscar a escada. A fita azul que atravessei no acesso estava partida.”",
          "Ouvir uma vizinha",
          "“Vi gente sair com fitas.” Da rua, ela só via o embrulho das ferramentas."
        ],
        [
          "Ler o inventário das peças",
          "A etiqueta azul A7 estava vinculada ao acesso, a verde B4 à caixa. Uma hora após a vistoria, o leitor do acesso registrou a separação das metades de A7.",
          "Consultar a nota da oficina",
          "A nota menciona uma troca no mesmo dia. O número pertence ao fecho da caixa de ferramentas."
        ],
        [
          "Reordenar as fotografias",
          "Na sequência bruta da câmera automática, o grupo sai e depois a tira azul se separa no acesso.",
          "Forçar uma tira molhada",
          "A umidade solta a cola, mas deixa as fibras inteiras. A amostra está rasgada no meio."
        ]
      ],
      "4": [
        [
          "Conferir os bilhetes de visita",
          "No verso, dois carimbos de saída antes das 18h. A foto do hidrômetro entre as visitas mostra dois litros a mais.",
          "Examinar o limo do tanque",
          "O limo e a borda molhada parecem indicar uso noturno. A chuva atinge a mesma borda."
        ],
        [
          "Ouvir a leiturista",
          "“Fiz a ronda na noite entre as duas visitas. A diferença foi de dois litros, entre uma e duas da manhã.”",
          "Ouvir quem aquece a água",
          "“Deve ter gente no banho. Ouvi o motor.” O motor também liga para manter a temperatura."
        ],
        [
          "Conciliar as leituras com as chaves",
          "A leitura das 2h supera a da 1h. Ambos os horários caem entre uma devolução de chave à tarde e a retirada seguinte, pela manhã.",
          "Somar o mês",
          "A soma é alta, mas reúne dias com visitas longas e dias de manutenção."
        ],
        [
          "Separar consumo de recirculação",
          "Com a caldeira isolada, a fita de medição ainda acusa dois litros entre 1h e 2h naquela noite intermediária.",
          "Rodar só a caldeira",
          "O ruído retorna mesmo com o registro fechado. Ouvir a máquina não basta para medir o consumo."
        ]
      ],
      "5": [
        [
          "Ler o lacre do contador",
          "O contador auxiliar começou a registrar na semana da estrela. A fita mostra consumo em cada noite desde essa semana.",
          "Abrir a pasta de contas",
          "O boleto mais antigo é do mês anterior. A cobrança inclui a taxa fixa."
        ],
        [
          "Ouvir a zeladoria",
          "“Comecei na semana da estrela. Daí em diante, toda noite em que fiz a leitura, o ponteiro avançou.”",
          "Perguntar pelo primeiro hóspede",
          "“Deve ter chegado no dia da primeira conta.” O vencimento fica semanas depois da leitura."
        ],
        [
          "Comparar totais consecutivos",
          "A primeira série de noites com avanço começou na semana da estrela. A série anterior tem intervalos sem leitura.",
          "Consultar a data de compra",
          "A compra do hidrômetro é anterior à instalação. O recibo não data o primeiro uso."
        ],
        [
          "Recompor os rolos",
          "O encaixe dos furos mostra que o primeiro trecho de consumo noturno regular pertence ao rolo da estrela.",
          "Recriar uma noite com visita",
          "Uma visita gera consumo parecido. O teste isolado não mostra em que semana começou a sequência."
        ]
      ],
      "6": [
        [
          "Girar a tampa do teclado",
          "O contador de reprodução avançou no reinício das 21h31. A faixa indicada começa com o nome ouvido.",
          "Examinar a luz de chamadas",
          "A luz vermelha piscou após o apagão. Ela também pisca durante o teste de inicialização."
        ],
        [
          "Ouvir a técnica de manutenção",
          "“Eu estava ao lado do aparelho quando ele ligou sozinho. Vi a fita andar e parar junto com a voz.”",
          "Ouvir a telefonista",
          "“Chamaram esse número à noite.” A ligação registrada foi bem antes do apagão."
        ],
        [
          "Conferir o ciclo de partida",
          "O histórico de comandos guarda a reprodução automática às 21h31. O canal do interfone ficou fechado.",
          "Examinar o último número",
          "O número coincide com o do escritório. O registro pertence à última chamada feita, sem áudio recebido."
        ],
        [
          "Isolar as duas linhas",
          "Com o interfone e a rede telefônica desligados, o retorno da energia reproduz o mesmo nome com a pausa no mesmo ponto.",
          "Repetir com o viva-voz",
          "O som fica parecido no mesmo alto-falante. O aparelho usa essa saída também para a fita."
        ]
      ],
      "7": [
        [
          "Inspecionar o verso",
          "A folha de acetato do desenhista traz uma pequena orelha. Alinhando as bordas, o centro da orelha coincide com a cruz e com as pegadas do ouvinte.",
          "Medir a distância à parede",
          "Uma parede próxima intensifica o som mesmo quando a fonte está mais longe."
        ],
        [
          "Ouvir quem desenhou",
          "“Pedi que a testemunha parasse onde escutou o ruído. Marquei com uma cruz o ponto onde ficaram seus pés.”",
          "Ouvir o plantão",
          "“A cruz é onde alguém se escondeu.” A pessoa só recebeu uma cópia sem legenda."
        ],
        [
          "Consultar a ordem do protocolo",
          "O item 1 manda marcar com uma cruz o posto de escuta. O círculo do item 2 indica um ponto a testar, sem localizar a origem do ruído.",
          "Alinhar a hora do susto",
          "O susto e a respiração coincidem. O horário comum não fornece a distância entre as pessoas."
        ],
        [
          "Usar o mapa de controle",
          "Quando o ouvinte muda de posto e o som permanece fixo, a cruz acompanha o ouvinte. O círculo fica parado.",
          "Testar uma única origem",
          "A voz na passagem parece próxima. A mesma impressão se repete atrás do ouvinte."
        ]
      ],
      "8": [
        [
          "Comparar o negativo",
          "Há um único quadro com movimento às {hora}. O fotógrafo registrou só aquela passagem.",
          "Ver o retrato de grupo",
          "O retrato situa todos perto da janela, mas foi feito de dia."
        ],
        [
          "Perguntar a quem abriu a cortina",
          "“Vi o corpo cruzar uma vez. Conferi o relógio na hora, {hora}. Logo saí dali.”",
          "Ouvir quem anotou a escala",
          "A escala prevê vigilância até as 22h. Houve uma troca de posto antes do previsto."
        ],
        [
          "Cruzar a fita do sensor",
          "O sensor registrou uma interrupção do feixe às {hora}. O marcador acionado pela ronda ao avistar a passagem tem o mesmo horário.",
          "Contar o turno inteiro",
          "O horário de serviço abrange o apagão. As tarefas incluíam também outros cômodos."
        ],
        [
          "Sincronizar o clarão com o áudio",
          "No trecho bruto aparece uma travessia, {marco} do fornecimento de energia. A câmera é desligada em seguida.",
          "Manter uma pessoa no quadro",
          "Uma pessoa parada projeta sombra parecida. Na sequência original a sombra atravessa o vidro."
        ]
      ],
      "9": [
        [
          "Examinar a caixa da fita",
          "O recibo de guarda da fita antecede a reunião. A relação anexa descreve uma menção verbal, sem registro de chegada.",
          "Examinar o arquivo pessoal",
          "O catálogo inclui {doc}. Ter um documento no arquivo da casa não localiza seu titular às 21h31."
        ],
        [
          "Ouvir a arquivista",
          "“Transcrevi o nome antes da reunião. À noite só ouvi a mesma mensagem. Não vi quem era.”",
          "Consultar um conhecido",
          "“Conheço bem esse nome.” Ele conhecia a família por carta, sem ter encontrado a pessoa na casa."
        ],
        [
          "Ordenar cópias autenticadas",
          "A cópia de segurança já continha o trecho na véspera. O relatório das 21h31 registra reprodução, sem identificação pessoal no local.",
          "Cruzar com o cadastro",
          "Há um nome idêntico em outro arquivo. Nenhum dos documentos informa onde essa pessoa estava às 21h31."
        ],
        [
          "Reproduzir a cópia da véspera",
          "Com a sala vazia, a cópia anterior à chegada do grupo reproduz a mesma referência pessoal.",
          "Comparar timbres",
          "Duas vozes soam parecidas na fita gasta. O teste não identifica quem foi mencionado."
        ]
      ],
      "10": [
        [
          "Ler o rodapé",
          "A folha traz a página do livro como origem. O desenho original tem a impressão em relevo do metal colhida no local.",
          "Contar os lápis",
          "Dois grafites diferentes confirmam dois escribas. Um deles podia estar copiando."
        ],
        [
          "Ouvir a responsável pela ronda",
          "“Vi o risco, desenhei e deixei o livro na mesa. Quando voltei já tinham copiado minha página.”",
          "Ouvir o porteiro",
          "“Vieram dois papéis.” Ele ficou na entrada, sem acompanhar a ronda."
        ],
        [
          "Verificar a retirada de chaves",
          "Só o primeiro autor entrou no local antes do fechamento das duas fichas. O outro recebeu o livro ainda na mesa.",
          "Ordenar os carimbos",
          "A diferença de dez minutos entre carimbos pode ser o tempo de uma cópia."
        ],
        [
          "Sobrepor os traços",
          "O decalque original reproduz o relevo do risco. A folha repete também uma gota de tinta que só caiu depois, no livro.",
          "Cobrir as assinaturas",
          "As letras são diferentes. Isso identifica duas mãos, sem demonstrar duas visitas."
        ]
      ],
      "11": [
        [
          "Inspecionar a foto de saída",
          "No reflexo do espelho, a equipe já está fora e o tampo ainda não tem marca. A cera nova aparece lisa.",
          "Medir o diâmetro",
          "O anel cabe no copo da equipe. O mesmo modelo aparece em toda a casa."
        ],
        [
          "Ouvir quem voltou pela chave",
          "“Saí por último. Uma hora depois voltei e conferi a cera. Já estava dura e lisa, sem marca. Só vi o anel na manhã seguinte.”",
          "Ouvir o fornecedor",
          "“Essa cera endurece depressa.” Ele descreve a fórmula nova. A lata usada era da anterior."
        ],
        [
          "Examinar o registro de secagem",
          "A película endureceu após a devolução das chaves. O primeiro dano registrado rompe essa película.",
          "Conferir a pausa para água",
          "O intervalo da limpeza inclui água. A equipe usou a pia, sem registro de copo no móvel."
        ],
        [
          "Repetir o tempo de saída",
          "No minuto em que a equipe saiu, a réplica ainda marca por afundamento. A fratura observada só surge uma hora depois.",
          "Experimentar um copo molhado",
          "A água deixa um círculo semelhante, mas evapora sem quebrar a camada de cera."
        ]
      ],
      "12": [
        [
          "Desdobrar os dois canhotos",
          "A parte com os dois totais está colada no livro interno. O picote separa a via externa antes desses campos.",
          "Contar assinaturas",
          "Duas pessoas rubricaram a entrega. O campo dos totais foi acrescentado depois."
        ],
        [
          "Ouvir a responsável pelas compras",
          "“Somei as remessas e comparei as semanas. Entreguei ao rapaz só o recibo do pacote dele.”",
          "Perguntar ao cozinheiro",
          "“Ele sempre sabe o peso.” O peso de um pacote não revela o total de outras entregas."
        ],
        [
          "Conferir a hora de fechamento",
          "A comparação das duas semanas foi emitida para a administração depois da saída do entregador. Não houve segunda via.",
          "Rever o livro de visitas",
          "O entregador esteve na cozinha. O fechamento das compras ocorreu na sala de contas."
        ],
        [
          "Restaurar os formulários",
          "Na reimpressão das vias arquivadas, a comparação semanal aparece somente na cópia de uso interno.",
          "Pesar sacolas",
          "Duas sacolas iguais podem pertencer a entregas de semanas diferentes. Sem datas a pesagem não recompõe o total."
        ]
      ],
      "13": [
        [
          "Retirar o grampo",
          "Sob a dobra da lista de mantimentos aparece a assinatura no campo de recebimento. A via não registra uma promessa.",
          "Conferir o laço",
          "O laço é igual ao de um presente antigo. A loja usava a fita em todas as vendas."
        ],
        [
          "Ouvir quem fez a entrega",
          "“Li os itens, um por um. Quem levou a sacola assinou só o recebimento nessa lista.”",
          "Ouvir quem passou pela porta",
          "“Ouvi dizer ‘eu prometo’.” A frase veio da sala ao lado e não menciona a sacola."
        ],
        [
          "Conferir a baixa do pedido",
          "O arquivo guarda a relação de mantimentos vinculada à assinatura de entrega. A pasta de acordos não tem esse número.",
          "Somar o valor da dívida",
          "A dívida tem o mesmo valor dos itens. O recibo de quitação cita outra operação."
        ],
        [
          "Recuperar o papel-carbono",
          "Os sulcos recompõem os nomes dos mantimentos e a assinatura sob “recebi”. O campo do compromisso está limpo.",
          "Simular um favor",
          "O favor gera uma ficha igual à de uma promessa. A reprodução não distingue os motivos."
        ]
      ],
      "14": [
        [
          "Examinar o molde preservado",
          "O molde perdeu os dois cantos de trás. A única diferença, o corte no salto, fica nessa área.",
          "Comparar a cor da lama",
          "A argila escura parece vir do jardim. O mesmo barro aderiu aos dois pares guardados juntos."
        ],
        [
          "Ouvir o sapateiro",
          "“Consertei o salto de um dos dois pares iguais. Na impressão que me trouxeram faltava justo esse trecho.”",
          "Ouvir o vendedor",
          "“Vendi dois tamanhos.” A nota da loja mostra que houve uma troca antes da entrega."
        ],
        [
          "Mapear as áreas preservadas",
          "Os sulcos e as dimensões coincidem nos dois modelos. A única região distinta começa onde termina o registro da pegada.",
          "Contar passos",
          "A passada parece curta. A largura do trecho obriga até quem calça maior a reduzir o passo."
        ],
        [
          "Fazer duas impressões parciais",
          "Recortadas pelo limite da marca da oficina, as duas impressões coincidem. Inteiras, só diferem no salto.",
          "Girar uma única impressão",
          "O giro produz um aparente desvio na ponta. Alinhar os eixos elimina essa diferença."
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
          "“Vi uma sombra na primeira e na última luz e perdi a do meio para uma onda. Daqui nunca distingui um rosto.”",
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
          "Na réplica, a onda cobre o segundo clarão. No primeiro e no terceiro, o contraluz reduz cada pessoa a um vulto.",
          "Repetir com o mesmo ator",
          "Um único ator reproduz os esboços. A troca entre duas pessoas com o mesmo casaco também."
        ]
      ],
      "2": [
        [
          "Ler a entrelinha",
          "Na folha, a ordem “transcrever após a chamada” acompanha o indicativo e a hora já dita no rádio.",
          "Contar rubricas",
          "Duas assinaturas dão aparência de confirmação. Uma delas acusa apenas o recebimento do turno."
        ],
        [
          "Consultar o operador de reserva",
          "“Ouvi a mensagem do farol. Segurei a página limpa para o plantonista copiar a fala.”",
          "Ouvir o turno seguinte",
          "“Também ouvi uma segunda voz.” Era a repetição do operador ao confirmar a recepção."
        ],
        [
          "Cruzar os números de origem",
          "A ficha do rádio abriu o protocolo às 21h04. Dois minutos depois o livro importou esse mesmo protocolo.",
          "Contar os lançamentos",
          "Há duas numerações de página. O índice lista o mesmo protocolo em seções diferentes."
        ],
        [
          "Repor a fita do plantão",
          "Após a chamada, o microfone aberto capta o operador ditando a mesma frase a quem escrevia no livro.",
          "Sintonizar outro canal",
          "A mesma voz chega alguns segundos depois pelo repetidor. Os dois canais usam a mesma antena do farol."
        ]
      ],
      "3": [
        [
          "Recompor o panorama",
          "No espelho do corredor, o assistente sai de mãos livres e o facho continua parado na porta.",
          "Examinar a pilha",
          "A pilha está quase gasta. Ainda assim a carga bastava para toda a duração da passagem."
        ],
        [
          "Ouvir o contrarregra",
          "“Passei pelo assistente no corredor vazio. Quando virei, a lanterna continuava brilhando na porta.”",
          "Ouvir o vigia",
          "“O ponto sumiu quando me virei.” A coluna encobre a porta a partir daquele ângulo."
        ],
        [
          "Cruzar a porta e o fotômetro",
          "Após a saída registrada aos 18 s, o sensor de luz da porta ainda recebe o mesmo facho por oito segundos.",
          "Conferir a hora arredondada",
          "Ambas as ocorrências caem no mesmo minuto. A ficha não discrimina segundos."
        ],
        [
          "Repetir a caminhada",
          "Carregar a lanterna desloca o facho. Deixá-la no apoio após a saída reproduz os oito segundos de luz fixa.",
          "Testar o reflexo da fivela",
          "A fivela dá um brilho curto no corredor. O brilho cessa ao parar a pessoa."
        ]
      ],
      "4": [
        [
          "Ampliar o espelho",
          "Na borda do espelho aparece o cabide com o casaco ao alcance de cada uma, em momentos diferentes antes das passagens.",
          "Conferir as iniciais",
          "A etiqueta confirma a dona da roupa. Não informa quem a vestiu para a travessia."
        ],
        [
          "Ouvir a responsável pelo ensaio",
          "“Antes de cruzarem, mostrei a cada uma onde estava o casaco. As duas chegaram a tocar a gola.”",
          "Perguntar ao fotógrafo",
          "“Reconheci a gola da dona.” O enquadramento corta o rosto e as mãos."
        ],
        [
          "Cruzar o cabide e a entrada",
          "O sensor de peso mostra o casaco no suporte comum nas duas entradas. Cada pessoa passou pelo suporte antes da travessia.",
          "Ler o inventário pessoal",
          "Só a dona declarou o casaco. O formulário pergunta a quem pertence, sem campo para empréstimo."
        ],
        [
          "Sobrepor trajetos ao alcance",
          "Usando as posições do ensaio, as duas alcançam a gola no cabide onde estava a peça antes das travessias.",
          "Experimentar o tamanho",
          "O ajuste parece melhor na dona. A visitante consegue fechar a peça sem dificuldade."
        ]
      ],
      "5": [
        [
          "Ler o verso das amostras",
          "Na chapa marcada com as fibras, linho e algodão refletem o clarão. A lã se perde no fundo.",
          "Comparar os botões",
          "A peça de lã tem botão claro. A faixa fotografada ocupa o punho inteiro."
        ],
        [
          "Ouvir a iluminadora",
          "“Marquei a lã, que sumiu na parede. O linho e o algodão apareceram com o mesmo brilho.”",
          "Consultar a costureira",
          "“Na vitrine o linho brilha mais.” A vitrine usa luz frontal, ao contrário da janela."
        ],
        [
          "Conferir a ordem dos quadros",
          "Só o segundo quadro ficou escuro. A ordem do ensaio era linho, lã, algodão.",
          "Ler a lista de lavagem",
          "A última peça lavada era de algodão. A ordem de lavagem difere da ordem de exibição."
        ],
        [
          "Usar a lâmpada de referência",
          "No mesmo ângulo da janela, o linho e o algodão dão a faixa clara. A lã só aparece com luz frontal.",
          "Aumentar a exposição",
          "A lã também clareia ao aumentar a exposição, mas a parede do teste fica branca demais."
        ]
      ],
      "6": [
        [
          "Revelar as fichas de voz",
          "A fita do ouvinte preserva duas senhas legíveis. Nas fichas dos postos, pertencem ao corredor e à escada.",
          "Inspecionar a fresta",
          "A fresta voltada ao pátio parece dar passagem ao som. Atrás dela há uma segunda porta fechada."
        ],
        [
          "Ouvir quem ficou na divisória",
          "“Atrás da divisória, repeti palavra por palavra o que ouvi aos 5 e aos 15 segundos. Aos 10 só ouvi vento.”",
          "Perguntar a quem falava fora",
          "“Ouvi minha própria voz voltando.” A parede do pátio também produz eco."
        ],
        [
          "Alinhar as faixas de som",
          "As duas faixas inteligíveis coincidem com os turnos da escada e do corredor. O pátio caiu no trecho de vento.",
          "Conferir o volume na origem",
          "A fala mais forte saiu do pátio. O medidor estava junto à boca de quem falava."
        ],
        [
          "Repetir a fala em cada posto",
          "Com a divisória fechada, só as frases do corredor e da escada chegam inteiras ao ouvinte.",
          "Abrir a porta externa",
          "A voz do pátio fica nítida. No ensaio original essa porta ficou fechada."
        ]
      ],
      "7": [
        [
          "Ampliar a tira de chegada",
          "O segundo sinal surge na marca de 12 s. A ponta do sapato chega à linha em 13 s.",
          "Medir a diagonal",
          "A linha reta é um segundo mais curta. A divisória impede usá-la no percurso marcado."
        ],
        [
          "Ouvir o caminhante",
          "“O segundo toque me pegou a um passo da linha. Nesse ritmo cada passo dura um segundo.”",
          "Ouvir o porteiro",
          "“Chegaram juntos.” O porteiro arredondou ambos os horários para o mesmo minuto."
        ],
        [
          "Comparar tempos absolutos",
          "A partida foi aos 40 s, o segundo toque aos 52 s e a chegada aos 53 s.",
          "Somar o tempo de espera",
          "A espera inclui um segundo antes da partida. O cronômetro oficial só corre a partir do primeiro sinal."
        ],
        [
          "Cronometrar a rota marcada",
          "Em três caminhadas, o segundo sinal soa aos 12 s e o último passo termina aos 13 s.",
          "Repetir a corrida",
          "Correndo é possível chegar antes do toque. A pergunta exige o ritmo a passo da planta."
        ]
      ],
      "8": [
        [
          "Ler as duas chapas de inspeção",
          "O selo 6 continua ligando a portinhola do jardim ao batente antes e depois da passagem. As fibras coincidem.",
          "Inspecionar a maçaneta",
          "A maçaneta está molhada. A chuva também atinge o metal sem abrir a folha."
        ],
        [
          "Ouvir a encarregada dos selos",
          "“Fiquei diante da portinhola do jardim desde o começo. O selo 6 permaneceu esticado e sem rasgo até o fim.”",
          "Ouvir o jardineiro",
          "“Ouvi a porta bater.” Há outra porta solta na varanda que bate com o mesmo vento."
        ],
        [
          "Reunir o mapa e a fita de controle",
          "O circuito do selo 6 só cobre a portinhola do jardim. O sinal permanece contínuo dos 20 aos 40 s, incluindo a passagem aos 32 s.",
          "Ordenar os passos no jardim",
          "As marcas estão dos dois lados da entrada. A foto anterior ao ensaio já registra todas elas."
        ],
        [
          "Ensaiar as três portas",
          "Na portinhola do jardim, a abertura rompe o selo 6. As outras portas deixam intacta a fita, como nas vistorias.",
          "Testar uma fita nova",
          "A nova estica. A amostra usada no ensaio é de papel frágil, sem revestimento elástico."
        ]
      ],
      "9": [
        [
          "Ler o mapa dobrado",
          "O trajeto marcado exige 16 s a passo. A faixa de áudio junto à borda delimita apenas 6 s até o clarão.",
          "Inspecionar a manga",
          "Há uma manga branca no destino. O tecido também faz parte de outro uniforme da casa."
        ],
        [
          "Ouvir quem marcou o passo",
          "“Saí aos 66. Vi o clarão aos 72 e caminhei mais dez segundos até encostar no relógio.”",
          "Ouvir quem servia água",
          "“Reconheci uma voz na cozinha.” O ensaio usa uma gravação como sinal, sem identificar quem passou."
        ],
        [
          "Projetar a chegada",
          "Partindo aos 66 s, a chegada a passo seria aos 82 s. O clarão foi aos 72 s.",
          "Incluir o tempo após o clarão",
          "O apagão continua. Esse tempo só ajudaria a chegar depois da imagem que se quer explicar."
        ],
        [
          "Repetir com áudio sincronizado",
          "No ritmo previsto, a marca do último passo aparece dez segundos depois da luz. O áudio foi reproduzido na velocidade original.",
          "Cortar caminho",
          "Por uma porta lateral o tempo diminui. O resultado não mede a rota indicada nem exclui outra pessoa."
        ]
      ],
      "10": [
        [
          "Examinar o clipe",
          "Uma foto da leitura mostra o clipe na pasta pessoal. Sob ele estão {detalhe}. A fala sozinha não explica a intenção.",
          "Ler a rubrica",
          "A marca junto à borda parece uma assinatura. É o visto de quem separou a papelada."
        ],
        [
          "Ouvir quem recolheu a pasta",
          "“Recolhi a pasta da mão dela quando terminou a frase. Vi {detalhe}.”",
          "Ouvir por trás da porta",
          "A pessoa ouviu “{privado}” e concluiu que já existia acordo. A porta fechada impediu a leitura do papel."
        ],
        [
          "Ordenar as entradas no arquivo",
          "A ficha vinculada ao áudio descreve {detalhe}. A lista e a escala foram recolhidas depois, em outra pasta.",
          "Medir a pausa",
          "Uma pausa longa sugere hesitação. A folha seguinte precisou ser descolada antes da leitura."
        ],
        [
          "Reconstituir a dobra",
          "A cópia da mesa no instante da fala encaixa no clipe só o papel com {detalhe}. A posição da dobra é única.",
          "Mudar de cadeira",
          "De costas ouve-se a frase, mas toda a pasta fica oculta. O tom de voz não autentica o documento."
        ]
      ],
      "11": [
        [
          "Encaixar as folhas da ata",
          "A indicação “oito segundos de silêncio” fica sob a pergunta sobre quem poderá usar o quarto. O assunto anterior era a luz.",
          "Ler a margem",
          "Uma anotação diz “evitou responder”. A mesma mão cortou essa frase depois de ouvir a continuação."
        ],
        [
          "Ouvir quem entrevistou",
          "“Perguntei pelo futuro do quarto e esperei oito segundos. Só depois veio a resposta sobre {interesse}.”",
          "Perguntar a uma pessoa no corredor",
          "Ela ouviu a palavra “chave” antes de entrar. O relógio da portaria situa a entrada três minutos após a pausa."
        ],
        [
          "Comparar pauta e ondas de áudio",
          "A questão da moradia começa às 9h12, seguida de oito segundos sem voz. A pauta da chave começa às 9h15.",
          "Contar palavras",
          "A resposta sobre a luz é a mais curta. O tamanho de uma resposta não mede quanto se esperou por ela."
        ],
        [
          "Sincronizar lábios e microfone",
          "Depois da pergunta sobre o destino do quarto há oito segundos sem fala. A gravação seguinte registra “{privado}”.",
          "Abafar o microfone",
          "O ensaio também produz silêncio. Na fita original o ruído da chuva continua audível durante a pausa."
        ]
      ],
      "12": [
        [
          "Conferir a tira numerada",
          "As faixas 1 e 3 coincidem com o azul das linhas. Sob a dobra, a faixa 2 é violeta.",
          "Procurar impressões no corpo da caneta",
          "Há duas marcas de dedos na caneta 1. O objeto circulou durante o ensaio."
        ],
        [
          "Ouvir quem guardou as canetas",
          "“Comparei as linhas antes de guardar tudo. Só a 2 puxava para o roxo. As outras davam o mesmo azul.”",
          "Ouvir o dono da caneta",
          "“Sempre escrevo com a 3.” Naquela mesa outras pessoas também tinham acesso a ela."
        ],
        [
          "Associar lacres às cores",
          "A tabela de retirada liga a única faixa violeta à caneta 2. A 1 e a 3 deram azul nas duas comparações.",
          "Datá-las pela compra",
          "A 3 foi comprada por último. O recibo não mostra em qual momento se usou a tinta."
        ],
        [
          "Usar papel do mesmo lote",
          "Sob a mesma luz, 1 e 3 reproduzem o azul das duas linhas. A 2 dá violeta, inclusive em papel novo.",
          "Acender a luz amarela",
          "As três cores parecem próximas. Na referência branca volta a diferença entre azul e violeta."
        ]
      ],
      "13": [
        [
          "Virar a sequência de fotos",
          "Na primeira e na última imagem da travessia a guarda olha para fora. O contato contínuo confirma que só voltou depois.",
          "Ver a imagem da porta",
          "O pé ainda aparece enquanto a porta fecha. A foto foi feita do lado de fora, depois da passagem."
        ],
        [
          "Ouvir quem filmou de cima",
          "“Vi a guarda virar. A pessoa entrou e saiu. Só então a guarda olhou de volta.”",
          "Ouvir a própria guarda",
          "“Ouvi o passo ao voltar.” O som veio da escada depois do corredor."
        ],
        [
          "Alinhar os relógios",
          "A travessia durou de 33 a 38 s, dentro do desvio de 31 a 39 s. Havia dois segundos antes e um depois.",
          "Comparar só as durações",
          "O desvio dura mais que a passagem. Isso ainda permite dois intervalos parcialmente sobrepostos."
        ],
        [
          "Repetir os quatro sinais",
          "A guarda vira, passam dois segundos, o corredor é cruzado em cinco e ainda sobra um segundo até a volta do olhar.",
          "Atrasar a saída",
          "A passagem termina tarde se a pessoa espera dois segundos a mais. O atraso não consta no ensaio registrado."
        ]
      ],
      "14": [
        [
          "Conferir a última chapa",
          "Na tira ordenada, o último quadro iluminado mostra o distintivo junto ao corrimão do patamar. Os demais já estão escuros.",
          "Ler a placa da porta",
          "A placa do posto aparece refletida no vidro. Do patamar também se vê esse reflexo."
        ],
        [
          "Ouvir a fotógrafa",
          "“Fiz a última foto quando a pessoa parou no alto dos degraus. A luz caiu logo em seguida.”",
          "Ouvir a chefia",
          "“O turno era no posto.” A chefia leu a escala sem acompanhar a ronda."
        ],
        [
          "Conciliar postos e horários",
          "A escala prevê o posto. A visão no corredor veio antes da chapa que registra o patamar, última observação com luz.",
          "Consultar a próxima ronda",
          "O roteiro manda voltar ao corredor. O corte de luz interrompeu o exercício antes dessa volta."
        ],
        [
          "Reconstituir a tomada final",
          "Na última exposição iluminada, a curva do corrimão só fica alinhada ao distintivo com a pessoa no patamar.",
          "Olhar pelo vão da porta",
          "Dali se vê o distintivo na altura do corredor. A câmera original estava um andar acima."
        ]
      ],
      "15": [
        [
          "Abrir o envelope da secretaria",
          "A instrução impressa permite fechar primeiro a urna do quarto mesmo com a urna do relógio ainda aberta.",
          "Contar os envelopes",
          "As duas cédulas vieram num envelope só, destinado ao transporte. Cada uma tem seu próprio campo de votação."
        ],
        [
          "Ouvir a presidência da reunião",
          "“São dois votos. Podemos concluir o do quarto antes de falar da responsabilidade pelo relógio.”",
          "Ouvir a família",
          "“Para mim, uma decisão depende da outra.” É uma preferência de voto, sem força para mudar a pauta."
        ],
        [
          "Conferir o regulamento",
          "Cada tema recebe contagem própria. A ordem pode ser invertida por deliberação da mesa, sem invalidar o resultado anterior.",
          "Ler a ata antiga",
          "Na última reunião os assuntos foram unidos. A regra de hoje foi aprovada depois dela."
        ],
        [
          "Simular dois resultados distintos",
          "A ata aceita registrar a moradia e fechar sua contagem com o voto sobre o relógio em branco. A segunda contagem segue disponível.",
          "Ensaiar unanimidade",
          "Votos iguais nos dois assuntos geram um placar parecido. A igualdade de totais não torna única a votação."
        ]
      ]
    }
  },
  "limites": {
    "casa": {
      "1": {
        "02": "Os convites usados dão a contagem. Falta mostrar que a equipe já tinha entrado.",
        "13": "O turno começou cedo. Ainda falta contar as pessoas com convite, uma por uma."
      },
      "2": {
        "01": "Duas fontes situam o horário no fim do trabalho. Falta descobrir que tarefa era essa.",
        "23": "Os dois indícios apontam para a pia. Não distinguem a primeira leva da última."
      },
      "3": {
        "03": "A cor e a forma identificam a tira. É preciso situar a ruptura em relação à vistoria.",
        "12": "A ordem dos fatos está clara. Ainda falta distinguir a tira do acesso da fita da caixa."
      },
      "4": {
        "02": "Há consumo na madrugada. Falta verificar se a visita abrangia esse horário.",
        "13": "A agenda deixa a madrugada livre. Falta conferir se o medidor realmente avançou nesse período."
      },
      "5": {
        "03": "O intervalo está delimitado. Falta provar que a série medida se repetiu.",
        "12": "Há regularidade e falta a data de início do trecho observado."
      },
      "6": {
        "01": "A fala ficou gravada, mas uma voz idêntica poderia ter chegado por uma linha aberta.",
        "23": "Os dois registros eliminam uma ligação externa. Também é preciso separar a fita do interfone."
      },
      "7": {
        "02": "O desenho acompanha a reconstituição. Falta identificar qual dos dois pontos corresponde ao ouvinte.",
        "13": "As fontes localizam o ouvinte. É preciso ligar a posição à cruz, sem confundi-la com o círculo."
      },
      "8": {
        "01": "O relógio marca a hora. Ainda é preciso distinguir um instante de uma vigilância contínua.",
        "23": "Houve uma passagem isolada. Para situá-la em relação ao apagão falta o horário."
      },
      "9": {
        "03": "A data da mensagem está preservada. Falta apurar se houve confirmação de presença ao escutá-la.",
        "12": "A posição atual segue incerta. Ainda falta distinguir gravação antiga de gravação feita na reunião."
      },
      "10": {
        "02": "Uma vistoria ocorreu diante da porta. É preciso conferir de onde veio a outra descrição.",
        "13": "A folha depende do livro. Falta saber se quem iniciou o registro realmente viu a marca."
      },
      "11": {
        "03": "A marca só se forma na cera dura. Falta saber se a equipe ainda estava lá quando a cera endureceu.",
        "12": "O grupo saiu antes da secagem. Falta datar a marca em relação ao endurecimento."
      },
      "12": {
        "01": "O livro permite a comparação. Falta conferir se o entregador também recebeu os totais.",
        "23": "A via externa é parcial. É preciso verificar se o arquivo interno permitia comparar as semanas."
      },
      "13": {
        "03": "Há uma lista de itens. Falta estabelecer se alguém confirmou o recebimento.",
        "12": "Alguém recebeu a sacola. Falta verificar o que o documento enumera."
      },
      "14": {
        "02": "As solas diferem no calcanhar. Falta conferir se esse detalhe ainda está legível na impressão.",
        "13": "A impressão perdeu o calcanhar. É preciso saber se o resto das solas também permitiria distingui-las."
      },
      "15": {
        "02": "As fontes confirmam o rompimento. Falta conferir se ocorreu depois da última visita.",
        "13": "O momento está delimitado. É preciso identificar o vestígio de uso e separar a roupa da gravação."
      }
    },
    "imp": {
      "1": {
        "03": "O contraluz afeta o rosto. Falta situar a interrupção entre os clarões.",
        "12": "A onda encobriu a imagem intermediária. É preciso verificar se algum rosto podia ser identificado."
      },
      "2": {
        "01": "O livro reproduz outra fonte. Falta estabelecer qual registro veio primeiro.",
        "23": "Os registros têm uma ordem conhecida. É preciso conferir se vieram da mesma observação."
      },
      "3": {
        "02": "A saída está marcada. Falta localizar a luz depois desse instante.",
        "13": "A luz permanece na porta até o segundo 26. É preciso comparar esse instante com a saída."
      },
      "4": {
        "01": "A posição do casaco é conhecida. Falta conferir quem passou pelo cabide.",
        "23": "As duas pessoas estiveram no vestíbulo. É preciso situar o casaco nesse intervalo."
      },
      "5": {
        "03": "Sabemos qual tecido some contra a parede. Falta identificar os outros dois tecidos usados.",
        "12": "A lista de tecidos está completa. É preciso descobrir qual amostra ficou escura."
      },
      "6": {
        "02": "Duas falas chegaram. Falta identificar os postos usados nesses segundos.",
        "13": "A ordem dos falantes está clara. É preciso saber quais frases chegaram ao ouvinte."
      },
      "7": {
        "03": "A duração da caminhada está estabelecida. Falta conhecer a distância temporal entre os sinais.",
        "12": "O prazo de doze segundos foi confirmado. É preciso medir o percurso a passo."
      },
      "8": {
        "01": "O selo está na portinhola. É preciso verificar se permaneceu intacto durante a passagem.",
        "23": "A integridade está demonstrada. Falta situar o selo numerado em uma das três portas."
      },
      "9": {
        "02": "O intervalo disponível é de seis segundos. Falta a duração da caminhada.",
        "13": "O trajeto exige dezesseis segundos. Falta saber quanto tempo havia até o clarão."
      },
      "10": {
        "01": "A pista identifica o papel pessoal. Falta vinculá-lo ao instante da fala.",
        "23": "A posição da pasta está confirmada. É preciso examinar o conteúdo do papel pessoal."
      },
      "11": {
        "02": "O assunto das perguntas está situado no tempo. Falta localizar a pausa no áudio.",
        "13": "O silêncio começa às 9h12. Falta descobrir qual pergunta foi feita nesse horário."
      },
      "12": {
        "01": "A amostra do meio destoa. É preciso identificar o número da caneta naquela posição.",
        "23": "A ordem dos testes foi recuperada. Falta saber qual amostra destoa das duas linhas."
      },
      "13": {
        "03": "A guarda desviou o olhar dos 31 aos 39 segundos. Falta situar o início e o fim da travessia.",
        "12": "A pessoa atravessou dos 33 aos 38 segundos. É preciso localizar o desvio de atenção."
      },
      "14": {
        "02": "O local da foto está determinado. É preciso saber se foi a última observação antes do escuro.",
        "13": "A última observação foi a fotografia. Falta localizar o ponto em que a pessoa aparece."
      },
      "15": {
        "03": "As cédulas são independentes. Falta conferir se há obrigação de decidir primeiro o caso do relógio.",
        "12": "A moradia pode vir primeiro. Falta saber se haverá votação própria ou apenas debate em uma decisão conjunta."
      }
    }
  },
  "pares": {
    "casa": {
      "1": [
        "01",
        "03",
        "12",
        "23"
      ],
      "2": [
        "02",
        "03",
        "12",
        "13"
      ],
      "3": [
        "01",
        "02",
        "13",
        "23"
      ],
      "4": [
        "01",
        "03",
        "12",
        "23"
      ],
      "5": [
        "01",
        "02",
        "13",
        "23"
      ],
      "6": [
        "02",
        "03",
        "12",
        "13"
      ],
      "7": [
        "01",
        "03",
        "12",
        "23"
      ],
      "8": [
        "02",
        "03",
        "12",
        "13"
      ],
      "9": [
        "01",
        "02",
        "13",
        "23"
      ],
      "10": [
        "01",
        "03",
        "12",
        "23"
      ],
      "11": [
        "01",
        "02",
        "13",
        "23"
      ],
      "12": [
        "02",
        "03",
        "12",
        "13"
      ],
      "13": [
        "01",
        "02",
        "13",
        "23"
      ],
      "14": [
        "01",
        "03",
        "12",
        "23"
      ],
      "15": [
        "01",
        "03",
        "12",
        "23"
      ]
    },
    "imp": {
      "1": [
        "01",
        "02",
        "13",
        "23"
      ],
      "2": [
        "02",
        "03",
        "12",
        "13"
      ],
      "3": [
        "01",
        "03",
        "12",
        "23"
      ],
      "4": [
        "02",
        "03",
        "12",
        "13"
      ],
      "5": [
        "01",
        "02",
        "13",
        "23"
      ],
      "6": [
        "01",
        "03",
        "12",
        "23"
      ],
      "7": [
        "01",
        "02",
        "13",
        "23"
      ],
      "8": [
        "02",
        "03",
        "12",
        "13"
      ],
      "9": [
        "01",
        "03",
        "12",
        "23"
      ],
      "10": [
        "02",
        "03",
        "12",
        "13"
      ],
      "11": [
        "01",
        "03",
        "12",
        "23"
      ],
      "12": [
        "02",
        "03",
        "12",
        "13"
      ],
      "13": [
        "01",
        "02",
        "13",
        "23"
      ],
      "14": [
        "01",
        "03",
        "12",
        "23"
      ],
      "15": [
        "01",
        "02",
        "13",
        "23"
      ]
    }
  },
  "desfechos": {
    "casa": [
      "A portaria retifica a lista. A equipe permanece na escala de serviço.",
      "A louça volta ao inventário. A hora de chegada terá de vir de outro registro.",
      "O responsável preserva o acesso para comparar o vestígio com a hora da vistoria.",
      "A administração pede a leitura do ramal entre as visitas.",
      "O inventário registra a mudança na rotina sem inventar um dia exato.",
      "A ata preserva o áudio e suspende a conclusão sobre presença física.",
      "O croqui marca o observador. A fonte do som continua sob investigação.",
      "A reunião corrige a legenda do avistamento e preserva o intervalo verificado.",
      "A gravação deixa de servir como lista de quem estava no cômodo.",
      "A mesa funde os dois relatos na ficha de uma única observação.",
      "O objeto entra na sequência da vistoria. A identidade de quem o usou segue aberta.",
      "A administração é chamada a explicar o que pôde observar no livro.",
      "A relação de itens vai para o inventário. A promessa exige outro documento.",
      "A equipe preserva as duas hipóteses até recuperar a marca de desgaste.",
      "A vistoria passa a registrar uso recente. A identidade do ocupante fica resguardada."
    ],
    "imp": [
      "A janela continua na planta como ponto observado. A ata admite a troca de ocupantes.",
      "O livro cita a transmissão do vigia. A observação só é contada uma vez.",
      "A ronda deixa de usar a luz como confirmação da presença da guarda.",
      "As duas pessoas continuam na reconstituição do vestuário.",
      "A perícia guarda as duas amostras. O clarão não identifica uma profissão.",
      "A equipe conserva os dois pontos de escuta na planta.",
      "A ata distingue a caminhada medida de um trajeto mais rápido.",
      "A vistoria retira uma passagem do ensaio. Os demais acessos continuam em exame.",
      "A mesa descarta a caminhada ensaiada e pede outra medida antes de excluir alguém.",
      "O documento é guardado com o depoimento. A intenção fica para o debate.",
      "A pergunta que antecedeu a pausa entra na ata sem atribuir culpa pelo silêncio.",
      "A perícia conserva as canetas compatíveis e pede uma amostra de referência.",
      "A guarda retifica o intervalo observado. A autoria da distração continua aberta.",
      "A ronda corrige a última posição verificada e conserva o trecho sem testemunha.",
      "O uso do quarto vai a uma votação própria. A decisão não depende da acusação."
    ]
  },
  "duvidas": {
    "casa": [
      [
        "A equipe já estava na casa ou entrou depois dos convidados?",
        "Entraram seis ou sete pessoas com convite?"
      ],
      [
        "A anotação das 17h se refere à lavagem da louça ou ao serviço de chá?",
        "A ficha das 17h marca a primeira leva ou a última?"
      ],
      [
        "A tira se rompeu durante a vistoria ou depois dela?",
        "A tira rasgada no acesso era a azul ou a verde?"
      ],
      [
        "O consumo ocorreu durante uma visita ou entre as duas visitas?",
        "O medidor avançou à tarde ou de madrugada?"
      ],
      [
        "O consumo foi isolado ou se repetiu ao longo da semana?",
        "A série começou na semana da estrela ou na anterior?"
      ],
      [
        "Uma ligação externa poderia explicar a voz ou essa linha estava fechada?",
        "A sequência de estalo e nome já existia na secretária ou só apareceu às 21h31?"
      ],
      [
        "As marcas dos pés indicavam o lugar de quem ouviu ou de quem fez o ruído?",
        "Qual símbolo ficava sobre as marcas dos pés, a cruz ou o círculo?"
      ],
      [
        "A ronda documenta uma passagem isolada ou vigilância contínua da janela?",
        "A passagem ocorreu às {hora} ou às {outro}?"
      ],
      [
        "O registro confirma a presença da pessoa às 21h31 ou só a menção do nome?",
        "A mensagem foi gravada antes ou durante a reunião?"
      ],
      [
        "A segunda pessoa também viu o risco ou só repetiu a descrição?",
        "O autor do primeiro registro viu a marca ou anotou algo que ouviu?"
      ],
      [
        "A equipe ainda estava na casa quando a cera endureceu ou já tinha saído?",
        "O anel se formou na cera fresca ou na cera já dura?"
      ],
      [
        "O recibo do entregador mostrava os totais semanais ou só a remessa dele?",
        "O arquivo interno reunia os totais das duas semanas ou só de uma?"
      ],
      [
        "A folha confirma o recebimento da sacola ou só o envio?",
        "O papel listava os mantimentos ou registrava a quitação de uma dívida?"
      ],
      [
        "A impressão preservou ou perdeu a região do calcanhar?",
        "As solas também diferem na ponta ou só no salto?"
      ],
      [
        "A tira já estava rompida na saída do grupo ou se rompeu depois?",
        "O que se rompeu foi a tira do lençol ou o lacre da gravação?"
      ]
    ],
    "imp": [
      [
        "A onda encobriu a janela no segundo clarão ou no terceiro?",
        "O vigia distinguiu traços do rosto ou apenas o contorno?"
      ],
      [
        "A transmissão antecedeu o registro escrito ou ocorreu depois dele?",
        "O livro e a transmissão vieram de uma ou de duas observações?"
      ],
      [
        "A luz da porta continuou acesa depois do segundo 18 ou já tinha apagado?",
        "O assistente saiu antes do segundo 26 ou ainda estava na porta nesse instante?"
      ],
      [
        "As duas pessoas passaram ao alcance do cabide ou só uma delas?",
        "O casaco já estava no cabide antes das travessias ou foi colocado depois?"
      ],
      [
        "A seda entrou no ensaio ou ficou de fora?",
        "A manga de lã produziu uma faixa clara ou sumiu no fundo?"
      ],
      [
        "A deixa dos 10 segundos foi para o pátio ou para outro posto?",
        "Aos 10 segundos o ouvinte entendeu a frase ou ouviu apenas vento?"
      ],
      [
        "O segundo sinal soou antes de completar 13 segundos ou só a partir daí?",
        "A caminhada durou até 12 segundos ou levou mais tempo?"
      ],
      [
        "O selo 6 ficou intacto ou se rompeu durante a passagem?",
        "O selo 6 estava na portinhola do jardim ou em outra porta?"
      ],
      [
        "A caminhada durou no máximo seis segundos ou exigiu mais tempo?",
        "Entre a voz e o clarão passaram menos de 16 segundos ou pelo menos 16?"
      ],
      [
        "Ao falar, a Acompanhante segurava a pasta pessoal ou uma das outras duas?",
        "O documento pessoal trazia {detalhe} ou tinha outro conteúdo?"
      ],
      [
        "Os oito segundos de silêncio começaram às 9h12 ou em outro horário?",
        "Às 9h12 se discutia o destino do quarto ou outro assunto?"
      ],
      [
        "A amostra do meio era da caneta 2 ou de outra caneta?",
        "A amostra que destoava era a do meio ou uma das pontas?"
      ],
      [
        "A pessoa já estava no corredor no segundo 31 ou entrou depois?",
        "A guarda voltou a olhar o corredor até o segundo 38 ou só depois?"
      ],
      [
        "Houve outra observação após a foto ou ela foi a última?",
        "A imagem situa a pessoa no patamar ou em outro ponto?"
      ],
      [
        "A decisão do quarto pode vir primeiro ou precisa esperar a do relógio?",
        "O quarto e o relógio têm votos separados ou uma única votação?"
      ]
    ]
  },
  "olhares": {
    "casa": [
      [
        "Separei os papéis da portaria pelo tipo de corte. Só os canhotos têm uma borda picotada. Ainda preciso conferir os carimbos.",
        "Contar os canhotos carimbados",
        "Na copa, reconheci gente da equipe pela voz. Eu estava de costas para o portão. Quem levou o chá devia ver melhor.",
        "Ouvir quem serviu o chá"
      ],
      [
        "Inclinei a ficha das 17h. Sob a gota, ainda leio as duas últimas letras de uma palavra, “ma”. O nome da tarefa ficou encoberto.",
        "Ampliar a palavra sob a gota",
        "Vi a pessoa de plantão enxugar as mãos para anotar a hora. Fiquei sem jeito de perguntar se já podia recolher a bandeja.",
        "Ouvir quem anotou a hora na copa"
      ],
      [
        "Na beirada do acesso, recolhi um fio preso à cola. Guardei a amostra longe da fita da caixa. Não presenciei a ruptura.",
        "Examinar os fios da tira rasgada",
        "Ajudei a guardar as ferramentas. Vi quem fazia a vistoria correr os dedos pelas duas fitas. Saí antes de saber o resultado.",
        "Ouvir quem conferiu as fitas"
      ],
      [
        "Pus as duas fotos do hidrômetro lado a lado. O último algarismo mudou. Preciso ampliar os horários na borda.",
        "Comparar as leituras e os horários",
        "Lembro de quem veio devolver as chaves porque me despedi à luz do dia. Deixei a próxima entrega com outra pessoa.",
        "Ouvir quem recebeu as chaves"
      ],
      [
        "Abri o primeiro rolo pela ponta presa à cinta. Senti um recorte na borda. Na frente, nem com a lupa consegui ler os números.",
        "Verificar a perfuração da cinta",
        "Eu me revezava com quem lia o medidor à noite. No começo, já ouvia “subiu de novo” na troca de turno. Não lembro as datas.",
        "Ouvir quem viu as primeiras leituras"
      ],
      [
        "Anotei um estalo logo antes do nome. Os três cabos terminam na mesma caixa. De frente para ela, não vejo qual entrada está ativa.",
        "Comparar o estalo com a fita",
        "Quem estava comigo mexeu os lábios junto com a voz, como se já soubesse o nome. Não quis perguntar de onde conhecia aquilo.",
        "Ouvir quem reconheceu a sequência"
      ],
      [
        "Alinhei o croqui às juntas do piso. As duas marcas ficam a um passo de distância. Ainda falta encaixar os contornos dos pés.",
        "Sobrepor o croqui às marcas do piso",
        "Vi a pessoa que ouviu a respiração refazer a postura no ensaio. Ficou com os braços colados ao corpo. Eu não via os pés.",
        "Perguntar onde a pessoa ficou de pé"
      ],
      [
        "Na foto da janela, localizei um mostrador bem na borda. Na minha cópia reduzida, consigo ler as horas, mas não os minutos.",
        "Ler o relógio na borda da foto",
        "Durante a ronda, vi uma pessoa levantar o pulso junto à janela. Eu queria saber o que ela tinha visto, mas deixei pra depois.",
        "Ouvir quem consultou o relógio"
      ],
      [
        "Localizei uma emenda no trecho com o nome. A impressão do selo atravessa a junção. No meu recorte só aparece parte da data.",
        "Datar o selo sobre a emenda",
        "Quando ouvi o nome, olhei para quem estava junto da caixa de som. Eu ia perguntar se tinha visto alguém. Achei melhor não sugerir um rosto.",
        "Perguntar quem estava à vista"
      ],
      [
        "Passei o dedo pelo verso do desenho no livro. O traço tem relevo. Ainda não comparei a textura com a do metal.",
        "Examinar o decalque no livro",
        "Quando cheguei à mesa, quem preenchia a folha avulsa estava com o livro aberto. Não sei se passou pela porta antes.",
        "Ouvir quem preencheu a folha"
      ],
      [
        "Sob luz lateral, vi pequenas lascas no contorno do anel. Não medi quanto tempo a cera levou para secar.",
        "Examinar as bordas do anel",
        "Na saída, vi que uma pessoa da limpeza tinha sujado a ponta do pano de cera. Guardei o pano sem perguntar onde ela tinha encostado.",
        "Perguntar como estava a cera na saída"
      ],
      [
        "Segui a linha do picote entre o recibo e a parte presa ao livro. Vejo duas colunas na página interna. Os títulos ficaram fora da cópia.",
        "Conferir as colunas do livro interno",
        "No escritório, a funcionária voltava uma página a cada soma. Fiquei na porta. Não gosto que pensem que espio as contas.",
        "Ouvir quem fez os fechamentos"
      ],
      [
        "Na parte de cima da folha presa à sacola, li “leite”. O grampo segura uma dobra que esconde o fim do texto.",
        "Ler o trecho acima da dobra",
        "Vi uma caneta passar de mão em mão junto com a sacola. Dei espaço para a pessoa pegar as alças e perdi de vista a folha.",
        "Ouvir quem acompanhou a entrega"
      ],
      [
        "Fiz coincidir os sulcos da frente das duas solas da oficina. Ainda não examinei os saltos nem o recorte da impressão.",
        "Comparar as solas do ensaio",
        "Quem recebeu a impressão da oficina pediu para ver o resto da marca. Tive receio de ter perdido um pedaço no transporte.",
        "Perguntar que parte da marca chegou"
      ],
      [
        "Na dobra do lençol encontrei fiapos misturados a papel. Registrei a posição antes de separar o material. Não sei a data.",
        "Examinar os fios presos ao papel",
        "Ajudei a contar o grupo na saída. Quem cuidou da cama voltou de manhã e me chamou. Não cheguei a ver o que tinha mudado.",
        "Ouvir quem voltou de manhã"
      ]
    ],
    "imp": [
      [
        "Separei dois esboços da janela. Os cortes levaram os números das margens. Ainda falta ver o que o lápis marcou à altura do rosto.",
        "Examinar os traços dos esboços",
        "Na lancha, vi o vigia se encolher quando a água subiu. Fiquei de olho nele, com medo de que caísse. Perdi a janela de vista.",
        "Perguntar ao vigia quando viu o vulto"
      ],
      [
        "Copiei o indicativo na margem da página. Na fita, reconheci as primeiras sílabas. Não anotei a hora de nenhum dos dois registros.",
        "Confrontar os indicativos do farol",
        "No plantão, ouvi uma segunda voz repetir a frase. Podia ser alguém confirmando que ouviu bem. Eu não via a janela dali.",
        "Perguntar ao plantão quem viu a cena"
      ],
      [
        "Marquei na foto a linha da soleira sob o sapato do assistente. Só tenho o recorte dos pés, sem a indicação dos segundos.",
        "Ler o tempo na foto da soleira",
        "Fiquei com quem vigiava o facho na porta. A gente combinou um aceno assim que a luz sumisse. Eu não estava com o cronômetro.",
        "Ouvir quem marcou o fim da luz"
      ],
      [
        "Pelo vidro, distingui a curva de um gancho por cima da gola. O reflexo termina antes de mostrar onde o gancho fica preso.",
        "Localizar o casaco na foto inicial",
        "Ouvi a visitante perguntar onde deixar as coisas. Quem arrumava a cena apontou para o vestíbulo. Não vi se o casaco já estava lá.",
        "Ouvir quem pendurou o casaco"
      ],
      [
        "Identifiquei a lã pela etiqueta na chapa. No meu recorte só aparece um botão claro junto à margem. O punho ficou de fora.",
        "Examinar o punho de lã na chapa",
        "Vi quem levou as mangas para o ensaio voltar com uma delas no braço. Achei que eu tivesse separado tecido a mais. Não vi qual voltou.",
        "Conferir a entrega com quem a fez"
      ],
      [
        "Na gravação junto à divisória, marquei um trecho de vento entre duas vozes. Ainda não conferi se dá para entender cada palavra.",
        "Escutar a fita nos três instantes",
        "Ajudei a distribuir as pessoas pelos três postos. Vi quem dava as deixas levantar a mão a cada vez. Da minha posição eu não ouvia as frases.",
        "Ouvir quem chamou os três postos"
      ],
      [
        "Segui o traço da planta até a divisória. Dali em diante começa outra medida. No meu recorte só aparece o primeiro tempo, oito segundos.",
        "Somar os trechos da planta",
        "Acompanhei a contagem nos dedos de quem dava os sinais. Depois de dez, vi começar uma nova contagem. Não enxergava a chegada.",
        "Ouvir quem acionou os sinais"
      ],
      [
        "Na ampliação da montagem, li o número 6 na fita que atravessa uma fresta. O recorte deixa de fora os contornos da porta.",
        "Localizar o selo 6 na foto da maquete",
        "Segurei a caixa enquanto colavam as fitas. Quem montava a maquete pediu a 6 para vedar uma fresta. Eu só via a parte de cima.",
        "Perguntar onde colaram a fita 6"
      ],
      [
        "Na tira de controle, marquei o início da voz aos 66 segundos. A faixa clara caiu do outro lado da dobra. Não medi a caminhada.",
        "Medir o intervalo na tira de controle",
        "Na décima batida, saí do caminho para o auxiliar não perder o passo. Ouvi que ele continuou contando. Não sei até quanto.",
        "Perguntar quanto durou a caminhada"
      ],
      [
        "Marquei a posição do clipe na pasta pessoal. Na imagem, a dobra da capa encobre parte do que está preso ali. Não presenciei a leitura.",
        "Examinar o conteúdo da pasta pessoal",
        "Antes da reunião, vi a Acompanhante mostrar uma folha a alguém e dobrá-la de novo quando me aproximei. Não insisti em ler.",
        "Ouvir quem viu a folha de perto"
      ],
      [
        "Achei três horários na pauta da manhã. O primeiro é 9h10. Nenhuma linha traz a duração da resposta nem a da pausa.",
        "Ler os temas e horários da pauta",
        "Quase interrompi a Acompanhante naquele silêncio. Quem marcava o tempo me fez sinal para esperar. Eu tinha perdido a pergunta.",
        "Perguntar a que horas veio o silêncio"
      ],
      [
        "Sob luz branca, distingui um tom violeta nas amostras. Recebi três recortes soltos, sem a ordem em que aparecem na tira.",
        "Comparar as três faixas com as linhas",
        "Ouvi duas pessoas discutirem se um dos traços já puxava para o roxo. Não consegui ver para qual amostra apontavam.",
        "Ouvir quem comparou as tintas"
      ],
      [
        "Separei os quadros em que o rosto da guarda muda de direção. Os segundos estão impressos na base. A câmera não alcança o corredor.",
        "Ler os tempos do desvio na câmera",
        "Na outra ponta, alguém acompanhava a travessia olhando só para os sapatos. Eu olhei para fora com o ruído e perdi a entrada.",
        "Ouvir quem observou os passos"
      ],
      [
        "Recortei a área em volta do distintivo. Uma barra de metal faz uma curva bem ao lado. Não há relógio nesse pedaço da foto.",
        "Identificar a curva junto ao distintivo",
        "Alguém me chamou para ver a pessoa que passava no corredor. Quando me virei, ouvi o disparo da câmera. Não sei onde ela parou.",
        "Ouvir quem viu a ronda no corredor"
      ],
      [
        "Abri o envelope da secretaria. As folhas estavam juntas, com títulos diferentes. Ainda não conferi os campos de votação.",
        "Conferir as cédulas da secretaria",
        "A Acompanhante ainda esperava uma resposta sobre o quarto quando ouvi a mesa falar em mudar a ordem. Fui buscar água e perdi o resto.",
        "Perguntar à mesa o que pode vir antes"
      ]
    ]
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
    if(ctx && novo===k && turno===chaveTurno(ctx)&&origemDaNoite()===origemDaNoite(o)){
      ctx=o;anterior=o.modo==='noite'&&o.anterior?.parecer?o.anterior:null;return resumo();
    }
    sair();k=novo;ctx=o;
    casa=livro.modos[o.modo];menu=livro.bancos[casa.banco];
    arquivo=ler(k);
    if(!arquivo || !Array.isArray(arquivo.historico))arquivo={historico:[],seq:0,pares:[],funcao:0};
    // Cada edição dos autos mantém as assinaturas e arquiva esboços incompatíveis.
    if(arquivo.edicao!==2){
      const velha=arquivo.atual;
      if(velha&&!velha.fim&&velha.leads?.length)arquivo.esboco=velha.leads.map(l=>l.texto);
      arquivo.atual=null; arquivo.edicao=2;
    }
    restaurarVias();
    if(arquivo.atual&&arquivo.atual.personagem==null)arquivo.atual.personagem=String(o.personagem??'');
    if(!arquivo.atual || turno!==arquivo.atual.turno || (arquivo.atual.contextoNoite&&arquivo.atual.contextoNoite!==origemDaNoite())) nova(arquivo.atual?.fim?(arquivo.atual.indice+1)%menu.length:arquivo.atual?.indice);
    else {ficha=arquivo.atual;ficha.ciclo??=arquivo.seq+1;ficha.turno=turno;salvar();}
    anterior=o.modo==='noite'&&o.anterior?.parecer ? o.anterior:null;
    return resumo();
  }
  function nova(indice=arquivo.seq%menu.length) {
    const abertura=Date.now();
    const ultimaAta=arquivo.atual;
    const ciclo=ultimaAta?.turno===chaveTurno(ctx)&&ultimaAta.contextoNoite===origemDaNoite()&&ultimaAta.ciclo!=null?ultimaAta.ciclo:arquivo.seq+1;
    ficha=arquivo.atual={ciclo,turno:chaveTurno(ctx),indice,abriu:abertura,leads:[],rascunho:null,decisao:null,confianca:'',fim:false,desvios:0,par:[],operacoes:[],papel:arquivo.funcao};
    const visitas=arquivo.historico.filter(x=>x.partida===indice+1).length;
    const anteriorOlhar=arquivo.historico.slice().reverse().find(x=>x.partida===indice+1&&Number.isInteger(x.olhar));
    const chavePessoa=String(ctx.personagem??ctx.pessoa??'local');
    // O primeiro contato acompanha a ocupação do personagem. A cada
    // reabertura muda o contato, mesmo que o participante mantenha o papel.
    const ponto=contatoInicial(chavePessoa);
    ficha.olhar=anteriorOlhar?(anteriorOlhar.olhar+1)%3:(ponto+indice+visitas)%3;
    ficha.visitas=visitas;
    ficha.contextoNoite=origemDaNoite();
    ficha.personagem=String(ctx.personagem??'');
    face=0;status='';painel=0;mao=null;salvar();
  }
  function dados(){
    const v=livro.variantes[String(ctx.variante)]||livro.variantes.base||{};
    const tags=Object.assign({peso:ctx.peso,atraso:ctx.atraso,margem:60-Number(ctx.atraso||0)},v,livro.bio?.[ctx.personalidade]||livro.bio?.guardia||{});
    const preencher=x=>String(x).replace(/\{(\w+)\}/g,(_,ch)=>tags[ch]??'—');
    const card=menu[ficha.indice].map(preencher);
    const ramos=livro.diligencias[casa.banco]?.[ficha.indice+1]?.map(d=>d.map(preencher));
    const consequencia=preencher(livro.desfechos[casa.banco][ficha.indice]);
    const olhares=livro.olhares[casa.banco][ficha.indice].map(preencher);
    const duvidas=livro.duvidas[casa.banco][ficha.indice].map(preencher);
    return {consequencia,ramos,olhares,duvidas,q:card[0],fato:card[1],teses:[card[2],card[3],card[8]],obs:card.slice(4,8)};
  }
  function origens(){return [...new Set(ficha.leads.map(l=>l.origem))];}
  function matriz(i=ficha.indice){return livro.pares[casa.banco][i+1];}
  function codigoPar(a,b){return [a%4,b%4].sort().join('');}
  function serve(a,b,i=ficha.indice){
    if(![a,b].every(n=>Number.isInteger(n)&&n>=0&&n<=7)||a===b)return false;
    // A diligência suplementar acompanha a pista de origem. As quatro
    // observações iniciais também permitem confrontos entre vias.
    return a>=4||b>=4 ? a%4===b%4 : matriz(i).includes(codigoPar(a,b));
  }
  function fragilidade(par=ficha.par){
    if(par.length<2)return 'Há apenas uma origem citada.';
    if(serve(...par))return '';
    if(par.some(n=>n>=4))return 'A diligência complementar precisa acompanhar a pista que deu origem à verificação.';
    return livro.limites[casa.banco][ficha.indice+1][codigoPar(...par)]||'As duas pistas deixam a mesma questão em aberto.';
  }
  function orcamento(){
    const o=origens(),semPar=o.length>0&&!o.some(a=>o.some(b=>serve(a,b)));
    if(!ficha.reserva&&semPar&&ficha.operacoes.length>=3)ficha.reserva=true;
    return (casa.tardia?.includes(ficha.indice)||ficha.desvios>=2||ficha.reserva?4:3)+(ficha.extra||0);
  }
  function pontosLivres(){return Math.max(0,orcamento()-ficha.operacoes.length);}
  const siglas=['M','T','L','E'];
  function chave(i){return (ficha.indice+1)+'·'+siglas[i%4]+(i>=4?'2':'');}
  function lerFonte(codigo,i){
    const m=/^(\d+)·([MTLE])(2?)$/.exec(codigo);
    return m&&Number(m[1])===i+1?siglas.indexOf(m[2])+(m[3]?4:0):-1;
  }
  function nomesVias(indices){
    return rotas.filter((_,r)=>indices.some(n=>n>=0&&n%4===r));
  }
  // A via de entrada continua em "rota". Só o par citado comprova uma via.
  function viaDoPar(indices,i){
    if(indices.length!==2||!serve(indices[0],indices[1],i))return '';
    const nomes=nomesVias(indices);
    return nomes.length===1?nomes[0]:'Mista · '+nomes.join(' + ');
  }
  function explorar(i,nomes){
    const anteriores=arquivo.exploradas[i]||[];
    arquivo.exploradas[i]=rotas.filter(r=>anteriores.includes(r)||nomes.includes(r));
  }
  function progressoVias(i=ficha.indice){
    const pares=arquivo.pares.filter(p=>p.startsWith((i+1)+'·'));
    const vias=pares.map(p=>viaDoPar(p.split('/').map(c=>lerFonte(c,i)),i));
    const exploradas=arquivo.exploradas[i]||[];
    return {exploradas,sustentadas:rotas.filter(r=>vias.includes(r)),
      mistas:vias.filter(v=>v.startsWith('Mista')).map(v=>v.slice('Mista · '.length)),pares};
  }
  // Os pares acumulados sobrevivem ao limite local de 90 atas. Em versões
  // antigas, uma consulta sem ata nem par preservado não pode ser inferida.
  function restaurarVias(){
    arquivo.exploradas??={};
    arquivo.validas??={};
    const pares=new Set();
    function incorporar(i,par){
      if(!menu[i]||!Array.isArray(par))return '';
      const indices=par.map(c=>lerFonte(c,i)),via=viaDoPar(indices,i);
      if(via){
        pares.add(par.slice().sort().join('/'));
        arquivo.validas[i]=true;
        explorar(i,nomesVias(indices));
      }
      return via;
    }
    for(const p of arquivo.pares||[]){
      if(typeof p==='string')incorporar(Number(p.split('·')[0])-1,p.split('/'));
    }
    for(const h of arquivo.historico){
      const i=h.partida-1;
      if(!menu[i])continue;
      h.viasExploradas=nomesVias((h.origens||h.fontes?.map(l=>l.chave)||[]).map(c=>lerFonte(c,i)));
      if(!h.viasExploradas.length&&rotas.includes(h.rota))h.viasExploradas=[h.rota];
      explorar(i,h.viasExploradas);
      h.viaSustentada=h.pontos===3?incorporar(i,h.par):'';
    }
    arquivo.pares=[...pares];
  }
  function tituloFonte(i){return i<4?fonte[i]:dados().ramos[i-4][0];}
  function resumo(){
    if(!ficha) return {estado:'aberto',parecer:'',pontos:0,origens:[],rota:'',confianca:''};
    const card=dados(),o=origens(),assinado=ficha.decisao!=null;
    const parValido=ficha.par.length===2 && ficha.par.every(i=>o.includes(i)) && serve(...ficha.par);
    const valido=assinado && ficha.decisao===0 && parValido;
    const limite=ficha.ressalva;
    // Com provas insuficientes a devolutiva é igual para todas as hipóteses.
    const estado=limite?(limite.pontos?'limite':'pendente'):!assinado?'aberto':ficha.par.length<2?'hipotese':valido?'sustentado':'rever';
    const parecer=limite?(limite.pontos?'Limite demonstrado. '+limite.duvida+' Verificação proposta — '+limite.proxima+'.':'Conclusão suspensa.'):assinado?card.teses[ficha.decisao]:'';
    const p=perspectiva();
    return {estado,parecer,pontos:limite?limite.pontos:valido?3:0,origens:o.map(chave),rota:rotas[o[0]]||'',confianca:ficha.confianca,
      viasExploradas:nomesVias(o),viaSustentada:valido?viaDoPar(ficha.par,ficha.indice):'',dicasRecebidas:ficha.dicasRecebidas||0,
      pergunta:card.q,partida:ficha.indice+1,perfil:funcoes[ficha.papel],desvios:ficha.desvios,acoes:ficha.operacoes.length,
      hipotese:ficha.rascunho==null?'':card.teses[ficha.rascunho],revisao:assinado&&ficha.rascunho!==null&&ficha.decisao!==ficha.rascunho,
      par:ficha.par.map(chave),inedito:!!ficha.inedito,limite:limite&&!limite.duvida?'':limite&&ficha.par.length===1?'A segunda consulta não acrescentou uma origem independente.':assinado?fragilidade():'',
      contextoNoite:ficha.contextoNoite||origemDaNoite(),personagem:ficha.personagem||'',
      ressalva:limite||null,olhar:p.tipo,relato:marcos()?'':p.fala,auxilio:ficha.ajuda||'',
      efeito:limite?limite.retorno:!assinado?'':valido?card.consequencia:!parValido?'A mesa aguarda um confronto de provas para avaliar a hipótese.':'A mesa devolve a conclusão para revisão. Os registros continuam válidos.',
      fez:ficha.usou||'',oficina:ficha.oficina||null,entrada:ficha.abriu,certezaInicial:ficha.antes||'',
      angulo:p.nome,consultas:ficha.leads.map(l=>l.hora),orcamento:orcamento()};
  }
  function gravarAta() {
    if(ficha.fim || ficha.decisao==null)return;
    const r=resumo(), par=r.par.slice().sort().join('/');
    explorar(ficha.indice,r.viasExploradas);
    if(r.pontos===3 && !arquivo.pares.includes(par)){ficha.inedito=true;arquivo.pares.push(par);}
    ficha.fim=true;
    const entry={...resumo(),ciclo:ficha.ciclo,aposConsulta:ficha.aposConsulta??1,fontes:ficha.leads.map(l=>({chave:chave(l.origem),titulo:l.eco?'Pista inconclusiva':tituloFonte(l.origem),nota:l.texto,recuperadaDe:l.de||null})),caminho:ficha.operacoes.slice(),hora:Date.now(),registro:ficha.diario||{},provisorio:ficha.provisorio||'',reuso:!!ficha.reuso};
    arquivo.historico.push(entry);arquivo.historico=arquivo.historico.slice(-90);arquivo.seq++;
    arquivo.validas??={};
    if(entry.pontos===3)arquivo.validas[ficha.indice]=true;
    salvar();
  }
  function fecharPartida(){
    if(!ctx)return resumo();
    if(ficha.decisao!=null)gravarAta();
    sair();return resumo();
  }
  function lancar(i,eco=false) {
    if(ficha.fim||marcos()||!pontosLivres()||!Number.isInteger(i)||i<0||i>7)return;
    if(i>=4 && (eco||!dados().ramos||!origens().includes(i-4)))return;
    const o=origens(),card=dados();
    if(eco && (i===0&&ficha.antecipou||!o.includes(i)||ficha.leads.some(l=>l.eco&&l.origem===i)))return;
    if(!eco && o.includes(i))return;
    const texto=eco ? (card.ramos?.[i][3] || [
      'A ampliação usa o mesmo negativo. O recorte deixa de fora as bordas que permitiriam conferir o contexto.',
      'A outra voz parece confirmar o fato. Ao conferir os horários, descobre-se que ela ouviu o primeiro relato no rádio.',
      'O total do relatório coincide com o primeiro registro. A planilha apenas importou a mesma linha.',
      'O laudo reproduz o resultado anterior. A oficina não repetiu o ensaio com outro controle.'
    ][i]) : i>=4 ? card.ramos[i-4][1] : card.obs[i];
    ficha.leads.push({origem:i,eco,texto,hora:Date.now()});
    explorar(ficha.indice,[rotas[i%4]]);
    ficha.operacoes.push((eco?'via ':'')+chave(i));
    if(i<4)ficha.foco=i;
    if(eco)ficha.desvios++;
    if(ficha.operacoes.length===1)ficha.primeira=i;
    status=eco?(pontosLivres()?'A pista abriu um desvio. A origem ainda precisa de confirmação.':'Consultas esgotadas. Confira as origens antes de assinar.'):'';
    if(eco&&ficha.desvios===2)status+=' Uma consulta de revisão foi reservada.';
    if(ficha.operacoes.length===3&&pontosLivres()&&ficha.reserva)status='Ainda falta um confronto pertinente. Uma consulta de revisão foi reservada.';
    etapa='campo';painel=1;mao=null;delete ficha.minuta;salvar();
  }
  function redigir(i){
    if(ficha.fim||!ficha.leads.length||![0,1,2].includes(i))return;
    if(ficha.rascunho===null){ficha.rascunho=i;ficha.aposConsulta=ficha.leads.length;etapa='campo';painel=1;}
    else {mao=ficha.minuta=i;etapa='ata';}
    salvar();
  }
  function assinar() {
    if(ficha.fim || mao===null || !ficha.confianca || !ficha.par.length || bloqueio)return;
    bloqueio=true;ficha.decisao=mao;gravarAta();etapa='fim';bloqueio=false;
  }
  function esperaAnexo(n=ficha.indice){
    return !!(casa.requerAnexo?.includes(n+1)&&livro.variantes[ctx.variante]?.tardia&&typeof ctx.anexo==='function'&&!ctx.anexo());
  }
  function falta(n){
    return typeof ctx.capitulo==='function'?Math.max(0,Number(casa.minimo?.[n]||0)-Number(ctx.capitulo()||0)):0;
  }
  function marcos(){
    if(esperaAnexo())return 100;
    if(typeof ctx.capitulo!=='function')return 0;
    return Math.max(0,Number(casa.minimo?.[ficha.indice]||0)-Number(ctx.capitulo()||0));
  }
  function bot(acao,t,classe='',des=false){return '<button type="button" data-a="'+acao+'" class="'+classe+'" '+(des?'disabled':'')+'>'+t+'</button>';}
  function inf(t){return '<p class="mi">'+escape(t)+'</p>';}
  function bloco(t){return '<p class="paper">'+escape(t)+'</p>';}
  function abas(){
    const itens=ficha.fim?[['ata','Parecer'],['arquivo','Histórico']]:[['campo','Pistas'],['ata','Parecer'],['arquivo','Histórico']];
    return itens.map(([id,t])=>bot(id,t,(etapa===id||(['fim','limite'].includes(etapa)&&id==='ata'))?'ativo':'',id==='ata'&&ficha.rascunho==null&&!ficha.fim)).join('');
  }
  function conclusao(x){
    const nomes={aberto:'Em aberto',rever:'Rever conclusão',hipotese:'Hipótese sem confronto',sustentado:'Conclusão sustentada',limite:'Limite demonstrado',pendente:'Decisão em aberto'};
    return '<div class="label">'+nomes[x.estado]+' · '+x.pontos+'/3</div>'+bloco(x.ressalva?.pontos?x.ressalva.duvida+' Verificação proposta — '+x.ressalva.proxima+'.':x.parecer)+(x.efeito?'<div class="retorno">'+escape(x.efeito)+'</div>':'');
  }
  function percurso(x){
    return inf([nomeOrigem(x.contextoNoite),x.angulo,x.perfil,x.rota?'Entrada pela via '+x.rota:'',x.confianca,x.par?.length?'Fontes citadas '+x.par.join(' + '):''].filter(Boolean).join(' · '))+
      (x.viaSustentada?inf('Conclusão pela via '+x.viaSustentada+(x.inedito?' · combinação inédita':'')):'')+
      (x.dicasRecebidas?inf('Dicas solicitadas · '+x.dicasRecebidas):'')+
      (x.limite?inf(x.limite):'')+
      (x.auxilio?inf(x.auxilio):'')+(x.fez?inf('Contribuição · '+x.fez):'')+(x.oficina?inf(x.oficina.modo+' · '+x.oficina.observacao):'');
  }
  function relatorio(x){return conclusao(x)+percurso(x);}
  function opcoes(card){
    return '<div class="stack">'+misturar([0,1,2],k+'|'+arquivo.seq).map(i=>bot('t'+i,escape(card.teses[i]),mao===i?'ativo':'')).join('')+'</div>';
  }
  // O parecer e suas fontes ficam no mesmo arquivo pessoal do Caderno.
  // O índice do ciclo é local. Os eventos do jogo não são gravados nem transmitidos aqui.
  let encerrarBalanco=null;
  function leiturasDoCiclo(hs){
    const notas=[];
    function observar(titulo,teste,explicar){
      const encontrados=hs.map((h,i)=>teste(h,i)?i:-1).filter(i=>i>=0);
      if(!encontrados.length)return;
      const i=encontrados.at(-1);
      notas.push({titulo,vezes:encontrados.length,i,texto:explicar(hs[i])});
    }
    observar('Certeza sem apoio suficiente',h=>h.confianca==='Com segurança'&&['hipotese','rever'].includes(h.estado)&&h.limite,
      h=>h.par.length<2?'Você assinou com segurança citando só uma origem. Que verificação independente poderia mudar sua resposta?':
      'Você assinou com segurança, mas o par deixou uma lacuna. '+h.limite);
    observar('Confiança e resultado',h=>h.confianca==='Com segurança'&&h.estado==='rever'&&!h.limite,
      ()=> 'Você declarou segurança e o confronto pediu revisão. Qual detalhe das fontes enfraquece sua leitura?');
    observar('Cautela',h=>h.estado==='limite',
      h=>'Você identificou o que faltava antes de concluir e propôs uma verificação. '+h.ressalva.proxima.replace(/[.]$/,'')+'.');
    observar('Mudança de hipótese',h=>h.revisao&&!h.ressalva,
      h=>h.estado==='sustentado'?'Você mudou sua leitura e sustentou a nova conclusão com '+h.par.join(' e ')+'. Qual das duas pistas fez diferença?':'Você trocou de hipótese. O novo parecer ainda precisa de revisão. O que enfraqueceu a primeira ideia?');
    observar('Persistência', (h,i)=>h.estado==='sustentado'&&(h.desvios>0||hs.slice(0,i).some(a=>a.partida===h.partida&&a.estado!=='sustentado')),
      h=>h.desvios?'Uma pista repetia a origem de outra. Você seguiu investigando até reunir um par válido.':'Você retomou uma questão que tinha ficado em aberto e conseguiu sustentar a conclusão.');
    observar('Decisão com uma única fonte',h=>h.estado==='hipotese'&&h.confianca!=='Com segurança'&&h.origens.length===1,
      h=>h.desvios?'A segunda consulta repetiu a primeira origem. Vale procurar quem observou o fato de outra posição.':'Você encerrou a busca na primeira fonte. Que indício poderia contrariá-la?');
    observar('Cruzamento de vias',h=>h.viaSustentada?.startsWith('Mista'),
      h=>'Você combinou a via '+h.viaSustentada.slice('Mista · '.length).toLowerCase().replace(' + ',' e a via ')+' para sustentar a mesma conclusão.');
    observar('Hipótese confirmada',h=>h.estado==='sustentado'&&!h.revisao,
      h=>'Você manteve a primeira leitura depois de conferir '+h.par.join(' e ')+'. Que evidência faria você mudar de ideia?');
    if(!notas.length&&hs.length)notas.push({titulo:'O que faltou?',i:hs.length-1,vezes:1,texto:'A última questão continua em aberto. Qual nova observação permitiria separar as hipóteses?'});
    return notas;
  }
  function abrirBalanco(eventos=[]){
    const d=w.document;
    if(!d?.body)return false;
    encerrarBalanco?.();
    const eventosJogo=(Array.isArray(eventos)?eventos:[]).filter(e=>e&&typeof e.titulo==='string'&&typeof e.texto==='string'&&e.texto.trim());
    const hs=(arquivo?.historico||[]).filter(h=>h.ciclo!=null&&h.ciclo===ficha?.ciclo&&h.partida>0&&h.partida<=menu.length&&!falta(h.partida-1)&&!esperaAnexo(h.partida-1));
    const reflexoes=leiturasDoCiclo(hs), principal=eventosJogo.find(e=>e.reflexao)||(!hs.length&&eventosJogo.at(-1));
    const foco=root?.activeElement||d.activeElement;
    const host=d.createElement('div');host.id='mosaico-balanco';
    const sr=host.attachShadow({mode:'open'});
    const btn=(ch,t)=>'<button type="button" data-ver="'+ch+'">'+escape(t)+'</button>';
    const detalhe=(t,s)=>'<small>'+escape(t)+'</small><p>'+escape(s)+'</p>';
    const sigla={costa:'A Casa da Costa',banco:'A Manhã do Carro-Forte',eco:'O Eco do Amanhã'}[livro.id];
    const abas=[['sintese','Análise'],['jogo','Partida'],['linha','Caderno']].filter(([k])=>k==='sintese'||(k==='jogo'?eventosJogo.length:hs.length));
    sr.innerHTML='<style>'+estiloBalanco+'</style><dialog aria-label="Minha investigação"><header><div><small>'+escape(sigla)+'</small><h1>Minha investigação</h1></div>'+btn('sair','Fechar')+'</header>'+
      (abas.length>1?'<nav aria-label="Rever investigação">'+abas.map(([ch,t])=>btn(ch,t)).join('')+'</nav>':'')+
      '<main tabindex="-1"></main></dialog>';
    const painel=sr.querySelector('dialog'),miolo=sr.querySelector('main');
    let indice=hs.length-1;
    function sintese(){
      const cont=(n,t)=>'<div><strong>'+n+'</strong> '+t+'</div>';
      return '<section class="visao">'+(principal?'<aside>'+detalhe(principal.titulo,principal.texto)+'</aside>':'')+
        (hs.length?'<div class="numeros">'+cont(hs.length,hs.length===1?'parecer':'pareceres')+
        cont(hs.filter(h=>h.estado==='sustentado').length,'com prova')+
        cont(hs.filter(h=>h.revisao&&!h.ressalva).length,'com mudança')+'</div>'+
        '<p class="nota">Esta análise não altera o placar.</p></section><section class="leituras">'+
        reflexoes.map(({titulo,texto,vezes,i},j)=>'<details '+(!j?'open':'')+'><summary>'+escape(titulo)+(vezes>1?' · '+vezes+' vezes':'')+'</summary><p>'+escape(texto)+'</p>'+btn('ver'+i,'Rever o parecer '+(i+1))+'</details>').join('')+'</section>':
        '<p class="nota">Nenhum parecer assinado no Caderno nesta partida. Ao investigar, registre uma hipótese e cite as fontes para comparar sua primeira leitura com a conclusão.</p></section>');
    }
    function passo(titulo,texto,tipo='',extra=''){
      const recolher=miolo.dataset.aba==='linha'&&tipo!=='ideia'&&w.matchMedia?.('(max-width:620px) and (max-height:740px)')?.matches;
      const item=recolher?'<details><summary><small>'+escape(titulo)+'</small></summary><p>'+escape(texto)+'</p></details>':detalhe(titulo,texto);
      return '<li class="'+tipo+'">'+item+extra+'</li>';
    }
    function linha(){
      const a=hs[indice],lista=a.fontes||[];
      const opcoes=hs.map((h,i)=>'<option value="'+i+'" '+(i===indice?'selected':'')+'>Parecer '+(i+1)+' de '+hs.length+' · Pergunta '+h.partida+'</option>').join('');
      let corpo='';
      for(let i=0;i<=lista.length;i++){
        if(i===a.aposConsulta&&a.hipotese)corpo+=passo('Minha hipótese'+(a.certezaInicial?' · '+a.certezaInicial:''),a.hipotese,'ideia');
        const l=lista[i];if(!l)continue;
        const citado=a.par.includes(l.chave)&&l.titulo!=='Pista inconclusiva';
        corpo+=passo([l.chave,l.titulo,l.recuperadaDe?'Recuperada':'',citado?'Citada':''].filter(Boolean).join(' · '),l.nota,citado?'prova':'');
      }
      const resultado={rever:'Rever conclusão',hipotese:'Prova insuficiente',sustentado:'Conclusão sustentada',limite:'Limite demonstrado',pendente:'Em aberto'}[a.estado];
      corpo+=passo([resultado,a.confianca].filter(Boolean).join(' · '),a.parecer,'ideia',
        (a.registro?.motivo?detalhe('Minha justificativa',a.registro.motivo):'')+detalhe('Consequência',a.efeito)+(a.limite?detalhe('O que faltou',a.limite):''));
      return '<div class="consulta"><select aria-label="Escolher parecer">'+opcoes+'</select><h2>'+escape(a.pergunta)+'</h2></div><ol>'+corpo+'</ol>';
    }
    function pintar(pagina){
      sr.querySelectorAll('nav button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.ver===pagina)));
      miolo.dataset.aba=pagina;
      miolo.innerHTML=pagina==='linha'&&hs.length?linha():pagina==='jogo'?'<h2>Linha do tempo da partida</h2><ol>'+eventosJogo.map(e=>passo(e.titulo,e.texto,e.reflexao?'ideia':'')).join('')+'</ol>':sintese();
      miolo.scrollTop=0;
    }
    function fechar(){
      if(!host.isConnected)return;
      encerrarBalanco=null;
      if(painel.open&&painel.close)painel.close();
      host.remove();
      if(foco?.isConnected)foco.focus?.({preventScroll:true});
    }
    sr.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Escape'){e.preventDefault();fechar();}});
    sr.addEventListener('change',e=>{
      if(e.target.tagName!=='SELECT')return;
      indice=e.target.selectedIndex;pintar('linha');miolo.querySelector('select').focus({preventScroll:true});
    });
    sr.addEventListener('click',e=>{
      e.stopPropagation();
      const b=e.target.closest('button[data-ver]');if(!b)return;
      const ch=b.dataset.ver;
      if(ch==='sair')return fechar();
      if(/^ver\d+$/.test(ch)){indice=Number(ch.slice(3));pintar('linha');}
      else pintar(ch);
      if(!b.isConnected)miolo.focus({preventScroll:true});
    });
    painel.addEventListener('cancel',fechar);
    pintar('sintese');
    (d.fullscreenElement||d.body).appendChild(host);
    encerrarBalanco=fechar;
    if(painel.showModal)painel.showModal();else painel.setAttribute('open','');
    return true;
  }
  const estiloBalanco=`
    :host{all:initial;--realce:${cor};--menta:#89e1cc;--mut:#bfd1db;--linha:#436375}
    *{box-sizing:border-box}
    dialog{padding:0;position:fixed;inset:env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px);margin:auto;z-index:2147483647;width:min(650px,96vw);width:min(650px,96vw,100vw - env(safe-area-inset-left) - env(safe-area-inset-right));max-width:none;max-height:94vh;max-height:min(96dvh,100dvh - env(safe-area-inset-top) - env(safe-area-inset-bottom));background:radial-gradient(ellipse at top right,#254457,transparent 56%),linear-gradient(156deg,#162d3a,#09141f 80%);color:#f8f4ea;border:1px solid #637f8b;border-radius:20px;box-shadow:0 30px 90px #01060b99;font:16px/1.42 system-ui,sans-serif;color-scheme:dark;overflow:auto;overflow-wrap:anywhere}
    dialog[open]{display:flex;flex-direction:column}dialog::backdrop{background:#030b14db;backdrop-filter:blur(6px)}
    header,nav,.numeros{display:flex;align-items:center;gap:8px;flex-shrink:0}
    header{justify-content:space-between;padding:14px 20px 12px}
    h1,h2{font:600 26px/1.15 Georgia,serif;margin:3px 0}h2{font-size:21px;margin:9px 0}
    small{display:block;color:var(--realce);font:700 12px/1.36 system-ui,sans-serif;letter-spacing:.8px;text-transform:uppercase}
    button,select,summary{cursor:pointer;min-height:44px;min-width:44px;font:600 15px/1.3 system-ui,sans-serif;padding:9px 10px;touch-action:manipulation}
    button,select{color:#f8fafb;background:linear-gradient(#345366,#1b3344);border:1px solid #63808e;border-radius:10px;box-shadow:0 3px #060f16}
    summary{display:flex;align-items:center;gap:10px;color:var(--menta);padding:7px 2px;list-style:none}
    summary::-webkit-details-marker{display:none}summary:before{content:"";flex:0 0 .45em;height:.45em;border:solid currentColor;border-width:0 2px 2px 0;transform:rotate(-45deg)}details[open]>summary:before{transform:rotate(45deg)}
    button:hover,summary:hover{filter:brightness(1.15)}
    :focus-visible{outline:3px solid var(--realce);outline-offset:2px}
    nav{padding:0 20px 12px;border-bottom:1px solid var(--linha)}
    nav button{flex:1;padding:7px 3px}nav [aria-pressed=true]{background:#0a1b28;color:var(--realce);border-color:var(--realce);box-shadow:inset 0 -3px var(--realce)}
    select{width:100%;padding:6px 8px}option{background:#152b3b}
    main{padding:16px 20px 18px;overflow:auto;overscroll-behavior:contain;scrollbar-width:thin;outline:none!important}
    p{margin:4px 0 8px}aside{padding:11px 14px 5px;background:#0817208a;border-radius:2px 12px 12px 2px;border-left:3px solid var(--realce);margin-bottom:10px}
    .numeros{gap:0;padding:6px 0}.numeros div{flex:1;border-left:1px solid var(--linha);text-align:center;font-size:14px;color:var(--mut);font-weight:500}.numeros div:first-child{border:0}
    strong{display:block;color:var(--realce);font:600 32px/1.1 Georgia,serif}
    .nota{font-size:14px;color:var(--mut);margin:8px 0 12px}
    .leituras details{border-top:1px solid var(--linha)}.leituras details[open]{padding-bottom:12px}details p{margin-top:0}
    .leituras details:last-child[open]{padding-bottom:2px}
    ol{list-style:none;margin:14px 0 0;padding:0}
    li{padding:0 0 8px 24px;position:relative;break-inside:avoid}
    li:before{content:'';position:absolute;width:10px;height:10px;background:#a8bfce;border:3px solid #101e28;border-radius:50%;top:1px;left:1px;box-shadow:0 0 0 1px #517283;z-index:1}
    li:not(:last-child):after{content:'';position:absolute;top:12px;bottom:-6px;left:8px;width:2px;background:var(--linha)}
    li.ideia:before{background:var(--realce)}li.prova:before{background:var(--menta)}li.prova small{color:var(--menta)}
    li:last-child{padding-bottom:0}li p:last-child{margin-bottom:0}li:has(details):before{top:14px}
    @media(max-width:460px),(max-height:540px){
      header{padding:8px 12px}nav{padding:0 12px 9px;gap:6px}main{padding:10px 13px 14px}
      h1{font-size:21px}h2{font-size:19px}small{font-size:11px;letter-spacing:.6px}
      nav button{font-size:14px}aside{padding:9px 11px 2px}
      li{padding-left:25px}li p{margin:3px 0 7px}ol{margin-top:10px}
    }
    @media(max-width:360px),(max-height:680px){
      header{padding:6px 10px}header small{font-size:10px}h1{font-size:18px}h2{font-size:17px;margin:6px 0}
      nav{padding:0 10px 8px}main{padding:8px 10px 10px;font-size:15px;line-height:1.34}
      .numeros{padding:2px 0}.numeros div{font-size:12px}strong{font-size:25px}
      .nota{margin:6px 0 8px}.leituras details[open]{padding-bottom:8px}aside{margin-bottom:6px;padding:7px 10px 1px}
      li{padding-bottom:5px}li:has(details:not([open])){padding-bottom:0}ol{margin-top:6px}
    }
    @media(max-height:540px) and (min-width:680px){
      dialog{width:min(96vw,940px);width:min(96vw,940px,100vw - env(safe-area-inset-left) - env(safe-area-inset-right))}
      header{padding:6px 14px}header small{display:none}nav{position:absolute;right:101px;top:6px;padding:0;border:0}nav button{min-width:85px}
      main{border-top:1px solid var(--linha);padding:10px 14px}
      main[data-aba=sintese]:has(.leituras){display:grid;grid-template-columns:2fr 3fr;gap:22px}
      .leituras details:first-child{border-top:0}
      .consulta{display:grid;grid-template-columns:245px 1fr;gap:16px;align-items:center;margin-bottom:10px}
      ol:has(li:nth-child(3)){columns:2;column-gap:28px}
    }`;

  function historico(){
    return '<h2>Memória do caso</h2>'+painelSerie()+(arquivo.esboco?'<details><summary>Anotações da edição anterior</summary>'+arquivo.esboco.map(bloco).join('')+'</details>':'')+inf('Neste aparelho · '+arquivo.seq+(arquivo.seq===1?' parecer':' pareceres')+' · '+arquivo.pares.length+(arquivo.pares.length===1?' par de rotas.':' pares de rotas distintos.') )+
    (!arquivo.historico.length?bloco('Seu primeiro parecer ficará aqui. Você pode consultar os anteriores sem gastar uma ação.'):
    arquivo.historico.slice().reverse().map(x=>'<details><summary>'+escape([x.partida,nomeOrigem(x.contextoNoite),x.pergunta].filter(Boolean).join(' · '))+'</summary>'+relatorio(x)+
    (x.relato?inf(x.angulo+' · '+x.relato):'')+(x.registro?.ponte?inf('Relação com outra pergunta · '+x.registro.ponte):'')+
    inf('Primeira leitura · '+x.hipotese)+inf((x.revisao?'Revisão · ':'')+x.acoes+' ações · '+x.desvios+' desvios')+(x.registro?.lembranca?inf('Antes de investigar · '+x.registro.lembranca):'')+(x.registro?.motivo?inf('Justificativa · '+x.registro.motivo):'')+(x.registro?.valor?inf('Defendi · '+x.registro.valor):'')+x.fontes.map(l=>bloco((l.recuperadaDe?'Recuperada · ':'')+l.chave+' · '+(l.titulo?l.titulo+' · ':'')+l.nota)).join('')+'</details>').join(''))+
    '<div class="arquivo-acoes">'+bot('balanco','Minha investigação','sec')+bot('campo',ficha.fim?'Voltar ao parecer':'Voltar à pergunta','prim')+bot('baixar','Salvar histórico em JSON','sec')+'</div>';
  }
  // Cada mediador quer preservar algo. Muda a ordem da consulta, nunca o fato.
  const interesses={
    costa:[['A responsável pela casa','“Se essa história circular, alguém pode perder uma casa. Mostre primeiro o que foi visto.”'],
    ['O encarregado do inventário','“Preciso entregar o inventário hoje. O que é possível registrar sem adivinhar?”'],
    ['A vizinha','“Conheço essa rotina há anos. Tenho medo de tomar o costume por prova.”']],
    banco:[['A responsável pela remessa','“A agência espera uma resposta rápida. Quanto desta história posso confirmar?”'],
    ['O conferente','“Assino pelo que contei. Quero entender o que passou pelo controle.”'],
    ['A representante da equipe','“Um erro no relatório pode custar um emprego. Qual hipótese ainda cabe?”']],
    eco:[['A guardiã do acervo','“Eu prometi preservar as lembranças. Investigue sem abrir o conteúdo pessoal.”'],
    ['O supervisor de turno','“Preciso restabelecer a operação. Qual etapa já está comprovada?”'],
    ['A representante da equipe','“Conheço quem trabalha aqui. Não quero que minha confiança substitua o registro.”']]
  };
  // Um relato orienta a busca. A fonte só entra na ata depois de consultada.
  function contatoInicial(papel){
    const grupos=[
      ['investigador','observadora','jardineiro','eletricista','barqueiro','chefe_de_cozinha','tecnico','limpeza','seguranca_veiculo','transportador','seguranca_interno','arquiteta','documentarista','curador','zeladora','almoxarife','engenheira'],
      ['herdeira','residente','jornalista','governanta','enfermeira','medico','caixa_veterano','cliente_cofre','padeiro','farmaceutica','caixa_novato','filho','advogada','medica','investidora'],
      ['policial','tabeliao','advogado','auditora','operadora','gerente','subgerente','estagiaria','diretora','notaria']
    ];
    const n=grupos.findIndex(g=>g.includes(papel));
    return n<0?hash(papel)%3:n;
  }
  function orientacao(){
    const p=perspectiva();
    const detalhe=['Antes de ampliar uma imagem, posso conferir de onde ela veio.',
      'Prefiro que você ouça a outra versão antes de tirar uma conclusão.',
      'Posso comparar as duas primeiras fontes para você.'][p.tipo];
    return '<div class="fala"><strong>'+escape(p.nome)+'</strong> · “'+escape(p.fala)+'”'+
      (ficha.primeira===p.via?'<small>'+escape(detalhe)+'</small>':'')+'</div>';
  }
  function perspectiva(){
    const tipo=ficha.olhar??0;
    const p=interesses[livro.id][[1,2,0][tipo]];
    const d=dados(),a=d.olhares;
    const via=tipo===2?2+((ficha.indice+Math.floor((ficha.visitas||0)/3))%2):tipo;
    const fala=tipo===2?'Recebi um pedido de verificação. '+d.duvidas[(ficha.indice+Math.floor((ficha.visitas||0)/3))%2]:a[2*tipo];
    const acao=tipo===2?(via===2?'Conferir a sequência':'Reproduzir a cena'):a[2*tipo+1];
    return {tipo,nome:p[0],frase:p[1],fala,acao,via};
  }
  function voz(inicio=false){
    const p=perspectiva(),f=ficha;
    const info=[
      'Se começar pelo vestígio indicado, você poderá examinar a procedência de um possível desvio antes de gastar outra ação.',
      'Se ouvir o relato e registrar uma primeira hipótese com ressalva, a pessoa aceita uma segunda conversa sem custo.',
      'Se começar pela verificação pedida, poderá conferir o alcance de um par de pistas antes de assinar.'
    ][p.tipo];
    const pode=inicio&&!origens().length;
    const tipo=['indício','relato','pedido'][p.tipo];
    const chamada=f.visitas?'Novo '+tipo:p.tipo===1?'Ouvir relato':'Ver '+tipo;
    return '<details class="voz" data-consulta="contato"><summary><span>'+chamada+'</span><span class="nome-contato"> · '+escape(p.nome)+'</span></summary>'+
      bloco(p.frase)+bloco('“'+p.fala+'”')+inf(info)+
      (pode?bot('pedido',escape(p.acao)+' · 1 ação','sec'):'')+'</details>';
  }
  function vantagem(){
    const p=perspectiva(),f=ficha;
    if(f.primeira!==p.via||f.rascunho==null||f.fim)return '';
    const titulo=['Rastrear a cópia','Ouvir em reservado','Conferir o alcance'][p.tipo];
    let acao='';
    if(p.tipo===0){
      if(f.leads.some(l=>l.eco&&l.origem===0))return '';
      acao=f.antecipou?bloco(dados().ramos[0][3])+inf('A mesma origem não pode ser contada outra vez.'):
        bot('amostra','Verificar “'+escape(dados().ramos[0][2])+'” sem gastar uma ação','sec');
    }else if(p.tipo===1){
      if(f.antes!=='Com ressalva'||origens().includes(5))return '';
      acao=bot('conversa',escape(dados().ramos[1][0])+' · sem custo','sec');
    }else{
      const outra=origens().filter(x=>x<4&&x!==p.via);
      if(!outra.length)return '';
      acao=outra.map(n=>bloco(chave(p.via)+' + '+chave(n)+' · '+(fragilidade([p.via,n])||'Essas duas fontes cobrem aspectos complementares.'))).join('');
    }
    return '<details class="oficio" '+(f.antecipou?'open':'')+'><summary>'+escape(titulo)+'</summary>'+inf(p.nome+' · '+titulo.toLowerCase())+acao+'</details>';
  }
  function usarVoz(a){
    const p=perspectiva(),f=ficha;
    if(a==='pedido'&&!origens().length){face=p.via;lancar(p.via);return;}
    if(!vantagem())return;
    if(a==='amostra'&&p.tipo===0){f.antecipou=true;f.ajuda='Procedência examinada';}
    if(a==='conversa'&&p.tipo===1){
      f.ajuda='Segunda conversa em reservado';f.extra=(f.extra||0)+1;lancar(5);
      status='A testemunha aceitou retomar a conversa. Você manteve o saldo de consultas.';
    }
    salvar();
  }
  function origemDaNoite(o=ctx){
    return livro.id==='banco'&&o.modo==='noite'?
      (o.contextoNoite==='continuacao'||(!o.contextoNoite&&o.anterior?.parecer)?'continuacao':'avulsa'):'';
  }
  function nomeOrigem(x){
    return x==='continuacao'?'Continuação da manhã':x==='avulsa'?'Partida avulsa':'';
  }
  // Selecionar um par fraco não basta. É preciso reconhecer o que ficou
  // sem resposta e propor uma observação que separe as duas possibilidades.
  function exame(){
    const f=ficha,o=origens(),d=dados();
    if(o.some(a=>o.some(b=>serve(a,b))))return null;
    const par=f.par.slice().sort((a,b)=>a-b);
    if(!par.length||par.some(i=>i>=4||!o.includes(i))||par.length!==o.length)return null;
    const copia=par.length===1&&f.leads.some(l=>l.eco&&l.origem===par[0]);
    const fracos=Object.keys(livro.limites[casa.banco][f.indice+1]).sort();
    const ix=fracos.indexOf(par.join(''));
    if(!copia&&ix<0)return null;
    const falhas=copia?['A nova consulta confirma o fato por outro caminho ou depende do primeiro registro?',
      'Qual das duas fontes independentes deve ter prioridade?']:d.duvidas;
    const [a,b]=par;
    const testes=[d.ramos[a][0],d.ramos[a][2],d.ramos[b??((a+1)%4)][2]];
    return {copia,esperada:copia?0:ix,falhas,testes,chave:par.join('')};
  }
  function suspender(){
    const x=exame(),f=ficha;
    const entregar=f.possivel!==undefined&&f.teste!==undefined&&x&&x.chave===f.examinar;
    const grupo=(lista,ch,marca)=>'<div class="stack">'+misturar(lista.map((_,i)=>i),k+arquivo.seq+ch+f.indice)
      .map(n=>bot(ch+n,escape(lista[n]),marca===n?'ativo':'')).join('')+'</div>';
    const revisar='<details data-consulta="provas"><summary>Rever pistas ('+f.leads.length+')</summary>'+notas()+'</details>';
    const pausa=bot('abster','Deixar em aberto sem pontuar','sec');
    if(!x)return '<section class="lado-ata"><h3>O que ainda falta provar?</h3>'+notas()+'</section>'+
      '<section class="lado-controle">'+inf('Para demonstrar um limite, cite as duas pistas que consultou ou indique uma origem e o desvio que investigou. Considere todas as provas disponíveis.')+
      pausa+'<div class="pills">'+bot('ata','Voltar ao parecer')+bot('campo','Buscar provas')+'</div></section>';
    return '<section class="lado-ata">'+revisar+'<h3>Qual dúvida permanece?</h3>'+grupo(x.falhas,'h',f.possivel)+'</section>'+
      '<section class="lado-controle"><h3>Que verificação você pediria?</h3>'+grupo(x.testes,'j',f.teste)+
      '<div class="assinar">'+bot('limitar','Assinar com ressalva','prim',!entregar)+pausa+'</div></section>';
  }
  function concluirLimite(semProposta){
    if(ficha.fim||ficha.rascunho===null||bloqueio)return;
    const f=ficha,x=exame();
    if(!semProposta&&(!x||f.examinar!==x.chave||!x.falhas[f.possivel]||!x.testes[f.teste]))return;
    f.ressalva={pontos:0,duvida:'',proxima:'',retorno:'Você pode reabrir esta pergunta quando quiser.'};
    if(!semProposta){
      const acertou=f.possivel===x.esperada&&f.teste===0;
      f.ressalva={
        pontos:acertou?(x.copia?1:2):0,duvida:x.falhas[f.possivel],proxima:x.testes[f.teste],
        retorno:acertou?'A verificação proposta pode separar as explicações. A decisão continua em aberto.':
          'Confira o que as fontes já demonstram. Uma verificação independente seria “'+x.testes[0]+'”.'
      };
    }
    f.decisao=3;f.confianca='Em aberto';gravarAta();etapa='fim';
  }
  function recuperarLista(){
    if(ficha.fim||!origens().length)return [];
    const d=dados(),encontradas=new Map(),entradas=[...d.obs,...d.ramos.map(x=>x[1])];
    for(const h of arquivo.historico.slice().reverse()){
      if(h.partida!==ficha.indice+1||h.pergunta!==d.q)continue;
      for(const l of h.fontes||[]){
        const i=entradas.findIndex((t,j)=>t===l.nota&&chave(j)===l.chave);
        if(i<0||origens().includes(i)||encontradas.has(i)||l.titulo==='Pista inconclusiva')continue;
        if(i>=4&&!origens().includes(i-4))continue;
        encontradas.set(i,{...l,i,de:h.hora});
      }
    }
    return [...encontradas.values()];
  }
  function recuperar(i){
    const lista=recuperarLista();
    const a=i===undefined?lista[0]:lista.find(l=>l.i===i);
    if(!a)return;
    ficha.reuso=true;
    ficha.leads.push({origem:a.i,texto:a.nota,hora:Date.now(),arquivo:true,de:a.de});
    explorar(ficha.indice,[rotas[a.i%4]]);
    ficha.foco=a.i%4;status='Fonte '+a.chave+' recuperada sem gastar uma ação.';painel=1;salvar();
  }
  function recuperarOpcoes(){
    const lista=recuperarLista();
    if(!lista.length)return '';
    return '<details class="oficio"><summary>Retomar provas anteriores · '+lista.length+'</summary>'+
      inf('Sem gasto de ações. As diligências voltam a ficar disponíveis depois da fonte inicial.')+
      lista.map((a,j)=>bot(j?'y'+a.i:'trazer',escape(a.chave+' · '+tituloFonte(a.i)),'sec')).join('')+'</details>';
  }
  // Uma nota de outra pergunta orienta a investigação, sem virar prova nova.
  const temas={
    costa:{casa:[[1,2,10],[3,11,14,15],[4,5,12,13],[6,7,8,9]],imp:[[1,3,5,13,14],[2,6,10,11],[4,7,8,9],[12,15]]},
    banco:{manha:[[1,3,5,6,9,15],[2,4,7,8],[10,11,12,13,14]],captura:[[1,3,4,5,9,12,14,15],[2,8,11,13],[6,7,10]],imp:[[1,2,3,4,5,6,15],[7,8,9,10,11],[12,13,14]]},
    eco:{eco:[[1,7,8,11,12,15],[2,3,6,9],[4,5,10,13,14]]}
  };
  function comparar(){
    const f=ficha;
    const tema=temas[livro.id][casa.banco].find(t=>t.includes(f.indice+1));
    const h=arquivo.historico.slice().reverse().find(x=>x.partida!==f.indice+1&&tema?.includes(x.partida)&&
      x.fontes?.length&&!falta(x.partida-1)&&!esperaAnexo(x.partida-1));
    if(!h)return '';
    const nota=h.fontes.find(x=>x.titulo!=='Pista inconclusiva');
    if(!nota)return '';
    return '<details class="oficio"><summary>Comparar com a pergunta '+h.partida+'</summary>'+bloco(h.pergunta)+
      inf(nota.chave+' · '+nota.nota)+inf('Use essa observação para orientar a busca. Ela pertence a outra pergunta.')+
      diario('ponte','Que relação você percebeu?')+'</details>';
  }
  function pendencia(){
    const f=ficha;
    if(!f.fim||!f.ressalva?.pontos||marcos())return null;
    const d=dados();
    const i=d.ramos.findIndex(x=>x[0]===f.ressalva.proxima);
    if(i<0||!f.par.includes(i)||!f.leads.some(l=>!l.eco&&l.origem===i&&l.texto===d.obs[i]))return null;
    return {i,rotulo:d.ramos[i][0],indice:f.indice,hora:arquivo.historico.at(-1)?.hora};
  }
  function retomarVerificacao(){
    const pedido=pendencia();
    if(!pedido)return;
    // A fonte inicial mantém sua procedência. Só a checagem nova custa uma ação.
    nova(pedido.indice);
    const i=pedido.i;
    ficha.leads.push({origem:i,texto:dados().obs[i],hora:Date.now(),arquivo:true,de:pedido.hora});
    ficha.reuso=true;
    lancar(i+4);
    ficha.primeira=ficha.foco=i;
    status='Você retomou a pista '+chave(i)+' e fez a verificação pedida. A ressalva original continua no Histórico.';
    salvar();
  }
  function placarVias(p,i){
    return p.exploradas.length+'/4 exploradas · '+p.sustentadas.length+'/4 comprovadas · '+p.mistas.length+'/'+matriz(i).length+' mistas';
  }
  function percursoNovo(){
    const i=ficha.indice,p=progressoVias(i);
    if(!p.exploradas.length||marcos())return '';
    const ultima=arquivo.historico.slice().reverse().find(x=>x.partida===i+1);
    const falta=rotas.filter(r=>!p.sustentadas.includes(r));
    const alvo=falta.find(r=>!p.exploradas.includes(r))||falta.find(r=>r!==ultima?.rota)||falta[0];
    const convite=ultima?.ressalva?.pontos?'Ficou uma verificação em aberto · '+ultima.ressalva.proxima+'.':
      alvo?'Experimente a via '+alvo+' e confira a pista com uma diligência própria.':
      p.mistas.length<matriz(i).length?'Você já concluiu pelas quatro vias. Experimente uma combinação mista inédita.':
      'Você já concluiu pelas quatro vias e encontrou todas as combinações desta pergunta.';
    return inf(convite)+'<details class="oficio"><summary>'+placarVias(p,i)+'</summary>'+
      inf('Exploradas · '+p.exploradas.join(', '))+
      inf('Ainda não exploradas · '+(rotas.filter(r=>!p.exploradas.includes(r)).join(', ')||'nenhuma'))+
      inf('Comprovadas com diligência própria · '+(p.sustentadas.join(', ')||'nenhuma'))+
      inf('Combinações mistas · '+(p.mistas.join(' • ')||'nenhuma'))+'</details>';
  }
  function pedirDica(){
    const h=arquivo.historico.at(-1);
    if(etapa!=='fim'||!ficha.fim||marcos()||h?.entrada!==ficha.abriu||
      !['hipotese','rever'].includes(resumo().estado)||(ficha.dicasRecebidas||0)>=2)return;
    h.dicasRecebidas=ficha.dicasRecebidas=(ficha.dicasRecebidas||0)+1;
    salvar();
  }
  function pistasDeRevisao(x,c){
    if(marcos())return '';
    const nivel=x.dicasRecebidas;
    const via=ficha.par[0]%4;
    const outra=[0,1,2,3].find(i=>!origens().includes(i))??((via+1)%4);
    const pista=x.estado==='hipotese'&&ficha.par.length===1&&ficha.leads.some(l=>l.eco&&l.origem===via)?
      'O desvio repete a primeira origem. Quem poderia confirmar o fato sem depender dela?':
      ['O que o vestígio mostra diretamente? O que foi apenas presumido?',
       'Separe o que a pessoa viu do que deduziu ou ouviu de alguém.',
       'Reconstrua a ordem dos fatos. Que parte da hipótese depende de um salto nessa sequência?',
       'Qual detalhe da cena pode mudar o resultado se você repetir o teste?'][via];
    const alvo=x.limite&&!origens().includes(via+4)?via:outra;
    return (nivel?bloco(pista):'')+(nivel===2?
      inf('Na próxima tentativa, investigue pela via '+rotas[alvo]+' e peça “'+c.ramos[alvo][0]+'”. Qual hipótese essa verificação pode derrubar?'):
      bot('dica',nivel?'Sugerir uma verificação':'Pedir uma dica','sec'));
  }

  function certeza(){
    return '<div class="pills confianca" role="group" aria-label="Confiança na primeira leitura">'+['Com ressalva','Com segurança'].map((x,i)=>bot('g'+i,x,ficha.antes===x?'ativo':'')).join('')+'</div>';
  }
  const recursos=['Mapear as diligências','Contestar minha hipótese','Rastrear a procedência','Recuperar uma consulta','Protocolar minuta'];
  const ajuda=['Veja as quatro verificações possíveis antes de escolher onde gastar sua próxima ação.',
    'Registre uma explicação rival e abra uma verificação independente da primeira pista sem consumir outra ação.',
    'Identifique os registros derivados e confira o alcance do par antes de assinar.',
    'Reconstrua a ordem de consulta e recupere o custo de um desvio.',
    'Registre a primeira versão e reserve uma consulta adicional para a retificação.'];
  function diario(id,legenda,contexto=''){
    return '<details class="anotar" data-consulta="'+id+'"><summary>'+escape(legenda)+'</summary>'+contexto+'<label class="mi">Anotação opcional neste aparelho<textarea data-nota="'+id+'" rows="2" maxlength="240" placeholder="Escreva aqui…">'+escape(ficha.diario?.[id]||'')+'</textarea></label></details>';
  }
  function escrever(e){
    const n=e.target?.dataset?.nota;
    if(!ficha||!['lembranca','motivo','interesse','clareza','participacao','proxima','valor','ponte'].includes(n))return;
    const val=String(e.target.value||'').slice(0,240);
    if(ficha.fim){
      const ultima=arquivo.historico.at(-1);
      if(ultima?.entrada!==ficha.abriu)return;
      (ultima.registro??={})[n]=val;
    }
    (ficha.diario??={})[n]=val;salvar();
  }
  function introducao(){
    const novo=percursoNovo();
    return '<div class="preparar">'+diario('lembranca',novo?'Vias e notas':'Notas',novo+inf('O que lembra?'))+
      bot('escolher','Outra pergunta','sec')+'</div>';
  }
  function painelSerie(){
    const progresso=menu.map((_,i)=>progressoVias(i));
    const cont=rotas.map(r=>progresso.filter(p=>p.sustentadas.includes(r)).length);
    return '<div class="curso"><strong>'+Object.keys(arquivo.validas||{}).length+' de 15</strong> dúvidas sustentadas neste caso'+
      '<div class="faixa">'+progresso.map((p,i)=>'<i class="'+(arquivo.validas?.[i]?'sim':p.exploradas.length?'talvez':'')+'"></i>').join('')+'</div></div>'+
      (arquivo.pares.length?inf('Vias comprovadas · '+rotas.map((v,i)=>v+' '+cont[i]).join(' · ')+' · Mistas '+progresso.reduce((n,p)=>n+p.mistas.length,0)):'');
  }
  function escolher(){
    return '<h2>O mesmo caso, outra pergunta</h2>'+painelSerie()+inf('Reabra uma pergunta para experimentar outra via. Uma pista e sua diligência comprovam uma via. Duas pistas de vias diferentes podem formar uma combinação mista.')+
      '<div class="stack perguntas">'+menu.map((l,i)=>{
        const cap=falta(i),t=esperaAnexo(i);
        const texto=cap?'A partir do capítulo '+casa.minimo[i]:t?'Aguardando o termo da tarde':l[0].replace(/\{(\w+)\}/g,(_,n)=>livro.variantes[ctx.variante]?.[n]||'…');
        const p=progressoVias(i);
        const progresso=cap||t?'':(arquivo.validas?.[i]?' · ✓':'')+(p.exploradas.length?'<br><small>'+placarVias(p,i)+'</small>':'');
        return bot('q'+i,'<b>'+String(i+1).padStart(2,'0')+'</b> '+escape(texto)+progresso,i===ficha.indice?'ativo':'',!!(cap||t));
      }).join('')+'</div>'+bot('campo','Voltar','sec');
  }
  function contribuicao(){
    const f=ficha;
    if(f.papel===0)return dados().ramos.map((r,i)=>bloco(rotas[i]+' · '+r[0])).join('');
    if(f.papel===1)return bloco('Leitura rival · '+dados().teses[f.rival]);
    if(f.papel===2)return f.leads.map(l=>inf(chave(l.origem)+' · '+(l.arquivo?'Recuperada · ':'')+(l.eco?'derivada, sem nova origem':tituloFonte(l.origem)))).join('');
    if(f.papel===3)return bloco('Ordem de abertura · '+f.operacoes.join(' → '))+inf('Um desvio foi recuperado. O histórico conserva o custo.');
    return bloco('Minuta · '+f.provisorio)+inf('Uma consulta ficou reservada para revisão.');
  }
  function contribuir(){
    const f=ficha, papel=f.papel;

    let acao=bot('papel',recursos[papel],'sec',papel===3&&!f.desvios);
    if(papel===1){
      const reserva=(f.primeira??0)+4;
      acao=origens().includes(reserva)?inf('A verificação independente já foi feita.'):
        '<div class="stack">'+misturar([0,1,2].filter(i=>i!==f.rascunho),k+f.indice).map(i=>bot('b'+i,escape(dados().teses[i]))).join('')+'</div>';
    }
    return '<details class="oficio" '+(f.usou&&f.mostrar?'open':'')+'><summary>'+(f.usou?'Contribuição registrada':recursos[papel])+'</summary>'+
      inf(funcoes[papel]+' · '+ajuda[papel])+(f.usou?contribuicao():acao)+'</details>'+
      recuperarOpcoes()+comparar();
  }
  function especial(rival){
    const f=ficha;
    if(f.usou||f.rascunho===null||f.fim)return;
    if(f.papel===1){
      if(![0,1,2].includes(rival)||rival===f.rascunho||origens().includes(f.primeira+4))return;
      f.rival=rival;f.extra=(f.extra||0)+1;lancar(f.primeira+4);
    }else if(f.papel===3){
      if(!f.desvios)return;
      f.extra=(f.extra||0)+1;
    }else if(f.papel===4){f.provisorio=dados().teses[f.rascunho];f.extra=(f.extra||0)+1;}
    f.usou=recursos[f.papel];f.mostrar=true;
    status=funcoes[f.papel]+' · '+f.usou;salvar();
  }
  function depois(){
    const p=perspectiva();
    const valores={
      costa:[['Conservar o nome em sigilo','Dar acesso ao inventário'],['Manter o quarto como está','Ouvir quem precisa dele'],['Informar a família agora','Aguardar nova vistoria']],
      banco:[['Avisar a equipe agora','Aguardar a auditoria'],['Preservar a identidade','Ouvir o responsável em separado'],['Priorizar a restituição','Reconstituir primeiro a operação']],
      eco:[['Preservar o sigilo da lembrança','Pedir consentimento para o exame'],['Reabrir a torre','Concluir a perícia antes'],['Informar a equipe','Ouvir a pessoa afetada primeiro']]
    }[livro.id][(ficha.indice+ficha.olhar)%3];
    const escala=(id,t)=>'<label>'+t+'<select data-nota="'+id+'"><option value="">—</option>'+[1,2,3,4,5].map(x=>'<option '+(String(x)===ficha.diario?.[id]?'selected':'')+'>'+x+'</option>').join('')+'</select></label>';
    return '<details class="opinar"><summary>Avaliar a partida</summary>'+bloco(p.frase)+
      '<label>Que prioridade você defenderia?<select data-nota="valor"><option value="">Deixar em aberto</option>'+valores.map(x=>'<option '+(ficha.diario?.valor===x?'selected':'')+'>'+escape(x)+'</option>').join('')+'</select></label>'+inf('O debate é facultativo e não muda os pontos.')+
      inf('Sua avaliação é opcional e fica neste aparelho. De 1 (pouco) a 5 (muito).')+
      escala('clareza','Entendi as consequências')+escala('participacao','Minha ação fez diferença')+escala('interesse','Quero voltar ao caso')+
      diario('proxima','O que tentaria de outro jeito?')+'</details>';
  }
  function exportar(){
    if(!w.Blob||!w.URL?.createObjectURL){status='O navegador não permite baixar o histórico aqui.';desenhar();return;}
    const dados={jogo:livro.id,modalidade:ctx.modo,versao:3,contextoNoite:origemDaNoite(),pareceres:arquivo.historico};
    const a=w.document.createElement('a');
    a.href=w.URL.createObjectURL(new w.Blob([JSON.stringify(dados,null,2)],{type:'application/json'}));
    a.download='MOSAICO-'+livro.id+'-'+ctx.modo+'.json';a.click();
    setTimeout(()=>w.URL.revokeObjectURL(a.href),15000);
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
      '<p>'+escape(tipo==='convites'?['Inspecione os canhotos do portão.','Pergunte a quem conferiu os convites.','Compare as chegadas com o turno da equipe.','Separe os originais das cópias da cozinha.'][i]:casa.gestos[i])+'</p>'+bot('p'+i,olhou?'Ver fonte '+chave(i):'Consultar · 1 ação','prim',!olhou&&!pontosLivres())+'</div></div>'+(origens().length?'':vias());
  }
  function vias(){
    const i=face;
    return '<div class="pills vias">'+rotas.map((t,j)=>bot('f'+j,(origens().includes(j)?'✓ ':'')+t,i===j?'ativo':'')).join('')+'</div>';
  }
  // Uma só origem. Mudar o ângulo, remover a capa ou voltar na linha do tempo
  // nunca conta como outra testemunha. O texto dá a mesma leitura na vista 2D.
  function bancada(){
    const n=ficha.indice, b=casa.banco;
    if(!origens().length)return '';
    if(b==='casa' && n===0){
      return '<details class="bancada"><summary>Ver canhotos</summary><div class="mesa"><div class="arte convites a0" aria-hidden="true"><i></i><i></i><i></i><i></i></div><strong>'+escape(ficha.pos?'Crachás da equipe em separado':'Três pares de canhotos')+'</strong></div><div class="pills">'+bot('z0','Frente')+bot('z1','Verso')+'</div></details>';
    }
    const cena=cenaAtual();
    if(!cena)return '';
    return '<div class="pericia">'+bot('oficina',cena,'sec')+(ficha.oficina?inf(ficha.oficina.observacao):'')+'</div>';
  }
  function cenaAtual(){
    const n=ficha.indice,b=casa.banco;
    if(livro.id==='costa'&&b==='imp'&&n===0)return 'Reconstituir os clarões';
    if(livro.id==='banco'&&((b==='manha'&&n===3)||(b==='captura'&&n===1)||(b==='imp'&&n===1)))return 'Sobrepor os lacres';
    if(livro.id==='eco'&&n===4)return 'Inspecionar os dois suportes';
    return '';
  }
  function oficina(){
    if(!cenaAtual()||!origens().length||marcos())return;
    const v=livro.variantes[ctx.variante]||{},sessao=ficha;
    abrirOficina({tipo:livro.id,antigo:v.antigo||'ML-8842',novo:v.novo||'ML-8847',peso:ctx.peso,plano:!!acesso2D,aoFechar:r=>{
      if(ficha!==sessao||!dialog.open)return;
      if(r?.concluida&&!ficha.fim){
        ficha.oficina={modo:r.modo,observacao:r.observacao};
        status='Observação guardada. A maquete conserva a origem da pista.';salvar();
      }
      desenhar(true);root.querySelector('[data-a=oficina]')?.focus();
    }});
  }
  function notas(){
    return ficha.leads.map(l=>'<div class="nota"><div class="label">'+chave(l.origem)+' · '+(l.arquivo?'Recuperada · ':'')+(l.eco?'Pista inconclusiva':escape(tituloFonte(l.origem)))+'</div><p>'+escape(l.texto)+'</p></div>').join('');
  }
  function desenhar(mantem=false){
    if(!root||!dialog||!dialog.open||!ctx)return;
    const c=dados(),o=origens(),livres=pontosLivres(),f=ficha;
    const contador=()=>'<div class="row"><strong>'+livres+' '+(livres===1?'ação restante':'ações restantes')+'</strong>'+
      (livres&&!painel?bot('notas','Anotações ('+f.leads.length+')','alt'):f.leads.length>1?
        '<details data-consulta="todas"><summary>Todas as pistas ('+f.leads.length+')</summary>'+notas()+'</details>':'')+'</div>';
    const papel=()=>'<details class="papel"><summary><span class="nome-papel">Papel</span><span class="funcao">'+funcoes[f.papel]+'</span></summary><div class="pills">'+funcoes.map((s,i)=>bot('r'+i,s,i===f.papel?'ativo':'')).join('')+'</div>'+inf(ajuda[f.papel])+'</details>';
    if(f.fim && !['arquivo','nova','escolher'].includes(etapa))etapa='fim';
    let body='',intro='';
    if(etapa==='arquivo')body=historico();
    else if(etapa==='escolher'){body=escolher();}
    else if(marcos()>0 && !f.fim){
      body='<h2>Registro ainda lacrado</h2>'+bloco(esperaAnexo()?'A regional ainda precisa comunicar a contagem. Consulte o termo na revisão da tarde antes de assinar.':'Esta pergunta depende do capítulo '+casa.minimo[f.indice]+'. Volte ao caderno quando a cena acontecer.')+bot('escolher','Ver perguntas disponíveis','sec')+bot('x','Voltar ao jogo','prim');
    }else if(etapa==='fim'){
      const x=resumo(),pendente=pendencia();
      body='<h2>'+escape(c.q)+'</h2><section class="lado-ata">'+conclusao(x)+
        (x.ressalva?'':x.estado==='sustentado'?inf(x.revisao?'Você reviu a hipótese. As duas versões estão na ata.':'O par citado sustenta esta leitura.'):pistasDeRevisao(x,c))+
        '</section><section class="lado-controle"><div class="consultas"><details><summary>Fontes e percurso</summary>'+percurso(x)+
        inf(placarVias(progressoVias(),f.indice))+notas()+'</details>'+depois()+'</div>'+
        '<div class="proximos">'+(pendente?bot('retomar',escape(pendente.rotulo)+' · 1 ação','prim'):'')+
        bot('rever',x.estado!=='sustentado'?'Reinvestigar esta dúvida':'Ouvir outro ponto de vista','sec')+
        bot('x','Voltar ao jogo',pendente?'sec':'prim')+bot('balanco','Minha investigação','sec')+
        bot('mais','Próxima pergunta','sec')+bot('escolher','Outra pergunta','sec')+'</div>'+
        inf('Ata salva. O placar do jogo é separado.')+'</section>';
    }else if(etapa==='nova'){
      body='<h2>Reabrir o mesmo caso?</h2>'+bloco('As provas anteriores ficam no histórico. A pergunta e o orçamento de ações mudam. A próxima ata substitui o parecer ativo para esta etapa.')+
        bot('iniciar','Investigar a próxima dúvida','prim')+bot('ata','Manter o parecer','sec');
    }else {
      intro='<div class="label">'+escape(casa.nome)+' · '+(f.indice+1)+'/15</div><h2>'+escape(c.q)+'</h2>'+bloco(c.fato);
      if(etapa==='limite'){
        intro='<h2>'+escape(c.q)+'</h2>';body=suspender();
      }else if(etapa==='ata'){
        intro='<h2>'+escape(c.q)+'</h2>';
        const citadas=f.par.length;
        body='<section class="lado-ata"><div class="consultas"><details data-consulta="fontes"><summary>Pistas ('+f.leads.length+')</summary>'+notas()+'</details>'+
          diario('motivo','Justificar a decisão')+'</div><h3>O que entra na ata?</h3>'+opcoes(c)+
          '</section><section class="lado-controle"><h3 class="sustentam">Fontes · '+citadas+'/2'+
          (o.some(i=>i>=4)?'<span class="mi">Duas pistas ou uma pista e sua diligência</span>':'')+'</h3>'+
          '<div class="pills fontes">'+o.map(x=>bot('v'+x,(f.par.includes(x)?'✓ ':'')+chave(x)+' '+escape(tituloFonte(x)),f.par.includes(x)?'ativo':'')).join('')+'</div>'+
          (citadas<2?inf('Uma só origem vale como hipótese.'):f.papel===2&&f.usou?inf(fragilidade()||'As duas origens cobrem aspectos complementares.'):'')+
          '<div class="pills confianca" role="group" aria-label="Confiança no parecer">'+['Com ressalva','Com segurança'].map((t,j)=>bot('c'+j,t,f.confianca===t?'ativo':'')).join('')+'</div>'+
          '<div class="assinar">'+bot('assinar',citadas===1?'Assinar hipótese':'Assinar parecer','prim',mao==null||!f.confianca||!citadas)+bot('duvida','Ainda há dúvidas','sec')+'</div></section>';
      }else if(!o.length){
        const nome=[casa.nome,nomeOrigem(origemDaNoite()),(f.indice+1)+'/15'].filter(Boolean).join(' · ');
        intro='';
        body='<div class="abertura"><section class="contexto"><div class="rotulo"><span class="label">'+escape(nome)+'</span><span class="saldo">'+livres+' ações</span></div>'+
          '<h2>'+escape(c.q)+'</h2>'+bloco(c.fato)+
          (anterior?'<details><summary>Despacho da manhã</summary>'+bloco(anterior.parecer)+'</details>':'')+
          '<div class="contatos">'+voz(true)+papel()+'</div></section>'+
          '<section class="consulta" aria-label="Qual pista investigar?">'+modelo()+'</section>'+introducao()+'</div>';
      }else if(f.rascunho==null){
        intro='<div class="label">'+escape(casa.nome)+' · '+(f.indice+1)+'/15</div><h2>'+escape(c.q)+'</h2>';
        const conversa=perspectiva().tipo===1&&f.primeira===1;
        const revisao=inf('Você pode mudar de ideia.');
        body='<section class="leitura">'+notas()+
          (conversa?inf('Com ressalva, ouça o relato de novo.'):'')+
          '<div class="consultas"><details data-consulta="relato"><summary>Contexto e relato</summary>'+bloco(c.fato)+orientacao()+(conversa?revisao:'')+'</details>'+bancada()+'</div></section>'+
          '<section class="primeira"><h3>Qual é sua primeira hipótese?</h3>'+certeza()+opcoes(c)+(conversa?'':revisao)+'</section>';
      }else {
        intro='<div class="label">'+escape(casa.nome)+' · '+(f.indice+1)+'/15</div><h2>'+escape(c.q)+'</h2>';
        body='<section class="provas">'+contador();
        if(!painel && livres)body+=modelo();
        else {
          if(f.leads.length>1){
            const ult=f.leads.at(-1);
            body+='<div class="nota"><div class="label">'+chave(ult.origem)+' · '+(ult.eco?'Pista inconclusiva':escape(tituloFonte(ult.origem)))+'</div><p>'+escape(ult.texto)+'</p></div>';
          }else body+=notas();
          if(!livres)body+=inf('Consultas encerradas. Reveja as provas antes de assinar.');
        }
        body+='</section><section class="passos">'+(!painel&&livres?vias():'');
        if(painel && livres){
            const i=o.filter(j=>j<4).includes(f.foco)?f.foco:o.filter(j=>j<4).at(-1);
            const isDup=f.leads.some(l=>l.eco&&l.origem===i);
            const r=c.ramos?.[i];
            const acts=[];
            if(o.filter(j=>j<4).length>1)body+='<div class="pills">'+o.filter(j=>j<4).map(j=>bot('u'+j,rotas[j],i===j?'ativo':'')).join('')+'</div>';
            if(r&&!o.includes(i+4))acts.push(bot('p'+(i+4),escape(r[0])+' · 1 ação'));
            if(!isDup&&!(i===0&&f.antecipou)&&(o.length>=2||livres>1))acts.push(bot('e'+i,escape(r?.[2]||deriva[i])+' · 1 ação'));
            if(acts.length)body+='<div class="stack">'+misturar(acts,k+f.indice+o.length).join('')+'</div>';
        }
        body+=(painel||!livres?'<div class="acoes">'+(livres?bot('outra','Outra via','prim'):'')+bot('ata','Redigir parecer',!livres?'prim':'sec')+'</div>':'')+
          '<div class="consultas">'+vantagem()+bancada()+contribuir();
        if(typeof ctx.maquete==='function' && (!ctx.liberada || ctx.liberada()))body+=bot('maquete','Explorar a maquete','sec');
        body+='<details><summary>Minha hipótese</summary>'+bloco(c.teses[f.rascunho])+inf(funcoes[f.papel]+' · '+dicas[f.papel])+bloco(c.fato)+'</details></div></section>';
      }
    }
    // Ao marcar fontes e grau de confiança, manter abertas as consultas do leitor.
    const consultas=mantem?Array.from(root.querySelectorAll('main details[open][data-consulta]'),d=>d.dataset.consulta):[];
    const oldScroll=root.querySelector('main').scrollTop;
    const aberto=root.querySelector('.bancada[open]')!==null;
    const selecao=root.querySelector('.papel[open]')!==null;
    const old=root.querySelector('main');
    old.dataset.tela=etapa==='campo'&&!marcos()?(!o.length?'inicio':f.rascunho==null?'leitura':etapa):etapa;
    const nav=root.querySelector('header nav');
    nav.innerHTML=abas();
    old.innerHTML=intro+(status?'<p aria-live="polite" class="aviso">'+escape(status)+'</p>':'')+body+(tmp?inf('Armazenamento indisponível. Histórico apenas nesta tela.'):'');
    if(aberto&&root.querySelector('.bancada'))root.querySelector('.bancada').open=true;
    if(selecao&&root.querySelector('.papel'))root.querySelector('.papel').open=true;
    for(const d of old.querySelectorAll('details[data-consulta]'))if(consultas.includes(d.dataset.consulta))d.open=true;
    old.scrollTop=mantem?oldScroll:0;
    root.querySelectorAll('.pills button, .stack button:is([data-a^="t"],[data-a^="h"],[data-a^="j"]),nav button').forEach(b=>b.setAttribute('aria-pressed',String(b.classList.contains('ativo'))));
    const btn=root.querySelector('.flecha');if(btn){btn.setAttribute('aria-label','Vista anterior');root.querySelectorAll('.flecha')[1]?.setAttribute('aria-label','Próxima vista');}
  }
  function agir(a){
    if(!ctx||!a)return;
    const i=Number(a.slice(1)),op=a[0];
    ficha.mostrar=false;
    status='';
    if(a==='x')return sair();
    if(a==='balanco')return abrirBalanco();
    if(a==='baixar')return exportar();
    if(a==='dica'){pedirDica();desenhar(true);return;}
    if(a==='retomar'&&ficha.fim){retomarVerificacao();desenhar();return;}
    if(a==='rever'&&ficha.fim){nova(ficha.indice);etapa='campo';desenhar();return;}
    if(a==='escolher'&&(ficha.fim||!ficha.leads.length)){etapa='escolher';desenhar();return;}
    if(etapa==='escolher'&&op==='q'&&Number.isInteger(i)&&i>=0&&i<menu.length&&!falta(i)&&!esperaAnexo(i)&&(ficha.fim||!ficha.leads.length)){
      nova(i);etapa='campo';desenhar();return;
    }
    if(a==='maquete'&&typeof ctx.maquete==='function'&&(!ctx.liberada||ctx.liberada())){sair();ctx.maquete();return;}
    if(a==='arquivo'||a==='campo'||a==='ata'){etapa=a;if(a==='ata'&&ficha.rascunho===null)etapa='campo';}
    else if(a==='mais'&&ficha.fim){etapa='nova';}
    else if(a==='iniciar'&&ficha.fim){nova((ficha.indice+1)%menu.length);etapa='campo';}
    else if(!ficha.fim && !marcos()){
      if(a==='duvida'&&ficha.rascunho!==null){
        etapa='limite';ficha.examinar=exame()?.chave;delete ficha.possivel;delete ficha.teste;
      }else if(etapa==='limite'&&(a==='limitar'||a==='abster'))concluirLimite(a==='abster');
      else if(etapa==='limite'&&/^[hj][012]$/.test(a)){
        if(op==='h')ficha.possivel=i;else ficha.teste=i;
      }
      else if(['pedido','amostra','conversa'].includes(a))usarVoz(a);
      else if(a==='assinar')assinar();
      else if(a==='oficina')return oficina();
      else if(a==='papel')especial();
      else if(op==='b'&&a.length===2&&ficha.papel===1)especial(i);
      else if(a==='trazer')recuperar();
      else if(op==='y'&&Number.isInteger(i))recuperar(i);
      else if(op==='u'&&i<4&&origens().includes(i)){ficha.foco=i;salvar();}
      else if(op==='g'&&[0,1].includes(i)&&ficha.rascunho===null){ficha.antes=i?'Com segurança':'Com ressalva';salvar();}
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
    desenhar(etapa==='limite'&&/^[hj]\d$/.test(a) || etapa==='ata'&&/^[ctv]\d$/.test(a) || /^[rfzgu]\d$|^(prev|next|plano)$/.test(a));
    const obj=root.querySelector('.obj');
    if(obj && anteriorGrau && !acesso2D && !w.matchMedia?.('(prefers-reduced-motion: reduce)').matches){
      const n=Number.parseInt(anteriorGrau,10),alvo=Number.parseInt(obj.style.getPropertyValue('--graus'),10);
      const delta=((alvo-n+540)%360)-180;
      if(delta)obj.animate?.([{transform:'rotateY('+n+'deg)'},{transform:'rotateY('+(n+delta)+'deg)'}],{duration:380,easing:'ease-out'});
    }
  }
  function sair(){
    encerrarBalanco?.();
    encerrarOficina();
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
      root.innerHTML='<style>'+css+'\ndialog button,dialog summary,dialog select,dialog .of-lab button,dialog .of-lab input[type=range]{min-height:44px!important}dialog button{min-width:44px}dialog .of-lab .of-ar button{min-width:44px}</style><dialog aria-label="Caderno de provas"><header><div><span>MOSAICO</span><b>Caderno de provas</b></div><nav aria-label="Caderno de provas"></nav><button type="button" class="alt sair" aria-label="Fechar caderno" data-a="x"><svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 5L19 19M5 19L19 5"/></svg><span>Fechar</span></button></header><main></main></dialog>';
      dialog=root.querySelector('dialog');
      root.addEventListener('input',escrever);
      root.addEventListener('change',escrever);
      root.addEventListener('click',e=>{
        const b=e.target.closest('button');
        if(!b||b.disabled)return;
        e.stopPropagation();
        const a=b.dataset.a;
        agir(a);
        if(e.isTrusted&&e.detail===0&&dialog.open&&!encerrarBalanco){
          const item=root.querySelector('button[data-a="'+a+'"]:not(:disabled)') || root.querySelector('main h2');
          if(item){if(item.tagName==='H2')item.tabIndex=-1;item.focus({preventScroll:false});}
        }
      });
      root.addEventListener('keydown',e=>{if(e.key==='Escape'&&!dialog.classList.contains('of-aberta'))sair();e.stopPropagation();});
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
      if(typeof ctx.capitulo==='function'||typeof ctx.anexo==='function'){
        let m=marcos();
        temporizador=setInterval(()=>{if(!dialog.open){clearInterval(temporizador);return;}if(m!==marcos()){m=marcos();desenhar();}},800);
      }
    }
    desenhar();return true;
  }
  function encerrarOficina(){if(typeof fecharOficina==='function')fecharOficina();}
    // Oficina do Caderno. Uma projeção ortográfica dos mesmos modelos fornece a
  // planta e a vista elevada. Em RA a inscrição no vídeo é manual, sem rastrear
  // superfícies, fotografar, transmitir nem gravar a imagem da câmera.
  let oficinaAtiva = null;
  function fecharOficina() { if (oficinaAtiva) oficinaAtiva(); }
  function abrirOficina({tipo, antigo, novo, peso, plano, aoFechar}={}) {
    if (!dialog?.open || !['costa','banco','eco'].includes(tipo)) return false;
    fecharOficina();
    const doc = dialog.ownerDocument, win = doc.defaultView;
    const casa = tipo==='costa', banco = tipo==='banco';
    const n = casa ? 'A janela da casa' : banco ? 'Lacres em confronto' : 'Mídias sob a lupa';
    const selos = [antigo,novo].map(s=>String(s||'').replace(/[^\dA-Za-z-]/g,'').slice(0,12)||'—');
    const diferenca = Number(peso), temMassa = Number.isFinite(diferenca) && diferenca>0;
    const origem = root.activeElement;
    const painel = doc.createElement('section');
    painel.className='of-lab';
    painel.setAttribute('aria-label','Oficina de investigação');
    const botao=(id,t,extra='')=>'<button type="button" data-of="'+id+'" '+extra+'>'+t+'</button>';
    const pista=(id,rotulo,min,max,valor,passo=1)=>'<label class="of-pista"><span>'+rotulo+'</span><input type="range" aria-label="'+rotulo+'" min="'+min+'" max="'+max+'" value="'+valor+'" step="'+passo+'" data-of="'+id+'"><output></output></label>';
    const comandos = casa ?
      pista('posto','Posição',-1,1,-1)+'<div class="of-fila">'+[1,2,3].map(i=>botao('cl'+i,i+'º clarão')).join('')+'</div>'+botao('troca','Simular troca') :
      banco ? pista('giro','Girar',-35,35,25,5)+pista('registro','Registro',-60,60,-45,5)+botao('alternar','Ver selo anterior') :
      '<div class="of-fila">'+botao('capaA','Retirar capa A')+botao('capaB','Retirar capa B')+'</div><div class="of-fila">'+botao('girar','Girar peça B')+botao('lupa','Usar lupa')+'</div>';
    painel.innerHTML=`
    <style>
      dialog.of-aberta{width:min(96vw,610px)}
      dialog.of-aberta>header,dialog.of-aberta>main{display:none!important}
      .of-lab{overflow:auto;overscroll-behavior:contain;scrollbar-width:thin;padding:15px 17px max(16px,env(safe-area-inset-bottom));display:grid;gap:11px;background:radial-gradient(ellipse at 20% -8%,#264458 0,#152735 45%,#0c1924 100%);color:#f4f6f8}
      .of-lab *{min-width:0}
      .of-lab [hidden]{display:none!important}
      .of-lab button{min-height:43px;padding:7px 10px;font-size:14px;font-weight:640;line-height:1.25;border-radius:10px}
      .of-lab button[aria-pressed=true]{border-color:var(--oro);box-shadow:inset 0 -3px var(--oro);background:#102130;color:var(--oro)}
      .of-lab button[data-of=voltar]{box-shadow:none;background:#183041}
      .of-lab button[data-of=guardar]{width:100%;background:var(--oro);color:#0a1924;border:1px solid #fff9;font-weight:800}
      .of-head,.of-fila,.of-lab .of-pista{display:flex;align-items:center;gap:8px}
      .of-head{justify-content:space-between}
      .of-head strong{font:600 clamp(18px,4.8vw,24px)/1.1 Georgia,serif;display:block}
      .of-head small,.of-lab .of-passos{display:block;color:var(--oro);text-transform:uppercase;font-size:11px;letter-spacing:1.45px;font-weight:750;margin-bottom:4px}
      .of-fila button{flex:1 1 0}
      .of-cena,.of-ferramentas{display:grid;gap:10px;align-content:start}
      .of-palco{position:relative;isolation:isolate;overflow:hidden;border:1px solid #4b6879;border-radius:14px;background:radial-gradient(ellipse at 50% 25%,#1d394c,#061420 88%);box-shadow:inset 0 0 25px #04101b66;aspect-ratio:1.56;user-select:none;-webkit-user-select:none}
      .of-palco>video,.of-palco>.of-arte,.of-palco svg,.of-reticula{position:absolute;width:100%;height:100%;inset:0}
      .of-palco>video{object-fit:cover;opacity:.72;pointer-events:none}
      .of-palco.of-video{touch-action:none;cursor:move}.of-palco.of-volume{touch-action:pan-x;cursor:ns-resize}.of-palco:focus-visible{outline:2px solid var(--oro);outline-offset:3px}
      .of-arte{pointer-events:none}
      .of-reticula{background:linear-gradient(#89b9cf10 1px,transparent 1px) center/24px 24px,linear-gradient(90deg,#89b9cf10 1px, transparent 1px) center/24px 24px;pointer-events:none}
      .of-aba button{box-shadow:none;background:#0e2332;color:#d1e6ef}
      .of-msg,.of-orientar{font-size:14px;line-height:1.34;color:#e2eef1}
      .of-orientar{font-size:13px;color:#c2dce7}
      .of-msg{border-left:3px solid var(--oro);padding:6px 10px;border-radius:0 8px 8px 0;background:#040e193f}
      .of-lab .of-pista{font-size:14px;font-weight:630;line-height:1.2}
      .of-pista span{flex:0 0 64px}.of-pista output{flex:0 0 56px;font-size:13px;color:var(--oro);text-align:right;font-variant-numeric:tabular-nums}
      .of-pista input{accent-color:var(--oro);margin:0;flex:1;min-height:39px;cursor:grab;touch-action:pan-y}
      .of-pista input:focus-visible{outline:2px solid var(--oro);outline-offset:2px}
      .of-lab .of-ar button{padding:4px;min-height:36px}
      .of-comandos{display:grid;gap:8px}
      @media(max-height:740px){.of-lab,.of-cena,.of-ferramentas,.of-comandos{gap:6px}.of-lab{padding:9px 12px 12px}.of-head small{display:none}.of-lab button{font-size:13px;min-height:40px}.of-lab .of-pista input{min-height:34px}}
      @media(max-width:360px){.of-lab{padding:7px 9px 12px}.of-lab button{font-size:13px;padding:7px}.of-msg{font-size:13px}.of-head small{display:none}.of-fila{gap:5px}}
      @media(max-height:600px) and (max-width:370px){.of-lab .of-palco{height:29dvh;aspect-ratio:auto}.of-lab .of-msg{line-height:1.2}.of-lab .of-passos{margin-bottom:2px}}
      @media(orientation:landscape) and (min-width:560px) and (max-height:620px){
        dialog.of-aberta{width:min(97vw,985px)}
        .of-lab{grid-template-columns:1.05fr 1fr;align-items:center;column-gap:16px}
        .of-head{grid-column:1/-1}.of-lab .of-palco{aspect-ratio:auto;height:min(56dvh,317px)}
        .of-lab .of-head strong{font-size:20px}
        .of-lab .of-msg{font-size:13px}
      }
    </style>
    <div class="of-head"><div><small>MOSAICO · Oficina</small><strong>${n}</strong></div>${botao('voltar','Voltar')}</div>
    <div class="of-cena">
      <div class="of-fila of-aba" role="group" aria-label="Visualização">${botao('m2','Planta 2D')}${botao('m3','Modelo 3D')}${botao('mar','Câmera RA')}</div>
      <div class="of-palco"><video muted playsinline hidden aria-hidden="true"></video><div class="of-reticula"></div><div class="of-arte" role="img"></div></div>
      <div class="of-orientar" role="status" hidden></div>
      <div class="of-ar" hidden><div class="of-fila">${botao('reduzir','Reduzir')}${botao('centrar','Centralizar')}${botao('ampliar','Ampliar')}</div></div>
    </div>
    <div class="of-ferramentas">
      <div class="of-msg" role="status" aria-atomic="true"></div>
      <div class="of-comandos">${comandos}</div>
      ${botao('guardar','Registrar observação','disabled')}
    </div>`;
    const el=(q)=>painel.querySelector(q), ac=(id)=>el('[data-of="'+id+'"]');
    const palco=el('.of-palco'), arte=el('.of-arte'), video=el('video'), aviso=el('.of-orientar');
    const seleciona=(id,b)=>ac(id).setAttribute('aria-pressed',String(b));
    const saida=(id,t)=>{const inp=ac(id);inp.nextElementSibling.textContent=t;inp.setAttribute('aria-valuetext',t);};
    let modo=plano?'2D':'3D', finalizada=false, observacao='', fechada=false;
    let luz=1, troca=false, anterior=false, abertaA=false, abertaB=false, girada=false, lupa=false;
    const vistos=new Set();
    let camera=null, sessao=0, ponteiro=null, zoom=1, dx=0, dy=0, inclinacao=36;
    const angulo=()=>modo==='2D'?0:inclinacao*Math.PI/180;
    const encurtamento=()=>Math.cos(angulo());
    const limita=(x,a,b)=>Math.max(a,Math.min(b,x));
    function ajustar(){
      arte.style.transform=modo==='RA'?'translate('+dx+'%, '+dy+'%) scale('+zoom+')':'';
    }
    function recado(msg){
      aviso.hidden=!msg; aviso.textContent=msg;
    }
    function desligar(msg=''){
      sessao++;
      const fluxo=camera;camera=null;
      if(fluxo)fluxo.getTracks().forEach(t=>t.stop());
      video.srcObject=null; video.hidden=true;
      palco.classList.remove('of-video'); palco.removeAttribute('tabindex'); palco.removeAttribute('aria-label');
      el('.of-ar').hidden=true;
      ac('mar').textContent='Câmera RA';
      ponteiro=null;
      if(modo==='RA')modo='3D';
      ajustar();recado(msg);
    }
    async function ligar(){
      if (camera || ac('mar').textContent==='Cancelar') {desligar();desenho();return;}
      if(!win.navigator.mediaDevices?.getUserMedia){
        recado('A câmera está indisponível. Todas as operações podem ser feitas em 2D e 3D.');return;
      }
      const minha=++sessao;
      ac('mar').textContent='Cancelar';
      recado('Aguardando autorização. O vídeo fica neste aparelho e não é gravado.');
      try {
        const fluxo=await win.navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:{ideal:'environment'}}});
        if(fechada || minha!==sessao || doc.hidden || !dialog.open){
          fluxo.getTracks().forEach(t=>t.stop());return;
        }
        camera=fluxo;
        fluxo.getVideoTracks().forEach(t=>t.addEventListener('ended',()=>{if(camera===fluxo){desligar('Câmera encerrada.');desenho();}},{once:true}));
        video.muted=true;video.srcObject=fluxo;video.hidden=false;
        await video.play();
        if(fechada||minha!==sessao)return;
        modo='RA';zoom=.86;dx=dy=0;
        palco.classList.add('of-video');palco.tabIndex=0;palco.setAttribute('aria-label','Alinhe o modelo por arraste ou pelas setas.');
        el('.of-ar').hidden=false;
        ac('mar').textContent='Desligar RA';
        recado('Alinhamento manual sobre vídeo local. Arraste o modelo ou use as setas. Sem gravação nem rastreamento.');
        desenho();
      } catch(e) {
        if(!fechada && minha===sessao){desligar('A câmera não abriu. Continue por qualquer vista sem perder o ensaio.');desenho();}
      }
    }
    const esconder=()=>{if(doc.hidden){desligar();desenho();}};
    const sumir=()=>{if(!fechada){desligar();desenho();}};
    function tecla(e){
      if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();terminar(false);}
    }
    // O menu de origem fica oculto, para que o foco nunca escape da oficina.
    const observa=new win.MutationObserver(()=>{if(!dialog.open || !dialog.isConnected || !painel.isConnected)terminar(null);});
    function terminar(registrar){
      if(fechada)return;
      fechada=true;
      const resultado={concluida:!!registrar&&finalizada,observacao:registrar&&finalizada?observacao:'',modo};
      observa.disconnect();desligar();
      doc.removeEventListener('visibilitychange',esconder);
      win.removeEventListener('pagehide',sumir);
      root.removeEventListener('keydown',tecla,true);
      dialog.removeEventListener('close',cancelar);
      dialog.classList.remove('of-aberta');painel.remove();
      oficinaAtiva=null;
      if(registrar!==null){
        if(origem?.isConnected)origem.focus({preventScroll:true});
        if(typeof aoFechar==='function')aoFechar(resultado);
      }
    }
    function cancelar(){terminar(null);}
    oficinaAtiva=cancelar;
    doc.addEventListener('visibilitychange',esconder);
    win.addEventListener('pagehide',sumir);
    root.addEventListener('keydown',tecla,true);
    dialog.addEventListener('close',cancelar);
    observa.observe(dialog,{attributes:true,attributeFilter:['open'],childList:true});
    if(root.host?.parentNode)observa.observe(root.host.parentNode,{childList:true});
    painel.addEventListener('pointerdown',e=>e.stopPropagation());
    painel.addEventListener('pointerup',e=>e.stopPropagation());
    palco.addEventListener('pointerdown',e=>{
      if(modo==='2D'||ponteiro)return;
      palco.setPointerCapture?.(e.pointerId);
      ponteiro={id:e.pointerId,x:e.clientX,y:e.clientY,a:dx,b:dy,t:inclinacao};
    });
    palco.addEventListener('pointermove',e=>{
      if(ponteiro?.id!==e.pointerId)return;
      if(modo==='3D'){
        const prox=limita(Math.round(ponteiro.t+68*(e.clientY-ponteiro.y)/palco.clientHeight),15,57);
        if(prox!==inclinacao){inclinacao=prox;desenho();}
        return;
      }
      dx=limita(ponteiro.a+100*(e.clientX-ponteiro.x)/palco.clientWidth,-42,42);
      dy=limita(ponteiro.b+100*(e.clientY-ponteiro.y)/palco.clientHeight,-42,42);ajustar();
    });
    for(const evento of ['pointerup','pointercancel','lostpointercapture'])palco.addEventListener(evento,()=>ponteiro=null);
    palco.addEventListener('keydown',e=>{
      if(modo==='3D'&&['ArrowDown','ArrowUp'].includes(e.key)){
        e.preventDefault();e.stopPropagation();inclinacao=limita(inclinacao+(e.key==='ArrowUp'?-6:6),15,57);desenho();return;
      }
      if(modo!=='RA'||!e.key.startsWith('Arrow'))return;
      e.preventDefault();e.stopPropagation();
      dx=limita(dx+(e.key==='ArrowLeft'?-4:e.key==='ArrowRight'?4:0),-42,42);
      dy=limita(dy+(e.key==='ArrowUp'?-4:e.key==='ArrowDown'?4:0),-42,42);ajustar();
    });
    // Losangos de referência, malha e sólidos projetados em três eixos.
    const lista=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
    const texto=(x,y,t,tam=18,cor='#e2f3ff',al='middle')=>`<text x="${x}" y="${y}" text-anchor="${al}" fill="${cor}" font-family="system-ui,sans-serif" font-size="${tam}" font-weight="700">${t}</text>`;
    const defs=`<defs>
       <linearGradient id="of-aco" x2=".35" y2="1"><stop stop-color="#fcf7cf"/><stop offset=".31" stop-color="#9b7140"/><stop offset=".55" stop-color="#ffdfa0"/><stop offset="1" stop-color="#91603e"/></linearGradient>
       <linearGradient id="of-tecido" x2=".77" y2=".95"><stop stop-color="#ae8960"/><stop offset=".56" stop-color="#7a5436"/><stop offset="1" stop-color="#452d27"/></linearGradient>
       <linearGradient id="of-mar" x2="0" y2="1"><stop stop-color="#1e556e"/><stop offset="1" stop-color="#0b283e"/></linearGradient>
       <linearGradient id="of-azul" x2=".6" y2="1"><stop stop-color="#5086cd"/><stop offset=".56" stop-color="#245198"/><stop offset="1" stop-color="#142f5b"/></linearGradient>
       <linearGradient id="of-placa" x2=".8" y2="1"><stop stop-color="#23706a"/><stop offset="1" stop-color="#0b2432"/></linearGradient>
       <linearGradient id="of-luz" x2=".7" y2="1"><stop stop-color="#fff7c6"/><stop offset="1" stop-color="#cb9453"/></linearGradient>
       <pattern id="of-trama" width="7" height="7" patternUnits="userSpaceOnUse"><path d="M0 1L7 3M3 0L1 7" stroke="#ffe6ac" stroke-width=".7" opacity=".3"/></pattern>
    </defs>`;
    function solido(x,y,larg,prof,altura,ang,face,lateral){
      const t=ang*Math.PI/180, c=Math.cos(t),s=Math.sin(t),h=Math.sin(angulo())*altura/.59;
      const k=encurtamento(), a=larg/2,b=prof/2;
      const vertices=[[-a,-b],[a,-b],[a,b],[-a,b]].map(([u,v])=>[u*c-v*s,k*(u*s+v*c)]);
      const pontos=vertices.map(([u,v])=>[u+x,v+y]);
      let lados='';
      for(let i=0;i<4;i++){
        const [X,Y]=pontos[i],[U,V]=pontos[(i+1)%4];
        if(U<X && h)lados+=`<path d="M${X} ${Y}L${U} ${V}v${h}L${X} ${Y+h}Z" fill="${lateral}" stroke="#0a1724" stroke-width="1.2"/>`;
      }
      return lados+`<g transform="matrix(${c} ${k*s} ${-s} ${k*c} ${x} ${y})">${face}</g>`;
    }
    function janela(){
      const pos=+ac('posto').value, vigia=pos===0, x=171+pos*114, ocupante=troca&&luz===3?'B':'A';
      const lado=luz===1?-1:luz===3?1:0, alvo=171+lado*38;
      const bloqueado=luz===2 || pos!==0;
      if(vigia)vistos.add(luz===3&&troca?4:luz);
      const via=['Popa','Vigia','Proa'][pos+1];
      saida('posto',via);seleciona('troca',troca);
      ac('troca').textContent=troca?'Desfazer a troca':'Simular a troca';
      [1,2,3].forEach(i=>seleciona('cl'+i,i===luz));
      const prox=[1,2,3,4].find(i=>!vistos.has(i));
      const instr=!vigia?'Mova a mira para o posto do vigia.':
        prox===4?'Simule a troca e examine o 3º clarão.':
        prox===3&&troca?'Desfaça a troca e examine o 3º clarão.':
        prox?'Confira o '+prox+'º clarão na posição do vigia.':'Compare a imagem do 3º clarão com e sem troca.';
      const visao=luz===2?'A onda encobre o vidro.':vigia?'O vidro revela uma silhueta sem rosto.':'A mira aponta para a parede.';
      observacao='No ensaio, uma pessoa e duas em revezamento produzem os mesmos contornos no 1º e no 3º clarões. A onda encobre o 2º. O registro não identifica quem estava ali.';
      finalizada=vistos.size===4;
      const msg=finalizada?'O mesmo contorno é possível com ou sem troca. O ensaio testa essa possibilidade, sem identificar ninguém.':instr+' '+visao;
      const silhueta=`<path d="M412 171Q414 133 437 133H459Q483 133 484 171V181H412Z" fill="#172534"/><ellipse cx="448" cy="116" rx="16" ry="21" fill="#172534"/>`;
      const casa3=solido(171,90,258,118,23,0,`
        <rect x="-129" y="-59" width="258" height="118" fill="url(#of-tecido)" stroke="#d4b793" stroke-width="3"/>
        ${lista(11,i=>`<path d="M${-110+i*22} -58v116" stroke="#ffdda84d"/>`)}
        <path d="M-125 58V-54H125V58M-129 54h66M129 54H63" fill="none" stroke="#ebd2a9" stroke-width="10"/>
        <path d="M-63 55H63" stroke="#97edf5" stroke-width="6"/>
        <path d="${troca?'M-38 21Q-85 10 -83 -21 M78 -18Q78 25 38 21':'M-38 21H40'}" stroke="#f0e7c4" stroke-width="2.5" stroke-dasharray="5,5" fill="none"/>
        <text x="0" y="-20" font-size="18" font-family="system-ui" font-weight="700" fill="#fff4d8" text-anchor="middle">ENSAIO</text>
        ${luz===2&&troca?`<circle cx="-83" cy="-21" r="18" fill="#152634" stroke="#ffe2a0" stroke-width="2"/>${texto(-83,-15,'A',19)}<circle cx="78" cy="-18" r="18" fill="#164850" stroke="#79ede3" stroke-width="2"/>${texto(78,-12,'B',19)}`:
          `<circle cx="${lado*38}" cy="21" r="19" fill="${ocupante==='A'?'#152634':'#164850'}" stroke="${ocupante==='A'?'#ffe2a0':'#79ede3'}" stroke-width="3"/>${texto(lado*38,28,ocupante,20)}`}
      `,'#3e3026');
      const janelaY=90+54*encurtamento();
      const svg=`
      <rect x="18" y="154" width="308" height="170" rx="25" fill="url(#of-mar)"/>
      ${lista(8,i=>`<path d="M${26+i%2*15} ${171+i*19} q12 -6 24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0" stroke="#8dd4ef" opacity=".23" fill="none"/>`)}
      ${casa3}
      <path d="M${x} 281 L${vigia?111:x-27} ${janelaY}H${vigia?231:x+27}Z" fill="#fff397" opacity=".26"/>
      <path d="M${x} 281L${vigia?alvo:x} ${janelaY}" stroke="#ffe9aa" stroke-dasharray="5 5" stroke-width="2.7"/>
      ${luz===2?'<path d="M28 201Q89 177 152 201T319 190L316 225Q163 223 28 233Z" fill="#4186a8"/><path d="M28 201Q89 177 152 201T319 190" stroke="#d4fbff" stroke-width="9" fill="none"/>':''}
      <path d="M32 257H270Q299 259 318 280Q304 301 270 304H32Z" fill="#20344a" stroke="#d9e6df" stroke-width="4"/>
      <path d="M57 266V295M171 266V295M285 266V295" stroke="#8eacc4" stroke-width="5"/>
      <circle cx="${x}" cy="280" r="15" fill="#ffdb84" stroke="#1e343d" stroke-width="4"/>
      <g transform="translate(-4,0)">
      ${texto(438,44,'MIRA FIXA',18,'#edd5a2')}
      <rect x="355" y="62" width="166" height="135" rx="8" fill="#08131a" stroke="#ac8860" stroke-width="7"/>
      <rect x="368" y="75" width="140" height="109" fill="url(#of-luz)"/>
      ${luz===2?`<path d="M368 90Q393 69 424 89T508 86V184H368Z" fill="#4683a0"/><path d="M368 90Q393 69 424 89T508 86" stroke="#e2f3ff" stroke-width="6" fill="none"/>`:bloqueado?'<rect x="368" y="75" width="140" height="109" fill="url(#of-tecido)"/>':`<g transform="translate(${lado*24-10},0)">${silhueta}</g>`}
      <path d="M438 74V185M366 118H510" stroke="#352f29" stroke-width="6"/>
      ${texto(438,230,via,20)}${texto(438,262,luz+'º clarão',20,'#b6d0dc')}
      ${texto(438,298,troca?'A → B':'A → A',23,'#91ebdb')}
      </g>`;
      return [svg,msg,via+'. '+luz+'º clarão. '+visao+' Ensaio '+(troca?'com':'sem')+' troca.'];
    }
    function malote(){
      const gir=+ac('giro').value, reg=+ac('registro').value, reto=gir===0, encaixe=reto&&reg===0;
      const id=anterior?selos[0]:selos[1];
      saida('giro',gir+'°');saida('registro',reg===0?'Centro':(reg<0?'← ':'→ ')+Math.abs(reg));
      if(encaixe)vistos.add(anterior?'A':'B');
      finalizada=vistos.size===2;
      ac('alternar').textContent=anterior?'Ver selo da saída':'Ver selo anterior';
      const instr=!reto?'Gire o malote até nivelar a costura branca com a linha tracejada.':
        !encaixe?'Desloque o registro até os dois anéis cobrirem os rebites.':
        !finalizada?'As marcas coincidem. Alterne o selo para comparar os códigos no mesmo encaixe.':'Os pontos de fixação coincidem. Os códigos mudam entre os dois registros.';
      observacao='Os dois pontos da trava coincidem. O lacre '+selos[0]+' foi retirado e '+selos[1]+' seguiu na saída. A troca não demonstra o conteúdo.';
      const face=`
        <rect x="-157" y="-77" width="314" height="154" rx="11" fill="url(#of-tecido)" stroke="#d2ab76" stroke-width="3"/>
        <rect x="-155" y="-75" width="310" height="150" rx="10" fill="url(#of-trama)"/>
        <path d="M-141 -60H141V59H-141Z" stroke="#d5ba95" stroke-width="2.4" stroke-dasharray="5 4" fill="none"/>
        <path d="M-105 -75V64M105 -75V64" stroke="#3f2921" stroke-width="21"/>
        <path d="M-105 -75V65M105 -75V65" stroke="#b9a685" stroke-width="2" stroke-dasharray="8 5"/>
        <path d="M-69 -13Q-64 -60 0 -57Q64 -60 69 -13" stroke="#37281d" stroke-width="27" fill="none"/>
        <path d="M-69 -13Q-64 -60 0 -57Q64 -60 69 -13" stroke="#fff7dc" stroke-width="4" stroke-dasharray="6 3" fill="none"/>
        <path d="M-156 -8H156" stroke="#1c1715" stroke-width="17"/>
        <path d="M-156 -8H156" stroke="url(#of-aco)" stroke-width="10" stroke-dasharray="4 3"/>
        <rect x="-87" y="-28" width="174" height="40" rx="9" fill="#283945" stroke="#d4c19a" stroke-width="2"/>
        ${[-64,64].map(x=>`<circle cx="${x}" cy="-8" r="12" fill="url(#of-aco)"/><circle cx="${x}" cy="-8" r="6" fill="#261e1b"/>`).join('')}
        <rect x="-52" y="-23" width="104" height="31" rx="7" fill="${anterior?'#8b3636':'#074c51'}" stroke="#fbe8bc" stroke-width="2"/>
        ${texto(0,0,encaixe?id:'••••',20,'#fff8e8')}
        <path d="M-118 49H118" stroke="#ffffee" stroke-width="4" stroke-dasharray="7 4"/>
        <path d="M-84 24H84" stroke="#fff3d025" stroke-width="8"/>
      `;
      const k=encurtamento(), c=encaixe?'#77ffe3':'#ffdd8a';
      const svg=`<ellipse cx="273" cy="200" rx="174" ry="72" opacity=".52" fill="#000a12"/>
        ${solido(270,161,303,147,31,gir,face,'#423028')}
        <g transform="translate(${270+reg},161)">
          <rect x="-165" y="${-k*82}" width="330" height="${k*164}" fill="#86d4e311" stroke="#84dce97f" stroke-width="2" rx="11"/>
          <path d="M-185 ${k*49}H185" stroke="${c}" stroke-dasharray="10 6" stroke-width="3" fill="none"/>
          ${[-64,64].map(x=>`<circle cx="${x}" cy="${-8*k}" r="19" stroke="${c}" stroke-width="3" fill="none"/><path d="M${x} ${-8*k-27}v11M${x} ${-8*k+16}v11" stroke="${c}" stroke-width="3"/>`).join('')}
        </g>
        <rect x="28" y="10" width="484" height="35" rx="10" fill="#071924"/>
        ${texto(270,34,'REGISTRO  ·  '+(anterior?'ANTES DO CORTE':'NA SAÍDA'),19,'#cfecf3')}
        <rect x="104" y="292" width="332" height="44" fill="#08151d" rx="10"/>
        ${texto(270,321,encaixe?id:'Alinhe as duas marcas',23,c)}`;
      return [svg,instr,(anterior?'Antes do corte':'Na saída')+'. '+(encaixe?'Selo '+id:instr)];
    }
    function midias(){
      seleciona('capaA',abertaA);seleciona('capaB',abertaB);
      seleciona('girar',girada);seleciona('lupa',lupa);
      ac('capaA').textContent=abertaA?'Repor capa A':'Retirar capa A';
      ac('capaB').textContent=abertaB?'Repor capa B':'Retirar capa B';
      ac('lupa').textContent=lupa?'Afastar lupa':'Usar lupa';
      ac('lupa').disabled=!(abertaA&&abertaB&&girada);
      const ok=abertaA&&abertaB&&girada&&lupa;
      if(ok)finalizada=true;
      const instr=!abertaA||!abertaB?'Retire as duas capas. Preserve o conteúdo pessoal.':
        !girada?'Gire a peça B para alinhar as fileiras de contatos.':
        !lupa?'Aproxime a lupa das duas fileiras alinhadas.':
        'Em A há um vão entre os contatos centrais. Em B um fio de cobre liga os dois.';
      observacao='Só a peça B, do distribuidor, tem uma ponte de cobre entre os contatos centrais.'+(temMassa?' A mídia pessoal pesa 18 g e B pesa '+(18+diferenca)+' g.':'')+' Nenhum conteúdo foi aberto.';
      const contatos=(b)=>`<path d="M-74 53H74V104H-74Z" fill="#0c222d" stroke="#86a1aa" stroke-width="1.5"/>
       ${lista(6,i=>`<rect x="${-68+i*24}" y="58" width="16" height="40" rx="3.4" fill="url(#of-aco)" stroke="#f1d697" stroke-width="1.5"/>`)}
       ${b?'<path d="M-12 74Q0 66 12 74" fill="none" stroke="#391807" stroke-width="11"/><path d="M-12 74Q0 66 12 74" fill="none" stroke="#fc9850" stroke-width="8"/><path d="M-12 73Q0 65 12 73" fill="none" stroke="#ffdbaf" stroke-width="2"/><g fill="#ffefd5" stroke="#cf5827" stroke-width="2"><circle cx="-12" cy="74" r="5"/><circle cx="12" cy="74" r="5"/></g>':''}`;
      const placa=b=>{
        const ab=b?abertaB:abertaA, x=b?397:143;
        const face=ab?`<rect x="-89" y="-111" width="178" height="222" rx="11" fill="url(#of-placa)" stroke="#66aaa0" stroke-width="3"/>
          ${lista(6,i=>`<path d="M${-60+i*24} 58 v-12 L${-35+i*14} 14V-39" stroke="#64baaa" stroke-width="2.5" fill="none"/>`)}
          <path d="M-67 25V-64L-42 -88H16M67 25V-82H42" fill="none" stroke="#9ab4ae" stroke-width="2.5"/>
          ${lista(8,i=>`<path d="M-52 ${-47+i*8}h104" stroke="#d7cd9e" stroke-width="4"/>`)}
          <rect x="-42" y="-55" width="84" height="76" rx="6" fill="#0c1721" stroke="#719293" stroke-width="2"/>
          ${texto(0,-8,b?'B':'A',26,'#c3eae4')}
          <circle cx="-67" cy="25" r="5" fill="#ffdd9b"/><circle cx="67" cy="25" r="5" fill="#ffdd9b"/>
          ${contatos(b)}`:`<rect x="-90" y="-112" width="180" height="224" rx="14" fill="url(#of-azul)" stroke="#92c6fa" stroke-width="3"/>
          <rect x="-77" y="-99" width="154" height="198" rx="8" fill="none" stroke="#0f274a" stroke-width="4"/>
          ${lista(7,i=>`<path d="M${-54+i*18} -80v42" stroke="#163967" stroke-width="10" stroke-linecap="round"/><path d="M${-51+i*18} -79v40" stroke="#6fb3ee" stroke-width="2" stroke-linecap="round"/>`)}
          ${texto(0,17,b?'B':'A',33,'#bde9fa')}
          <path d="M-28 57L0 80L28 57Z" fill="#88c4fd"/>`;
        const massa=ab&&(!b||temMassa)?(18+(b?diferenca:0))+' g':'Capa';
        return `<rect x="${x-107}" y="7" width="214" height="34" rx="9" fill="#091e2f"/>
          ${texto(x,31,b?'B · Distribuidor':'A · Pessoal',20)}
          <ellipse cx="${x}" cy="254" rx="107" ry="36" fill="#020d16" opacity=".7"/>
          ${solido(x,167,169,212,20,b&&!girada?180:0,face,'#0d2938')}
          ${ok?`<g transform="translate(${x} 186)"><rect x="-120" y="-54" width="240" height="108" rx="40" stroke="#c6eafa" stroke-width="4" fill="#0c1b27"/><g transform="scale(1.52) translate(0,-78)">${contatos(b)}</g></g>`:''}
          <rect x="${x-64}" y="296" width="128" height="39" rx="9" fill="#0a1b28"/>
          ${texto(x,323,massa,23,'#9ce4d6')}`;
      };
      return [placa(false)+placa(true),instr,'A, mídia pessoal. B, distribuidor. '+(ok?observacao:instr)];
    }
    function desenho(){
      if(fechada)return;
      seleciona('m2',modo==='2D');seleciona('m3',modo==='3D');seleciona('mar',modo==='RA');
      palco.classList.toggle('of-volume',modo==='3D');
      ac('m3').textContent=modo==='3D'?'Inclinar 3D':'Modelo 3D';
      if(modo==='3D'){
        palco.tabIndex=0;palco.setAttribute('aria-label','Inclinação de '+inclinacao+' graus. Arraste na vertical ou use as setas para cima e para baixo.');
      } else if(modo==='2D'){palco.removeAttribute('tabindex');palco.removeAttribute('aria-label');}
      const [grafico,msg,descricao]=casa?janela():banco?malote():midias();
      arte.setAttribute('aria-label',descricao);
      arte.innerHTML=`<svg viewBox="0 0 540 346" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${defs}${grafico}</svg>`;
      el('.of-msg').innerHTML='<span class="of-passos">'+(finalizada?'Observação disponível':casa?'Ensaio · '+vistos.size+'/4':banco?'Ajuste · '+vistos.size+'/2':'Inspeção sem leitura')+'</span>'+msg;
      ac('guardar').disabled=!finalizada;
      ajustar();
    }
    painel.addEventListener('input',e=>{if(e.target.type==='range')desenho();});
    painel.addEventListener('click',e=>{
      e.stopPropagation();
      const b=e.target.closest('button[data-of]');
      if(!b||b.disabled)return;
      const op=b.dataset.of;
      if(op==='voltar'||op==='guardar'){terminar(op==='guardar');return;}
      if(op==='mar'){ligar();return;}
      if(op==='m3'&&modo==='3D'){inclinacao=inclinacao<30?36:inclinacao<43?53:16;}
      else if(op==='m2'||op==='m3'){desligar();modo=op==='m2'?'2D':'3D';}
      if(op==='reduzir'||op==='ampliar')zoom=limita(zoom+(op==='reduzir'?-.13:.13),.45,1.95);
      if(op==='centrar'){zoom=.86;dx=dy=0;}
      if(/^cl[123]$/.test(op))luz=+op[2];
      if(op==='troca')troca=!troca;
      if(op==='alternar')anterior=!anterior;
      if(op==='capaA'){abertaA=!abertaA;lupa=false;}
      if(op==='capaB'){abertaB=!abertaB;lupa=false;}
      if(op==='girar'){girada=!girada;lupa=false;}
      if(op==='lupa')lupa=!lupa;
      desenho();
    });
    dialog.appendChild(painel);dialog.classList.add('of-aberta');
    desenho();ac('voltar').focus({preventScroll:true});return true;
  }

  const css=`
:host{all:initial;--oro:#f3ca83;--ink:#0f1e29;--edge:#435967;--txt:#f5f1e8;--mut:#bfd0d9}
*{box-sizing:border-box}
dialog{padding:0;position:fixed;inset:0;margin:auto;width:min(620px,96vw);max-width:none;max-height:94vh;max-height:94dvh;overflow:hidden;background:linear-gradient(145deg,#172e3a,#0c1620 64%);color:var(--txt);border:1px solid #667e85;border-radius:20px;box-shadow:0 28px 94px #000a;font:16px/1.4 system-ui,sans-serif;color-scheme:dark;text-align:left}
dialog[open]{display:flex;flex-direction:column}
dialog::backdrop{background:#040b13d9;backdrop-filter:blur(5px)}
header,.row,.vistas,nav,.pills,.insp{display:flex;align-items:center;gap:8px}
header,.row{justify-content:space-between}
header{padding:13px 20px;background:linear-gradient(125deg,#1e3947,#172732);border-bottom:1px solid var(--edge)}
header b,header span{display:block}header b{font:600 22px Georgia,serif}header span,.label{color:var(--oro);text-transform:uppercase;font-weight:750;font-size:12px;letter-spacing:1.4px}
main{overflow:auto;overscroll-behavior:contain;padding:14px 20px max(22px,env(safe-area-inset-bottom));scrollbar-width:thin}
nav{margin:0 0 15px;border-bottom:1px solid var(--edge);padding-bottom:11px}
button,summary{font:600 15px/1.35 system-ui,sans-serif;cursor:pointer;color:inherit;min-height:44px;padding:10px 13px;touch-action:manipulation}
button{border:1px solid #536d7c;box-shadow:0 3px #081521;background:linear-gradient(#2c4657,#1d3444);border-radius:11px;text-align:center;overflow-wrap:anywhere}
button:focus-visible,summary:focus-visible{outline:3px solid var(--oro);outline-offset:2px}
button:not(:disabled):hover{border-color:var(--oro);filter:brightness(1.08)}
button:not(:disabled):active{transform:translateY(2px);box-shadow:none}
button:disabled{opacity:.46;cursor:default}nav button,.pills button{flex:1;padding:7px;font-size:14px}
nav button,.alt{background:transparent;box-shadow:none}
.ativo{background:#0c1924;border-color:var(--oro);color:var(--oro);box-shadow:inset 0 -3px var(--oro)}
.prim,.sec{width:100%;margin:6px 0}.prim{background:var(--oro);color:#12202b;border-color:#fffc;box-shadow:0 3px #08131d;font-weight:800}
h2{font:600 clamp(22px,4.3vw,29px)/1.12 Georgia,serif;margin:7px 0 13px;text-wrap:balance}
h3{font-size:16px;margin:15px 0 7px}.mi{color:var(--mut);font-size:14px}p{margin:8px 0 12px;overflow-wrap:anywhere}
.paper,.aviso,.nota{border-left:3px solid var(--oro);background:#fff1;padding:12px 14px;border-radius:0 10px 10px 0;margin-bottom:12px}
.aviso{background:#12272a;color:#c5f5e7;border-color:#81d5b8;font-size:14px}
.nota p{margin-bottom:0}.row{margin:10px 0}.stack{display:grid;gap:8px;flex:1}.stack button:not(.prim){text-align:left}.pills{flex-wrap:wrap;margin:12px 0}.pills button{flex:1 0 auto}
details{margin:9px 0;border-bottom:1px solid var(--edge)}summary{padding-left:0}
.vistas{justify-content:center;gap:0;isolation:isolate}.flecha{min-width:44px;font:28px/1 Georgia,serif;padding:7px;z-index:2}
.scene{--tam:150px;--z:75px;width:202px;height:220px;display:grid;place-items:center;perspective:660px;touch-action:pan-y;user-select:none;position:relative}
.obj{width:var(--tam);height:var(--tam);position:relative;transform-style:preserve-3d;transform:rotateY(var(--graus));}
.lado{position:absolute;inset:0;transform:rotateY(var(--ang)) translateZ(var(--z));backface-visibility:hidden;background:linear-gradient(140deg,#425969,#0e2131);border:1px solid #9fb5b9;border-radius:9px;box-shadow:inset 0 0 26px #0004;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:10px;text-align:center}
.l0{--ang:0deg}.l1{--ang:90deg}.l2{--ang:180deg}.l3{--ang:270deg}
.lado small{font:11px ui-monospace,monospace;letter-spacing:2px;color:#f4e7c7}
.lado b{font:600 14px Georgia,serif}.plano .lado{display:none;transform:none}.plano .lado.atual{display:flex}
.arte{width:97px;height:75px;position:relative;border:3px solid #0f1d26;box-shadow:0 5px 8px #0006,inset 0 0 8px #0008;background:#123144}
.arte i{display:block;position:absolute}
.costa{background:linear-gradient(140deg,#a6c1cb,#345a70 60%,#192d3c);border:5px ridge #b68a59}
.costa i:nth-child(1){width:4px;left:47%;inset-block:0;background:#c29268;z-index:1}
.costa i:nth-child(2){height:4px;top:39%;inset-inline:0;background:#c29268;z-index:1}
.costa i:nth-child(3){border-radius:100% 100% 8% 8%;bottom:0;left:23%;width:20px;height:32px;background:#1d3138;box-shadow:0 -13px 0 -3px #1d3138}
.costa i:nth-child(4){width:50%;height:100%;right:0;background:linear-gradient(108deg,transparent 27%,#fff4 30%,transparent 52%)}
.costa.a1 i:nth-child(3){left:50%}.costa.a2 i:nth-child(3){opacity:0}.costa.a3 i:nth-child(3){left:38%}
.banco{border-radius:11px;background:repeating-linear-gradient(30deg,#88785b,#88785b 1px,#726348 2px,#726348 4px);border-color:#ceb589}
.banco i:nth-child(1){inset:10px -3px auto;height:5px;background:repeating-linear-gradient(90deg,#564c43 0 2px,#e4cf9e 2px 4px)}
.banco i:nth-child(2){left:29px;top:23px;background:#e8e4cc;width:45px;height:30px;transform:rotate(-4deg);border:1px solid #dec7a1}
.banco i:nth-child(3){top:4px;left:14px;height:33px;width:9px;background:#cf6254;border:1px solid #ffb497;border-radius:3px;transform:rotate(15deg)}
.banco i:nth-child(4){background:repeating-linear-gradient(90deg,#121c26 0 2px,transparent 2px 3px);left:35px;top:31px;width:31px;height:14px}
.banco.a1 i:nth-child(3){transform:rotate(-35deg)}.banco.a2 i:nth-child(2){background:#b7c5bf}.banco.a3 i:nth-child(3){left:69px;background:#c67536}
.eco{border-color:#92bfdc;border-radius:4px 4px 13px 4px;background:repeating-linear-gradient(90deg,#164768 0 8px,#338194 8px 9px)}
.eco i:nth-child(1){left:32px;top:12px;width:25px;height:26px;background:#07151e;border:3px inset #4b585d;box-shadow:0 1px 4px #000}
.eco i:nth-child(2){left:8px;right:8px;bottom:0;height:14px;background:repeating-linear-gradient(90deg,#ecb964 0 5px,#113049 5px 9px)}
.eco i:nth-child(3){top:8px;left:8px;width:8px;height:8px;border-radius:50%;background:var(--oro);box-shadow:0 0 7px var(--oro)}
.eco.a2 i:nth-child(4),.eco.a3 i:nth-child(4){bottom:10px;left:14px;width:13px;height:7px;border:2px solid #e1ebff;border-bottom:none}
@media(max-width:560px){main{padding:10px 14px 20px}header{padding:9px 14px}header b{font-size:19px}.insp{flex-direction:column;gap:0}.scene{height:179px;--tam:139px;--z:69.5px}.insp .stack{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:4px}.insp .stack p{width:100%;margin:1px 0}.insp .alt{order:1}nav{margin-bottom:10px}.pills button{font-size:13px}.insp .label{order:0}.insp p{order:2}.insp .prim{order:3}.mi{margin:6px 0}.paper{padding:10px}}
@media(max-height:460px){header{padding:4px 14px}header span{display:none}main{padding-block:6px}}

.bancada{border:1px solid #607582;border-radius:14px;background:#152733;padding:14px 12px;margin-bottom:14px}
.bancada .mesa{display:flex;align-items:center;gap:18px;justify-content:center;perspective:420px;margin-top:10px}
.mesa .arte{flex:none;transform:rotateY(16deg) rotateX(8deg);box-shadow:4px 4px #06121a,6px 10px 12px #0005}
.mesa .vista1{transform:rotateY(-15deg) rotateX(4deg)}
.mesa .vista2{transform:rotateY(-26deg) rotateX(-3deg)}
.mesa .banco.a2 i:nth-child(3){left:57px;transform:rotate(-18deg)}
.bancada .pills{margin-bottom:0}
.convites{background:linear-gradient(150deg,#483b31,#8f714e);border:2px solid #b1926e;border-radius:7px}
.convites i{width:72px;height:29px;left:9px;top:22px;background:repeating-linear-gradient(90deg,#e6cca0 0 22px,#876641 22px 23px);border:2px solid #ffe5af;border-radius:3px;box-shadow:0 3px 4px #0006;transform:rotate(10deg)}
.convites i:nth-child(2){transform:translateY(-8px) rotate(-12deg)}
.convites i:nth-child(3){transform:translateY(9px) rotate(6deg)}
.convites i:nth-child(4){width:16px;height:16px;top:30px;left:38px;background:radial-gradient(#cc7553,#993729);border-radius:50%;border:2px solid #c35c3e}
.convites.a1 i:nth-child(3){transform:rotate(-28deg)}.convites.a2 i:nth-child(3){transform:rotate(0deg) translateY(16px)}.convites.a3 i:nth-child(2){transform:translateY(-18px)}
.bancada{padding:0 13px}.bancada[open]{padding-bottom:10px}.bancada[open] .label{display:none}
.pills button{white-space:normal;max-width:100%;overflow-wrap:anywhere}
.stack,.insp,.insp .stack,.vistas{min-width:0}.stack{grid-template-columns:minmax(0,1fr)}
.stack .prim{margin-block:3px}.pills.fontes{gap:6px}
.papel{border:none;margin:3px 0}.papel summary{color:var(--mut);font-size:14px}
dialog{max-width:calc(100vw - env(safe-area-inset-left) - env(safe-area-inset-right) - 12px);max-height:min(95dvh,calc(100dvh - env(safe-area-inset-top) - env(safe-area-inset-bottom) - 8px))}
@media(max-width:560px){
 .pills{margin-block:7px}.insp .pills{display:grid;grid-template-columns:1fr 1fr;width:100%;gap:6px}.insp{gap:0}
 .insp .stack{width:100%}.scene{width:min(196px,54vw);height:165px;--tam:129px;--z:64.5px}
 .lado{gap:6px}.label{letter-spacing:1px;font-size:11px}
 .row{margin:7px 0}p{margin:5px 0 8px}.paper,.aviso,.nota{margin-bottom:8px}
 h3{margin:8px 0 6px}h2{font-size:22px;margin:6px 0 9px}nav{padding-bottom:7px;margin-bottom:9px}
 main{padding:10px 12px 14px}header{padding:7px 14px}
 .bancada .mesa{gap:9px;font-size:14px}.bancada .mesa strong{overflow-wrap:anywhere}
}
@media(max-height:480px) and (min-width:561px){
 header{padding:4px 16px}header span{display:none}main{padding-top:6px}nav{margin-bottom:6px;padding-bottom:4px}.scene{height:161px;--tam:130px;--z:65px}
}
summary{list-style:none}summary::-webkit-details-marker{display:none}
summary:before{content:'›';display:inline-block;width:17px;color:var(--oro);font:bold 20px/1 Georgia}
details[open]>summary:before{transform:rotate(90deg);transform-origin:28% 53%}
@media(max-width:360px), (max-height:690px) and (max-width:560px){
 header{padding:4px 10px}header span{display:none}header b{font-size:18px}
 main{padding:6px 10px 10px;font-size:14px}h2{font-size:19px;margin:6px 0}
 button{font-size:14px;padding:6px 8px}
 .paper,.aviso,.nota{padding:6px 8px}
 .row,.pills{margin:4px 0}.insp .stack p{font-size:13px}
 .scene{height:127px;--tam:102px;--z:51px}.lado{gap:1px}.lado .arte{transform:scale(.9)}
 main[data-tela=inicio] .insp .pills{display:flex;gap:4px}
 main[data-tela=inicio] .insp .pills button{padding:4px 3px;font-size:12px}
}

textarea,select{font:inherit;color:var(--txt);background:#0b1720;border:1px solid var(--edge);border-radius:9px;padding:10px;min-height:44px}
textarea{display:block;width:100%;margin:5px 0 10px;resize:vertical}
select{min-width:72px}
.opinar label:not(.mi){display:flex;align-items:center;gap:8px;justify-content:space-between;margin:5px 0}
.curso{margin:12px 0;color:var(--mut);font-size:14px}
.curso strong,.pericia button,.preguntas b,.perguntas b{color:var(--oro)}
.faixa{display:flex;gap:4px;margin-top:7px}
.faixa i{flex:1;height:6px;border-radius:3px;background:#445663}
.faixa .sim{background:var(--oro)}
.faixa .talvez{background:#a4b5c1}
.retorno{margin:12px 0;padding:12px 16px;border:1px solid #70bea7;border-radius:10px;color:#d4ffed;background:#17413870}
.anotar,.voz,.oficio{margin:1px 0;border-color:#344e5d}
.anotar summary,.voz summary,.oficio summary{font-size:14px;color:var(--mut)}
.oficio summary{color:var(--oro)}.pills .mi{font-size:13px}
.perguntas b{margin-right:6px;font:600 14px system-ui}
.papel summary,.anotar summary,.voz summary,.oficio summary,button,summary{min-height:44px}
.preparar{display:flex;align-items:start;justify-content:space-between;gap:8px}
.preparar>details{min-width:0;flex:1;border-bottom:0}
.preparar>button{max-width:49%;margin:0}
.preparar:has(>p),.preparar:has(details[open]){display:block}
.preparar:has(>p)>button,.preparar:has(details[open])>button{max-width:100%}
.opinar label:has(select[data-nota=valor]){display:block}
select[data-nota=valor]{display:block;width:100%;max-width:100%;margin-top:8px}
.lado-ata,.lado-controle{min-width:0}
main[data-tela=fim] .lado-controle .mi{margin-block:6px}
main[data-tela=fim] .lado-controle button{margin:4px 0}
.voz{border-left:3px solid #71c9b7;padding-left:10px}
.voz summary{color:#a9e1d5}
.voz .paper{border-color:#71c9b7;margin:4px 0;padding:8px 10px}
.pills.fontes button,.oficio button{white-space:normal;min-width:0}
.voz,.oficio{overflow-wrap:anywhere;min-width:0}
main[data-tela=inicio]>.voz{margin:4px 0}
main[data-tela=inicio]>.voz>summary{min-height:40px;padding:9px 0}
main[data-tela=limite] .stack button{width:100%;font-size:14px}
@media(min-width:770px){
  dialog:has(main[data-tela=limite]){width:min(920px,96vw)}
  main[data-tela=limite]{display:grid;grid-template-columns:1fr 1fr;column-gap:20px;align-items:start}
  main[data-tela=limite] nav,main[data-tela=limite] h2{grid-column:1/-1}
}
.fala{color:#dcf7f1;padding:7px 12px;font:italic 16px/1.35 Georgia,serif;background:#162f36;border-left:3px solid #71c9b7}
.fala strong{font:600 14px/1.4 system-ui,sans-serif;color:#a9e1d5}.fala small{display:block;color:#b6ced1;font:13px/1.4 system-ui,sans-serif;margin-top:5px}
main[data-tela=limite] .pills{margin:3px 0}
main[data-tela=limite] .pills button{min-width:0;flex:1 1 120px}
main[data-tela=limite] .lado-controle h3{margin:9px 0 6px}
main[data-tela=limite] .stack{gap:6px}
main[data-tela=limite] .stack button{padding:8px 10px}
.leitura,.primeira{min-width:0}

/* Caderno. A faixa de navegação não acompanha a rolagem das provas. */
dialog{
 inset:env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px);
 max-height:min(97dvh,calc(100dvh - env(safe-area-inset-top) - env(safe-area-inset-bottom) - 6px));
 background:radial-gradient(ellipse at top right,#254457,transparent 56%),linear-gradient(156deg,#162d3a,#09141f 80%);
 border-color:#637f8b;box-shadow:0 30px 90px #01060b99;overflow-wrap:anywhere
}
header{flex:none;padding:10px 18px;gap:14px;background:#07141e52}
header b{font-size:20px}
header nav{flex:1;max-width:400px;margin:0 0 0 auto;padding:0;border:0;gap:5px}
header nav button{white-space:nowrap;border:1px solid transparent;color:#c9d9e1;flex:1 1 auto}
header nav button:disabled{opacity:1;color:#91a7b3}
header nav .ativo{box-shadow:inset 0 -3px var(--oro);background:#091923;color:var(--oro);border-color:#455f6d}
.sair{display:flex;align-items:center;justify-content:center;padding:6px 9px;gap:5px}
.sair span{letter-spacing:0;color:inherit;text-transform:none;font-size:14px}
main{min-height:0;scroll-padding-block:10px;padding:18px 22px 22px}
main>*{min-width:0}main>h2:first-child{margin-top:0}
main section{min-width:0}
main button{background:linear-gradient(#314f61,#203848);border-color:#5b7685;box-shadow:inset 0 1px #ffffff15,0 3px 0 #04111d}
main button.alt{background:#11232f;box-shadow:none}
main button.prim{background:linear-gradient(#ffffff29,transparent 65%,#0001),var(--oro);border-color:#ffffff85;box-shadow:inset 0 1px #ffffff4a,0 3px 0 #060f18}
main button.ativo{background:#0b1b26;border-color:var(--oro);box-shadow:inset 0 -3px var(--oro)}
main .stack button.ativo{text-align:left;border-left-width:4px;box-shadow:inset 0 1px #fff1}
main .confianca button.ativo{color:#a1f4db;border-color:#7adbc0;background:#103331;box-shadow:inset 0 -3px #7adbc0}
main .confianca{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}
main :is(.nota,.paper,.retorno,.aviso){padding:10px 13px;margin:0 0 10px}
.nota p{margin-top:4px}
.nota .label{font-size:12px;letter-spacing:1px}
.row strong{color:#a5ecd9}
summary{display:flex;align-items:center;line-height:1.26}
summary:before{flex:none}
summary:hover,details[open]>summary{color:var(--oro)}
summary:focus-visible,button:focus-visible,textarea:focus-visible,select:focus-visible{outline:3px solid #a6f6de;outline-offset:2px}
textarea,select{font-size:16px;min-width:0;max-width:100%}
dialog .opinar label select{min-width:66px}
.prim,.sec{margin-block:4px}
.consultas,.acoes,.assinar,.proximos{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px;margin:10px 0}
.consultas>:only-child,.acoes>:only-child,.proximos :is([data-a=rever],[data-a=retomar]){grid-column:1/-1}
.consultas>*{min-width:0}
.consultas details{margin:0;border-radius:10px;border:1px solid #445e6b;background:#0d1f2b9e;padding:0 9px}
.consultas details[open]{grid-column:1/-1;padding-bottom:9px}
.consultas summary{color:#ccdee6;padding:5px 0;font-size:14px}
.consultas details.oficio summary{color:#a5e6d7}
.consultas summary:before{width:15px}
.consultas .pericia button{height:auto;min-height:100%}
main :is(.acoes,.assinar,.proximos,.consultas) button{margin:0}
main .pericia button{padding:6px;font-size:14px}
main .lado-controle h3:first-child,main :is(.leitura,.primeira,.lado-ata,.lado-controle,.provas,.passos)>:first-child{margin-top:0}
main :is(.leitura,.primeira,.lado-ata,.lado-controle,.provas,.passos)>:last-child{margin-bottom:0}
main[data-tela=fim] .lado-ata>.label{margin-bottom:7px}
main .lado-controle .fontes button{flex:1 1 auto;min-width:0}
main .provas .mi{margin-bottom:0}
main[data-tela=campo] .row{margin-top:0}
main[data-tela=campo] .row .alt{font-size:14px}
main .consultas .opinar label:has(select[data-nota=valor]){display:block}
main[data-tela=arquivo]>details{border:1px solid var(--edge);background:#0b1c2777;border-radius:10px;padding:0 10px}
main[data-tela=arquivo]>details[open]{padding-bottom:8px}
main[data-tela=escolher] .perguntas{margin-bottom:12px}
@media(min-width:700px){
 dialog:has(main:is([data-tela=campo],[data-tela=leitura],[data-tela=ata],[data-tela=fim],[data-tela=limite],[data-tela=escolher],[data-tela=arquivo])){width:min(960px,96vw)}
 main:is([data-tela=campo],[data-tela=leitura],[data-tela=ata],[data-tela=fim],[data-tela=limite]){
  display:grid;grid-template-columns:repeat(2,minmax(0,1fr));align-content:start;align-items:start;column-gap:24px
 }
 main:is([data-tela=campo],[data-tela=leitura],[data-tela=ata],[data-tela=fim],[data-tela=limite])>:not(section){grid-column:1/-1}
 main:is([data-tela=campo],[data-tela=leitura],[data-tela=ata],[data-tela=fim],[data-tela=limite])>section+section{border-left:1px solid var(--edge);padding-left:22px}
 main .perguntas{grid-template-columns:1fr 1fr}
 main .provas .insp{display:grid;grid-template-columns:1fr 1fr;gap:9px}
 main .provas .scene{width:120px;--tam:110px;--z:55px;height:146px}
 main .provas .lado{gap:3px}
 main .provas .flecha{padding:0}
 main .provas .vias{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}
}
@media(min-width:920px){main .perguntas{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media(max-width:699px){
 header{padding:6px 10px;gap:8px}
 header>div,header .sair span{display:none}
 header nav{max-width:none}
 .sair{width:44px;flex:none}
 main{padding:13px 14px 15px}
 main section+section{margin-top:13px}
 main h2{margin:5px 0 12px;font-size:22px}
 main h3{margin:10px 0 7px}
 main .mi{font-size:14px;line-height:1.35}
 main :is(.stack,.pills,.consultas,.proximos,.assinar,.acoes){gap:7px}
 main .pills button{font-size:14px;padding:6px}
 main .pills{margin:8px 0}
 main .consultas details{padding-inline:7px}
 main :is(.assinar,.proximos,.acoes) button{font-size:14px;padding:6px}
 main .provas .insp .stack button{margin:0}
}
@media(max-height:550px) and (min-width:700px),(max-width:360px),(max-height:740px) and (max-width:699px){
 dialog{border-radius:15px;line-height:1.28}
 header{padding:4px 10px;gap:6px}
 header>div>span{display:none}
 header nav button{padding:5px 4px}
 main{font-size:14px;padding:7px 10px 10px}
 main h2{font-size:19px;line-height:1.13;margin:3px 0 7px}
 main h3{font-size:15px;margin:5px 0}
 main .mi{line-height:1.26;margin:5px 0}
 main .label{font-size:11px;letter-spacing:.9px}
 main :is(button:not(.flecha),summary,.pills button){font-size:14px;line-height:1.22;padding:4px 6px}
 main .consultas summary{padding:3px 0}
 main .consultas details{padding-inline:6px}
 main :is(.stack,.pills,.proximos,.assinar,.acoes,.consultas){gap:6px}
 main :is(details,.pills,.row,.proximos,.assinar,.acoes,.consultas){margin-block:6px}
 main .consultas details{margin:0}
 main :is(.nota,.paper,.retorno,.aviso){padding:6px 9px;margin:0 0 6px}
 main .nota p{margin-top:3px}
 main .provas .row{margin-block:0 5px}
 main .provas>details summary{padding:3px 0}
 main .lado-controle .fontes button{padding:4px 5px}
 main .confianca button{padding-inline:2px}
 main section+section{margin-top:8px}
}
@media(min-width:700px) and (max-height:550px){
 header{padding-inline:14px}
 main{padding-inline:14px}
 main:is([data-tela=campo],[data-tela=leitura],[data-tela=ata],[data-tela=fim],[data-tela=limite]){column-gap:14px}
 main:is([data-tela=campo],[data-tela=leitura],[data-tela=ata],[data-tela=fim],[data-tela=limite])>section+section{margin-top:0;padding-left:14px}
 main:is([data-tela=leitura],[data-tela=campo],[data-tela=fim],[data-tela=ata])>:is(.label,h2,.aviso){grid-column:1}
 main:is([data-tela=leitura],[data-tela=campo],[data-tela=fim],[data-tela=ata])>section+section{grid-area:1/2/8/3}
 main .provas .vias{grid-template-columns:repeat(4,minmax(0,1fr))}
}
main[data-tela=fim] .lado-controle .proximos button{margin:0}
.proximos:has([data-a=retomar]) :is([data-a=retomar],[data-a=rever]){grid-column:auto}
main .row details{margin:0;border:none}
main .row summary{padding:0 4px;justify-content:flex-end}
main .row:has(details[open]){display:block}
main .row:has(details[open]) summary{justify-content:start}
main .row:has(summary) strong{flex:none}
main .passos .vias{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));margin-top:0}
main .sustentam{display:flex;align-items:center;gap:10px}
main .sustentam .mi{font-weight:400;flex:1;margin:0}
main .lado-controle .fontes{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}
main .lado-controle .fontes:has(:only-child){grid-template-columns:1fr}
main .lado-controle .fontes:has(button:nth-child(2):last-child:is([data-a=v4],[data-a=v5],[data-a=v6],[data-a=v7])){grid-template-columns:minmax(0,2fr) minmax(0,3fr)}
main .arquivo-acoes{display:grid;gap:8px;margin-top:12px}
main .arquivo-acoes button{margin:0}
@media(min-width:700px){
 main .arquivo-acoes{grid-template-columns:repeat(3,minmax(0,1fr))}
 main .provas .insp{grid-template-columns:220px minmax(0,1fr)}
 main .provas .scene{width:126px;--tam:108px;--z:54px;height:144px}
 main .provas .lado{gap:1px}
 main .provas .lado .arte{transform:scale(.85)}
 main .provas .insp .stack{gap:5px}
 main .provas .insp .stack p{margin:0}
 main .provas .insp .stack button{margin:0;padding:5px}
}
@media(min-width:700px) and (max-width:915px){
 main .provas .insp{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}
 main .provas .vistas{display:grid;grid-template-columns:repeat(2,minmax(44px,1fr));gap:4px}
 main .provas .scene{grid-area:1/1/2/3;justify-self:center;height:120px}
 main .provas .flecha{width:100%}
}
@media(min-width:700px) and (max-height:550px){
 main[data-tela=limite]>h2{grid-column:1}
 main[data-tela=limite]>section+section{grid-area:1/2/5/3}
 main[data-tela=limite] .lado-controle h3{margin:0 0 5px}
 main[data-tela=limite] .stack button{padding:4px 7px}
}
@media(max-width:699px) and (max-height:740px){
 main[data-tela=campo] .row{margin-bottom:3px;gap:4px}
 main .row summary{padding-inline:0}
 main .row:has(summary) strong{flex:1}
 main .row details{flex:none}
 main .provas .insp{display:grid;grid-template-columns:116px minmax(0,1fr);gap:10px}
 main .provas .vistas{display:grid;grid-template-columns:repeat(2,1fr);gap:4px}
 main .provas .scene{grid-area:1/1/2/3;width:116px;height:112px;--tam:100px;--z:50px}
 main .provas .lado{gap:0}
 main .provas .lado .arte{transform:scale(.82)}
 main .provas .stack{display:grid;gap:4px}
 main .provas .stack p{margin:0;font-size:14px}
 main .provas .stack button{margin:0;padding:2px}
 main .provas .stack .alt{order:3}
 main .provas .stack .prim{order:4}
 main .provas .stack .label{order:1}
 main .provas .stack p{order:2}
 main[data-tela=limite] .lado-controle h3{margin:0 0 5px}
 main[data-tela=limite] .stack button{padding:4px 7px}
 main[data-tela=ata] .lado-ata .stack button,main[data-tela=leitura] .primeira .stack button{padding:3px 6px}
 main .sustentam{gap:6px}
 main .sustentam .mi{max-width:65%}
}
/* Aparelhos curtos: manter a evidência ao lado da identificação da fonte. */
@media(max-width:399px) and (max-height:640px){
 main:not([data-tela=inicio]){padding:5px 7px 8px}
 main:not([data-tela=inicio]) h2{text-wrap:pretty;margin-bottom:5px}
 main:is([data-tela=campo],[data-tela=leitura]) .nota>:is(.label,p){display:inline}
 main:is([data-tela=campo],[data-tela=leitura]) .nota>.label:after{content:' · '}
 main .passos>.stack:has(button:nth-child(2)){grid-template-columns:repeat(2,minmax(0,1fr))}
 main .passos>.stack button{padding-inline:4px;text-align:center}
 main .provas .row{margin-bottom:0}
 main section+section{margin-top:5px}
 main .lado-controle .pills{margin-block:5px}
 main .consultas{margin-block:5px}
 main .lado-ata .consultas .anotar summary{line-height:1.2}
 main[data-tela=limite] .stack button{padding-block:3px}
 main[data-tela=campo] .passos .vias{gap:5px}
 main[data-tela=campo] .passos .pills{margin:0 0 5px}
 main[data-tela=leitura] .primeira h3{margin-top:0}
 main[data-tela=fim] :is(.paper,.retorno){padding:5px 7px}
}

/* Abertura do caso: fato, contato e peça consultável. */
.abertura{display:grid;gap:12px;align-items:start}
.abertura :is(.contexto,.consulta,.preparar,.contatos){min-width:0}
.abertura .rotulo{display:flex;justify-content:space-between;align-items:center;gap:9px}
.abertura .saldo{flex:none;color:#b3f1da;border:1px solid #448071;border-radius:18px;padding:2px 9px;background:#133634;font:700 14px/1.3 system-ui}
.abertura .contexto>.paper{margin:0 0 6px}
.abertura .contatos,.abertura .preparar{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));align-items:start;gap:6px}
.abertura .contatos details,.abertura .preparar details{margin:0;min-width:0;border:1px solid var(--edge);border-radius:10px;padding:0 10px;background:#0a192555}
.abertura .contatos .voz{border-color:#407d76;background:#13363388}
.abertura :is(.contatos,.preparar) summary{display:flex;align-items:center;flex-wrap:wrap;padding:3px 0;line-height:1.22;font-size:14px}
.abertura :is(.contatos,.preparar) details[open]{grid-column:1/-1;padding-bottom:8px}
.abertura :is(.contatos,.preparar):has(details[open])>details{grid-column:1/-1}
.abertura .preparar>button{max-width:none;margin:0;align-self:stretch;padding:6px}
.abertura .preparar:has(details[open])>button{grid-column:1/-1}
.abertura .insp .stack .alt{text-align:center}
.abertura .insp .stack p{margin:0}
.abertura .insp .stack button{margin:0;padding:6px 8px}
.abertura .vias{margin:10px 0 0;gap:6px}
main[data-tela=inicio] .abertura .vias button{font-size:14px;padding:5px}
.abertura .consulta .scene{background:radial-gradient(ellipse at 50% 60%,#86e3df21,transparent 73%)}
.abertura .consulta .lado{box-shadow:inset 0 1px 2px #ffffff48,inset 0 0 16px #0002,0 9px 16px #07132099}
.abertura .contatos .voz:not([open]) .nome-contato,.abertura .contatos .papel:not([open]) .nome-papel{display:none}
.abertura .contatos .papel[open] .nome-papel:after{content:" · ";white-space:pre}
.abertura .consulta{margin:0}
.abertura .consulta .vias{margin-bottom:0}
@media(min-width:700px){
 dialog:has(main[data-tela=inicio]){width:min(960px,96vw)}
 main[data-tela=inicio] .abertura{grid-template-columns:minmax(0,1fr) minmax(0,1.32fr);gap:10px 22px}
 .abertura .consulta{grid-area:1/2/3/3;align-self:center}
 .abertura .preparar{grid-area:2/1}
 .abertura:has(.contexto details[open]){grid-template-rows:auto 1fr}
 .abertura:has(.contexto details[open]) .contexto{grid-area:1/1/3/2}
 .abertura:has(.contexto details[open]) .consulta{grid-area:1/2}
 .abertura:has(.contexto details[open]) .preparar{grid-area:2/2}
 .abertura .consulta .insp{gap:12px}
 main[data-tela=inicio] .abertura .consulta .scene{width:175px;height:205px;--tam:145px;--z:72.5px}
 .abertura .consulta .vias{display:grid;grid-template-columns:auto auto auto auto}
}
@media(max-width:699px){
 .abertura .consulta .insp{flex-direction:column;gap:4px}
 .abertura .consulta .scene{height:162px}
 .abertura .consulta .insp .stack{display:grid;width:100%;grid-template-columns:1fr auto;gap:6px;align-items:center}
 .abertura .consulta .stack .label{grid-area:1/1;order:0}
 .abertura .consulta .stack .alt{grid-area:1/2;order:0}
 .abertura .consulta .stack p,.abertura .consulta .stack .prim{grid-column:1/-1;order:0}
}
@media(min-width:700px) and (max-height:580px), (min-width:700px) and (max-width:899px), (max-width:699px) and (max-height:768px){
 main[data-tela=inicio]{padding:6px 10px 8px;font-size:14px;line-height:1.26}
 main[data-tela=inicio] .abertura{gap:6px 14px}
 main[data-tela=inicio] .abertura .contexto h2{font-size:19px;margin:4px 0}
 main[data-tela=inicio] .abertura .contexto>.paper{font-size:14px;padding:5px 8px}
 .abertura .rotulo .label{font-size:11px;letter-spacing:.9px}
 .abertura .saldo{padding:1px 7px}
 .abertura :is(.contatos,.preparar) :is(details,button){padding-inline:6px;font-size:14px}
 .abertura .consulta .insp{display:grid;grid-template-columns:116px minmax(0,1fr);gap:10px;align-items:center}
 .abertura .consulta .vistas{display:grid;grid-template-columns:repeat(2,1fr);gap:4px 6px}
 main[data-tela=inicio] .abertura .consulta .scene{grid-area:1/1/2/3;width:116px;height:112px;--tam:100px;--z:50px}
 main[data-tela=inicio] .abertura .consulta .lado{gap:0}
 main[data-tela=inicio] .abertura .consulta .lado .arte{transform:scale(.82)}
 .abertura .consulta .insp .stack{grid-template-columns:minmax(0,1fr);gap:4px}
 .abertura .consulta .stack .label{grid-area:auto;display:block}
 .abertura .consulta .stack .alt{grid-area:auto;order:3}
 .abertura .consulta .stack p,.abertura .consulta .stack button{font-size:14px;line-height:1.24;padding:0}
 .abertura .consulta .stack .prim{order:4}
 .abertura .consulta .vias{gap:5px;margin-top:6px}
}
@media(min-width:700px) and (max-height:580px), (min-width:700px) and (max-width:899px){
 .abertura .consulta .insp{grid-template-columns:212px minmax(0,1fr)}
 .abertura .consulta .vistas{display:flex;gap:4px}
 .abertura .consulta .vias{grid-template-columns:repeat(2,1fr)}
}
@media(min-width:790px) and (max-height:580px), (min-width:790px) and (max-width:899px){
 .abertura .consulta .vias{grid-template-columns:auto auto auto auto}
}
.abertura .contatos .voz .nome-contato{margin-left:4px}
main[data-tela=inicio] .abertura .consulta .flecha{min-width:44px;flex-shrink:0}
@media(max-height:625px) and (max-width:560px){
 main[data-tela=inicio] .abertura:not(:has(details[open])){grid-template-columns:1.1fr .89fr .93fr 1.14fr;gap:4px}
 .abertura:not(:has(details[open])) :is(.contexto,.contatos,.preparar){display:contents}
 .abertura:not(:has(details[open])) :is(.rotulo,h2,.contexto>.paper,.contexto>details,.consulta){grid-column:1/-1}
 main[data-tela=inicio] .abertura:not(:has(details[open])) .contexto :is(h2,.paper){margin:0}
 .abertura:not(:has(details[open])) .consulta{order:1}
 .abertura:not(:has(details[open])) :is(.contatos,.preparar) :is(button,details){padding:0 2px;line-height:1.1}
 .abertura:not(:has(details[open])) :is(.contatos,.preparar) summary{justify-content:center;text-align:center;gap:2px;line-height:1.1;flex-wrap:nowrap}
 .abertura:not(:has(details[open])) :is(.contatos,.preparar) summary:before{width:8px}
 .abertura:not(:has(details[open])) .contatos .papel:not([open]) .nome-papel{display:block;margin:0}
 .abertura:not(:has(details[open])) .funcao{display:none}
}
@media(max-width:699px) and (max-height:880px) and (min-height:769px){
 main[data-tela=inicio]{padding:10px 12px 12px}
 .abertura{gap:9px}
 .abertura .contexto h2{margin:5px 0 8px}
 .abertura .contexto>.paper{padding:8px 11px}
 .abertura .consulta .scene{height:156px}
}
@media(max-width:699px){
 main[data-tela=inicio] .abertura .consulta .vias{display:flex;gap:5px}
 main[data-tela=inicio] .abertura .consulta .vias button{flex:1 0 auto;padding-inline:4px}
}
@media(max-width:379px){
 main[data-tela=inicio]{padding-inline:7px}
 main[data-tela=inicio] .abertura .consulta .vias{gap:4px;margin-inline:-2px}
 main[data-tela=inicio] .abertura .consulta .vias button{font-weight:500;padding-inline:2px;letter-spacing:-.2px}
}
`;
  w.MosaicoCaso=Object.freeze({iniciar,abrir,abrirBalanco,fecharPartida,resumo,fechar:sair});
})(window);
