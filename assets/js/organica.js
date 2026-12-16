guia.organica = {
  nome: 'Matéria orgânica',
  aula: '06',
  icone: 'folha',
  autor: 'Ivo Ribeiro da Silva e Eduardo de Sá Mendonça',
  descricao:
    'Da palha ao húmus, entenda como a matéria orgânica transforma o solo e regula a disponibilidade de nutrientes.',
  alt: 'Muda verde entre folhas secas, húmus, fungos e uma minhoca.',
  foco: 'Na Final, as questões 5 e 6 pedem que você diferencie frações e rotas de humificação. Na Lista 3, observe os percentuais de CTC e as palavras “exclusivamente” e “ampla”.',
  secoes: [
    {
      id: 'conceito',
      nav: 'Conceito e funções',
      titulo: 'O que é a matéria orgânica?',
      paginas: '1–10, 54–63',
      chave:
        'A matéria orgânica do solo (MOS) reúne organismos, resíduos e produtos da decomposição. Ela fornece energia, ajuda a estruturar o solo e retém nutrientes.',
      texto: `
        <p>A <mark>matéria orgânica do solo (MOS)</mark> é a parte do solo que vem dos seres vivos. Inclui raízes, microrganismos, restos de plantas e animais e os compostos que se formam à medida que esses restos se decompõem.</p>
        <p>Pense numa folha que cai no chão. Com o tempo, você deixa de reconhecer a folha. Para onde foi o carbono dela?</p>
        ${fluxo(['folhas', 'Resíduos', 'Folhas e raízes trazem carbono.'], ['microbios', 'Decomposição', 'Fauna e micróbios transformam os restos.'], ['solo', 'Novos destinos', 'Parte vira CO₂ e parte fica no solo.'])}
        <p>Os microrganismos usam carbono (C) para obter energia e construir células. Na respiração, devolvem CO₂ ao ar. Restos de células e moléculas vegetais podem ficar protegidos por minerais ou dentro de agregados, que são pequenos conjuntos de partículas de solo.</p>
        <h3>Por que isso muda a fertilidade?</h3>
        <ul><li><b>Química.</b> A MOS armazena nitrogênio (N), fósforo (P) e enxofre (S). Suas cargas também retêm cálcio, magnésio e potássio.</li><li><b>Física.</b> Raízes, filamentos de fungos e substâncias pegajosas unem partículas. Os poros entre elas favorecem a infiltração e a aeração. Poros menores ajudam a reter água.</li><li><b>Biologia.</b> Resíduos alimentam a cadeia de decompositores. Os nutrientes passam por células vivas antes de voltar à solução do solo, a água com sais dissolvidos que envolve as raízes.</li></ul>`,
      exemplo: [
        'A palhada sumiu. O solo perdeu tudo?',
        'Se 100 unidades de C entraram e 65 saíram como CO₂, restam 35 no sistema, supondo que não houve outras saídas. Essas 35 podem estar em microrganismos, fragmentos ou associadas a minerais. Só uma parte persistirá por muito tempo.',
      ],
      erros: [
        [
          'Toda a matéria orgânica é húmus.',
          'O húmus é a parte mais transformada na classificação clássica. A definição ampla também inclui seres vivos e resíduos recentes.',
        ],
        [
          'A parte aérea viva da cultura integra a MOS viva.',
          'A planta fornece resíduos, mas a classificação da aula inclui raízes, fauna e microrganismos que estão no solo.',
        ],
      ],
    },
    {
      id: 'fracoes',
      nav: 'Frações da MOS',
      titulo: 'O que vive, o que sobra e o que persiste',
      paginas: '5–17',
      chave:
        'A fração viva raramente ultrapassa 4% do carbono orgânico total. A leve concentra cerca de 3 a 20%. Na separação química da aula, as húmicas reúnem 85 a 90% do COT de solos minerais. Não some classificações diferentes.',
      texto: `
        <p>O laboratório mede o <b>carbono orgânico total (COT)</b>. Ele indica quanto carbono existe nos compostos orgânicos. A massa de MOS é maior porque esses compostos também contêm oxigênio, hidrogênio, N e outros elementos.</p>
        ${tabela(
          ['Fração', 'Como reconhecer', 'Papel no solo'],
          [
            [
              'Viva',
              'Raízes, fauna e microrganismos',
              'Raramente passa de 4% do COT. Absorve e devolve nutrientes rapidamente.',
            ],
            [
              'Leve ou particulada',
              'Pedaços de resíduos, livres ou dentro de agregados',
              'Cerca de 3 a 20% do COT. Responde cedo a mudanças no manejo.',
            ],
            [
              'Associada a minerais',
              'Compostos aderidos ao silte e à argila',
              'O contato com superfícies minerais pode dificultar a decomposição.',
            ],
          ],
        )}
        <p>Na fração <b>viva</b>, a aula estima 60 a 80% de microrganismos, 15 a 30% de fauna e 5 a 10% de raízes. A fauna fragmenta e mistura os resíduos, ampliando a área de atuação dos micróbios.</p>
        <h3>Outro modo de separar a fração não viva</h3>
        <p>No modelo do capítulo, o húmus inclui duas classes. As <b>substâncias não húmicas</b> são compostos identificáveis, como açúcares, proteínas e lipídios. Muitos ciclam rapidamente, embora a lignina resista mais. As <b>substâncias húmicas (SH)</b> formam uma mistura complexa com forte associação mineral. Nos solos minerais, o capítulo atribui cerca de <b>85 a 90% do COT</b> às húmicas e 10 a 15% às não húmicas.</p>
        <p>“Leve” descreve uma separação física por densidade. “Húmica” descreve o comportamento durante a extração química. Uma classificação não substitui a outra. Carbono dissolvido pode se mover com a água e carbono de carvão vem da queima incompleta.</p>`,
      exemplo: [
        'Qual é a base da porcentagem?',
        'Em 100 g de COT, suponha que 3 g estejam na biomassa viva. Se 70% dessa fração forem microbianos, há 3 × 0,70 = 2,1 g de C microbiano. Usar 70 g confundiria a parte viva com o total.',
      ],
      erros: [
        [
          'A maior parte do carbono do solo está na matéria orgânica leve.',
          'A fração leve é sensível ao manejo, mas costuma reunir só 3 a 20% do COT. Na classificação química da aula, o maior reservatório é o das substâncias húmicas.',
        ],
        [
          'Todo composto não húmico se decompõe devagar.',
          'Açúcares e muitas proteínas são consumidos rapidamente. A resistência varia com a composição e com a proteção física.',
        ],
      ],
    },
    {
      id: 'cn',
      nav: 'Decomposição e C/N',
      titulo: 'Por que a palha pode deixar a planta sem N?',
      paginas: '8–12, 62–76 · Aula 07, pp. 7–10',
      chave:
        'C/N acima de 30 tende a imobilizar N. Abaixo de 20 tende a mineralizar. Entre 20 e 30, os fluxos podem se equilibrar.',
      texto: `
        <p>Microrganismos precisam de carbono para obter energia e de nitrogênio para fabricar proteínas. A <b>relação C/N</b> divide a massa de carbono pela massa de nitrogênio do resíduo. Quanto maior o resultado, menos N acompanha cada porção de C.</p>
        ${tabela(
          ['C/N aproximada', 'O que predomina', 'Efeito inicial'],
          [
            [
              'Acima de 30',
              'Imobilização líquida',
              'A palha de gramínea madura fornece pouco N. Os micróbios usam N mineral do solo.',
            ],
            ['20 a 30', 'Equilíbrio', 'O N liberado pode compensar o consumido.'],
            [
              'Abaixo de 20',
              'Mineralização líquida',
              'Resíduos ricos em N, como muitas leguminosas jovens, tendem a liberar o excedente.',
            ],
          ],
        )}
        <p>Na <mark>mineralização</mark>, N orgânico vira amônio (NH₄⁺). Na <mark>imobilização</mark>, N mineral vai para as células microbianas. Os dois processos ocorrem ao mesmo tempo. O termo “líquida” indica qual deles ganha no balanço.</p>
        <p>Durante a decomposição o C sai como CO₂. A relação C/N se estreita e o N antes imobilizado pode voltar. Umidade, temperatura, oxigênio e qualidade do carbono alteram a velocidade. Uma palha muito lignificada oferece pouca energia acessível, mesmo com C/N alta.</p>
        <p>A MOS também armazena P em compostos como fitatos e ácidos nucleicos e S em aminoácidos e ésteres de sulfato. Enzimas como fosfatases e sulfatases liberam formas inorgânicas que podem ser absorvidas ou imobilizadas de novo.</p>`,
      exemplo: [
        'Milho amarelo depois da pastagem',
        'Com 420 kg de C e 7 kg de N, a palhada tem C/N = 60. Ao decompor o material, os micróbios consomem parte do N mineral, inclusive o adicionado pelo NPK. Pode faltar N para o milho no início, mesmo com adubação. Esse diagnóstico pressupõe bastante resíduo de gramínea disponível para decomposição.',
      ],
      erros: [
        [
          'Uma relação C/N alta indica muito N para cada unidade de carbono.',
          'É o inverso. Com 60 partes de C para 1 de N, a biomassa precisa buscar N adicional se o carbono for acessível.',
        ],
        [
          'O N imobilizado foi perdido para a atmosfera.',
          'Ele continua no sistema, agora na biomassa. Perdas gasosas ocorrem por outros processos, como a volatilização.',
        ],
      ],
    },
    {
      id: 'humificacao',
      nav: 'Rotas de humificação',
      titulo: 'Como o carbono se estabiliza',
      paginas: '18–21 · Figura 6',
      chave:
        'Na rota 1, lignina parcialmente degradada origina humina herdada, depois ácidos húmicos e fúlvicos. As rotas de síntese combinam moléculas menores.',
      texto: `
        <p><b>Humificação</b> é o nome clássico dado à transformação e estabilização de C antes mais lábil, ou seja, relativamente fácil de decompor. Durante esse processo, compostos com N e P podem ser incorporados. Assim, uma nutrição equilibrada pode favorecer o armazenamento de carbono.</p>
        <h3>A rota que aparece na Final</h3>
        <p>Na <b>rota 1</b>, ou teoria da lignina modificada, a degradação é incompleta. A fração inicial é herdada do material vegetal. Oxidação e fragmentação dão origem a frações menores.</p>
        ${linha('Lignina', 'Humina herdada', 'Ácido húmico', 'Ácido fúlvico')}
        <p>Nas rotas de síntese, produtos menores podem se condensar em estruturas maiores. Polifenóis podem virar quinonas e reagir com compostos nitrogenados. Fungos participam da degradação da lignina e da produção de compostos fenólicos.</p>
        <h3>Se a questão usar o esquema da aula</h3>
        <p>O texto da página 18 e a Figura 6 da página 19 do PDF numeram os caminhos de síntese de formas diferentes. Identifique o precursor antes de escolher o número.</p>
        ${tabela(
          ['Caminho proposto', 'Texto', 'Figura 6'],
          [
            ['Degradação incompleta da lignina', '1', '1'],
            ['Lignina degradada → fenóis → quinonas', '2', '4'],
            ['Fontes sem lignina, como celulose → polifenóis microbianos → quinonas', '3', '2'],
            ['Açúcares redutores + aminoácidos → condensação não enzimática (Maillard)', '4', '3'],
          ],
        )}
        <p>Essas hipóteses podem coexistir. O ambiente frio ou mal drenado restringe a decomposição e pode favorecer a via de degradação incompleta. A aula também discute a interpretação das SH como misturas de compostos, em vez de uma única molécula com estrutura fixa.</p>`,
      exemplo: [
        'A palavra que muda a rota',
        '“A lignina foi parcialmente degradada e originou humina” aponta para a rota 1. Se o enunciado disser que a lignina liberou fenóis e que houve condensação de quinonas, trata-se de síntese, mesmo começando pela mesma lignina.',
      ],
      erros: [
        [
          'Pela teoria original da rota 1, a humina se forma de resíduos lignificados e não lignificados.',
          'A teoria original descrita no texto parte da lignina modificada. A síntese de polifenóis a partir de celulose pertence a outra hipótese.',
        ],
        [
          'Humificação estabiliza o carbono que já estava nas formas mais estáveis.',
          'O sentido cobrado é a estabilização de carbono anteriormente mais lábil.',
        ],
      ],
    },
    {
      id: 'acidos',
      nav: 'Húmico, fúlvico e humina',
      titulo: 'Como distinguir as substâncias húmicas',
      paginas: '13–16, 21–29 · Quadro 7',
      chave:
        'O ácido fúlvico fica em solução após acidificar. O húmico precipita e a humina nem saiu com a base. No Quadro 7, o húmico tem E₄/E₆ menor.',
      texto: `
        <p>Imagine dois passos no laboratório. Primeiro, adiciona-se uma base ao solo. A <b>humina (HU)</b> fica no resíduo. Depois, acidifica-se o líquido até pH próximo de 1. O <b>ácido húmico (AH)</b> precipita e o <b>ácido fúlvico (AF)</b> continua dissolvido.</p>
        ${tabela(
          ['Propriedade típica', 'Ácido húmico', 'Ácido fúlvico'],
          [
            ['Solubilidade na extração', 'Solúvel na base, precipita no ácido', 'Solúvel em ambos'],
            ['Cor e tamanho aparente', 'Mais escuro e maior', 'Mais claro e menor'],
            ['Composição', 'Mais C e maior caráter aromático', 'Mais O e mais grupos carboxílicos por massa'],
            [
              'Afinidade com água',
              'Regiões aromáticas mais hidrofóbicas',
              'Mais grupos polares e maior afinidade',
            ],
            ['H/C, O/C e E₄/E₆ no quadro', 'Menores', 'Maiores'],
          ],
        )}
        <h3>Leia os índices como pistas</h3>
        <p><b>H/C</b> maior sugere mais cadeias alifáticas e menor proporção de anéis aromáticos. <b>O/C</b> maior sugere mais grupos oxigenados. <b>E₄/E₆</b> compara a absorção de luz a 465 e 665 nm. Na interpretação usada na disciplina, valor menor sugere maior caráter aromático. É um indicador indireto.</p>
        <p>No Quadro 7, com a profundidade, o teor de C nas frações tende a cair e O/C aumenta. A variação do N exige ler os dados da amostra. A ordem teórica de concentração de N entre frações não se confirmou nesse estudo.</p>`,
      exemplo: [
        'Argissolo Amarelo, camada de 0 a 5 cm',
        'No Quadro 7, AH e AF têm, respectivamente, H/C de 0,92 e 1,51, O/C de 1,14 e 2,09 e E₄/E₆ de 4,4 e 7,8. Os três índices apontam para AH mais aromático e AF mais oxigenado. Compare sempre a mesma profundidade.',
      ],
      erros: [
        [
          'Quanto maior E₄/E₆, mais aromático é o ácido húmico.',
          'O capítulo interpreta E₄/E₆ menor como indício de maior aromaticidade. A afirmação de que AH tem o menor valor frente ao AF é defensável na Final, questão 6.',
        ],
        [
          'Uma região hidrofóbica aumenta o contato com a água.',
          'O núcleo aromático hidrofóbico tende a reduzir o contato com substâncias polares. Grupos oxigenados expostos podem interagir com a água.',
        ],
      ],
    },
    {
      id: 'protecao',
      nav: 'Estabilização do carbono',
      titulo: 'Por que a argila ajuda a conservar carbono?',
      paginas: '30–43, 54–61',
      chave:
        'Há três mecanismos clássicos de estabilização. O composto pode resistir ao ataque, aderir a minerais ou ficar isolado dentro de agregados.',
      texto: `
        <p>Para decompor um composto, o microrganismo precisa alcançá-lo e dispor de enzimas capazes de transformá-lo. Três barreiras podem retardar esse encontro.</p>
        ${tabela(
          ['Mecanismo', 'O que dificulta o ataque', 'Exemplo'],
          [
            [
              'Recalcitrância bioquímica',
              'A estrutura exige enzimas especializadas.',
              'Lignina e parte do carbono de carvão.',
            ],
            [
              'Proteção química ou coloidal',
              'A molécula se liga às superfícies minerais.',
              'Carboxilas ligadas a óxidos de Fe e Al ou pontes por Ca²⁺ entre superfícies negativas.',
            ],
            [
              'Proteção física',
              'A geometria limita o acesso de organismos, enzimas ou oxigênio.',
              'Material dentro de microagregados ou poros estreitos.',
            ],
          ],
        )}
        <p>Na associação organomineral também ocorrem pontes de hidrogênio, forças de atração fracas e troca de ligantes. Nesta última, grupos orgânicos substituem grupos da superfície do mineral, estabelecendo ligações fortes.</p>
        <p>Em condições semelhantes, mais argila reativa significa mais superfície para associações. A areia oferece pouca área por unidade de massa. A mineralogia, o nível de ocupação das superfícies e o clima alteram a comparação.</p>`,
      exemplo: [
        'O mesmo resíduo em dois talhões',
        'Com clima e aporte iguais, um solo argiloso rico em óxidos tende a preservar mais carbono que um arenoso. Se o preparo romper os agregados do argiloso, parte do material protegido fica acessível. O aumento da respiração pode acelerar a perda de C.',
      ],
      erros: [
        [
          'Os agregados desestabilizam a matéria orgânica.',
          'A MOS ajuda a formar agregados e os agregados protegem a MOS. O rompimento deles é que pode expor carbono.',
        ],
        [
          'Uma molécula resistente nunca será degradada.',
          'Recalcitrância é relativa às condições e aos organismos presentes. Fungos especializados, por exemplo, degradam lignina.',
        ],
      ],
    },
    {
      id: 'ctc',
      nav: 'CTC, pH e alumínio',
      titulo: 'Como o húmus segura nutrientes',
      paginas: '23–25, 44–54',
      chave:
        'A MOS responde por 20 a 90% da CTC superficial de solos minerais e por quase toda a dos orgânicos. Também tampona o pH e pode complexar Al.',
      texto: `
        <p>A <mark>capacidade de troca de cátions (CTC)</mark> indica quanto de carga positiva o solo consegue reter de forma trocável. Pense em pontos negativos que atraem íons positivos, como K⁺, Ca²⁺, Mg²⁺ e NH₄⁺. Eles podem voltar à solução e alimentar as raízes.</p>
        <p>As carboxilas da MOS perdem H⁺ quando o pH aumenta. A reação <b>R–COOH ⇌ R–COO⁻ + H⁺</b> mostra de onde vem a carga negativa. Grupos fenólicos também podem se dissociar. Essa é uma carga variável, dependente do pH.</p>
        <ul><li><b>Quanto contribui?</b> O capítulo cita 20 a 90% da CTC nas camadas superficiais de solos minerais e praticamente toda a CTC em solos orgânicos.</li><li><b>Onde a participação relativa é maior?</b> Em solos tropicais intemperizados com caulinita, óxidos e pouca argila. A contribuição mineral é pequena.</li><li><b>CTC efetiva e potencial.</b> Uma considera as cargas ativas no pH atual. A outra é estimada a pH 7 na convenção da disciplina. A quantidade e o tipo de argila também contam.</li></ul>
        <h3>Três efeitos que a prova mistura</h3>
        <p><b>Tamponamento</b> é resistência a mudanças de pH. Grupos diferentes captam ou liberam H⁺ em ampla faixa de pH. <b>Complexação</b> é a ligação de íons metálicos a compostos orgânicos. Se o mesmo ligante prende o metal por vários pontos e forma um anel, há <b>quelação</b>.</p>
        <p>O Al ligado a compostos orgânicos pode ficar menos tóxico. Também pode haver complexação de Cu, Fe e Zn, alterando sua mobilidade. Já a elevação do pH por alguns estercos se relaciona ao aporte de bases e a reações que consomem H⁺.</p>`,
      exemplo: [
        'Muita argila ou pouca argila?',
        'Em um solo com CTC total de 5, a MOS fornece 4 unidades, ou 80%. Em outro com CTC de 15, fornece 6, ou 40%. O segundo tem mais CTC orgânica em valor absoluto, mas o primeiro depende mais dela em termos percentuais.',
      ],
      erros: [
        [
          'A CTC a pH 7 depende exclusivamente da matéria orgânica.',
          'A palavra “exclusivamente” elimina a contribuição das argilas e da mineralogia. É a troca recorrente na Lista 3.',
        ],
        [
          'Por ser ácida, toda matéria orgânica baixa o pH do solo.',
          'Resíduos e estercos ricos em bases podem elevar o pH de um solo ácido. Ter grupos ácidos também permite tamponamento.',
        ],
      ],
    },
    {
      id: 'manejo',
      nav: 'Manejo e plantio direto',
      titulo: 'Como aumentar o estoque de carbono',
      paginas: '1–5, 30–34, 46–53, 55–62',
      chave:
        'O estoque cresce quando as entradas superam as perdas. No plantio direto estudado, a complexação do Al ajuda a explicar a pequena resposta à calagem.',
      texto: `
        <p>O solo é um reservatório de C maior que a vegetação e a atmosfera somadas no balanço apresentado na aula. Um talhão acumula carbono quando raízes, exsudatos, palha e adubos orgânicos acrescentam mais do que sai por respiração, erosão e transporte dissolvido.</p>
        <ul><li><b>Elevar entradas.</b> Manter cobertura e combinar gramíneas, que deixam bastante palha, com leguminosas, que podem introduzir N pela fixação biológica.</li><li><b>Reduzir perdas.</b> Limitar revolvimento intenso e erosão, conservar agregados e evitar solo descoberto. No clima tropical quente e úmido, a decomposição pode ser rápida.</li><li><b>Avaliar o resultado.</b> A fração leve muda antes do COT. Uma concentração maior só na superfície pode indicar redistribuição. Compare profundidades e massas equivalentes de solo.</li></ul>
        <h3>Plantio direto e calagem</h3>
        <p>Na situação discutida na aula, os resíduos acumulados liberam compostos que complexam Al. Com menos Al livre, cai a limitação ao crescimento das raízes. A resposta adicional ao calcário foi ausente ou de <mark>pequena magnitude</mark> nos casos citados. Também é preciso considerar pH, Ca, Mg e exigência da cultura.</p>`,
      exemplo: [
        'Teor e estoque são coisas diferentes',
        'Um hectare com 0,20 m de profundidade contém 2.000 m³ de solo. Com densidade de 1,2 t/m³, são 2.400 t de solo. Um teor de 20 g de C/kg equivale a 2% em massa, ou 48 t de C/ha nessa camada, sem fragmentos grosseiros.',
      ],
      erros: [
        [
          'Quanto mais MOS em plantio direto, maior será sempre a resposta ao calcário.',
          'Nos estudos citados, a complexação do Al ajudou a reduzir essa resposta. A expressão cobrada foi “pequena magnitude”.',
        ],
        [
          'Parar de revolver basta para aumentar o estoque.',
          'É preciso manter entrada de biomassa. Sem resíduos suficientes, a decomposição e a erosão podem superar o aporte.',
        ],
      ],
    },
  ],
  casos: [
    [
      'cn',
      'Por que o milho após pastagem pode amarelar mesmo com NPK?',
      'A gramínea deixou muito carbono em relação ao N. Ao usar esse carbono, microrganismos incorporaram N mineral à biomassa. A imobilização temporária competiu com o milho durante o crescimento inicial. Mencione o momento da demanda e a possibilidade de remineralização.',
      'Lista VI · 1 e 2ª prova, p. 12, item 1',
    ],
    [
      'acidos',
      'O que se conclui do Quadro 7 do Argissolo Amarelo?',
      'Compare a mesma camada. Na superfície, E₄/E₆ vale 4,4 para AH e 7,8 para AF. Junto com H/C e O/C menores, isso sugere AH mais aromático e condensado e AF mais rico em funções oxigenadas. Em profundidade, O/C aumenta. Evite forçar uma ordem fixa para N.',
      'Lista VI · 2',
    ],
    [
      'acidos',
      'Como comparar ácido fúlvico e ácido húmico?',
      'Os dois saem com a base. Ao acidificar, o AH precipita, enquanto o AF fica dissolvido. Na comparação da aula, o AF é mais claro, menor e mais oxigenado. O AH é mais escuro, mais rico em C e apresenta E₄/E₆ menor.',
      'Lista VI · 3 e Final 2015.2, item 3',
    ],
    [
      'protecao',
      'Em qual solo é mais fácil aumentar a MOS?',
      'Com aportes e clima equivalentes, no argiloso. A superfície específica maior favorece associações organominerais e a formação de agregados protege o carbono. Mineralogia e manejo podem mudar o resultado.',
      'Lista VI · 4',
    ],
    [
      'humificacao',
      'Quais são as rotas propostas para formar substâncias húmicas?',
      'Explique primeiro a degradação parcial da lignina, que deixa humina herdada. Depois descreva as duas vias de quinonas, com fenóis vindos da lignina ou sintetizados de fontes sem lignina. Por fim, cite a reação de Maillard entre açúcares e aminoácidos. As vias podem coexistir.',
      'Lista VI · 5 e Recomendação 2015.2, item 5 e Final 2015.1, item 3',
    ],
    [
      'protecao',
      'Quais mecanismos explicam a estabilização da MOS?',
      'Recalcitrância bioquímica, como a da lignina. Proteção química ou coloidal, como a ligação a óxidos. Proteção física, como o isolamento dentro de agregados. Em cada caso, diga qual barreira dificulta a decomposição.',
      'Lista VI · 6',
    ],
    [
      'protecao',
      'Como explicar teores relativamente altos de matéria orgânica no Cerrado, mesmo com pouca biomassa visível?',
      'Compare a entrada de resíduos com a velocidade de decomposição. A vegetação acima do solo mostra só parte do aporte. Raízes e seus resíduos também fornecem carbono. A estação seca reduz a atividade dos decompositores. Em solos argilosos, a ligação com óxidos de Fe e Al e a proteção dentro de agregados prolongam a permanência de parte do carbono. Mesmo com aporte anual modesto, o estoque pode se manter se as perdas também forem pequenas.',
      '2ª prova · p. 12, item 2',
    ],
  ],
}
