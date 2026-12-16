guia['fertilidade'] = {
  nome: 'Fertilidade e produtividade',
  aula: '01',
  icone: 'folha',
  autor: 'Alfredo Scheid Lopes e Luiz Roberto Guimarães Guilherme',
  descricao:
    'O que torna um solo fértil, por que uma lavoura pode produzir pouco e como conservar a capacidade de produção ao longo das safras.',
  alt: 'Milho e espigas de trigo sobre uma camada de solo.',
  foco: 'A seção I pede uma resposta em duas escalas. Explique o que limita uma lavoura e depois mostre como o manejo de muitas lavouras afeta a oferta de alimentos.',
  secoes: [
    {
      id: 'definicao',
      nav: 'Fértil ou produtivo?',
      titulo: 'Por que um solo fértil pode produzir pouco?',
      paginas: '42–45',
      chave:
        'Fertilidade é a capacidade de fornecer nutrientes em quantidade e equilíbrio adequados. A produtividade também depende da planta, do clima e das condições físicas e biológicas.',
      texto: `
        <p>A raiz precisa encontrar os nutrientes certos, em quantidade suficiente e no momento em que a planta precisa deles. Essa capacidade de suprimento é a <mark>fertilidade do solo</mark>. Uma análise química ajuda a estimá-la. Já a produtividade é o que a lavoura entrega por unidade de área e período.</p>
        ${fluxo(['solo', 'Oferta', 'Reservas e nutrientes em solução.'], ['raiz', 'Acesso', 'Raízes precisam de água e ar.'], ['folhas', 'Resultado', 'A planta transforma recursos em biomassa.'])}
        <p>Imagine que falte água no florescimento. Mesmo com fósforo e potássio suficientes, a planta fecha os estômatos, reduz a entrada de CO₂ e pode produzir poucos grãos. Adubar mais dificilmente elimina essa limitação.</p>
        <p><b>Quantidade e equilíbrio</b> importam juntas. Muito K pode prejudicar a absorção de Mg. O excesso de um elemento não desempenha a função específica de outro. Além disso, o solo precisa oferecer um ambiente sem toxidez limitante.</p>`,
      exemplo: [
        'Mesma área, duas medidas',
        'Se 30 hectares produzem 150 toneladas, a produção é 150 t e a produtividade é 5 t/ha. Expandir para 40 hectares e colher 180 t aumenta a produção, mas a produtividade cai para 4,5 t/ha.',
      ],
      erros: [
        [
          'Uma análise com teores altos garante produtividade alta.',
          'Ela não mede, sozinha, compactação, seca, doenças, qualidade de sementes ou adaptação da cultura.',
        ],
        [
          'Se a produtividade caiu, a causa foi perda de fertilidade.',
          'Pode ter ocorrido uma restrição climática ou física. Compare áreas, histórico e raízes antes de atribuir a queda à nutrição.',
        ],
      ],
    },
    {
      id: 'historia',
      nav: 'Evolução da fertilidade',
      titulo: 'Como se aprendeu a identificar o que falta?',
      paginas: '3–34',
      chave:
        'O conhecimento passou da observação de práticas como rotação e esterco para a nutrição mineral, os ensaios de campo e a interpretação regional das análises.',
      texto: `
        <p>Agricultores já observavam que pousio, rotação, resíduos e estercos alteravam a colheita antes de conhecerem os nutrientes. O avanço decisivo veio ao separar explicações concorrentes por experimentos.</p>
        ${tabela(
          ['Marco', 'Qual foi o aprendizado?'],
          [
            [
              'Experimento do salgueiro de Van Helmont',
              'A massa da planta podia crescer muito sem perda equivalente de massa do solo. A conclusão de que todo o ganho vinha da água ignorou o CO₂ do ar.',
            ],
            [
              'Nutrição mineral e lei do mínimo',
              'Os minerais têm funções específicas. A resposta depende do recurso proporcionalmente mais escasso.',
            ],
            [
              'Ensaios de longa duração em Rothamsted',
              'Parcelas com tratamentos distintos permitem acompanhar produtividade e alterações do solo por várias safras.',
            ],
            [
              'Pesquisa e extensão no Brasil',
              'Ensaios regionais, laboratórios e demonstrações de campo traduziram resultados em tabelas de interpretação e recomendação.',
            ],
          ],
        )}
        <p>A aula destaca o IRI, os projetos FAO/ANDA/ABCAR e a Operação Tatu. O ponto comum é aproximar pesquisa, assistência técnica e produtores. Comparações interlaboratoriais ajudam a identificar desvios de análise.</p>`,
      exemplo: [
        'Uma parcela sem fósforo',
        'Trate duas parcelas da mesma maneira, omitindo apenas P em uma delas. Se a completa produz 6 t/ha e a outra 4 t/ha, há indício de limitação por P naquele ambiente. Repetições ajudam a separar efeito do acaso.',
      ],
      erros: [
        [
          'O salgueiro provou que toda a matéria seca veio da água.',
          'O carbono incorporado pela fotossíntese tem origem principalmente no CO₂ atmosférico.',
        ],
        [
          'Basta comparar duas propriedades que usam adubos diferentes.',
          'Solo, cultivar, chuva e manejo podem diferir juntos. Um ensaio controla os demais fatores e estima a variação experimental.',
        ],
      ],
    },
    {
      id: 'origem',
      nav: 'Fertilidade natural e construída',
      titulo: 'O solo já era pobre ou foi empobrecido?',
      paginas: '42–47',
      chave:
        'Material de origem, clima e intemperismo condicionam a fertilidade natural. A fertilidade construída resulta da correção e do manejo ao longo do tempo.',
      texto: `
        <p><b>Intemperismo</b> é a transformação das rochas e dos minerais. No início libera elementos como Ca, Mg e K. Ao longo de muito tempo, chuvas e drenagem podem remover bases mais depressa do que elas são repostas.</p>
        <p>Nos solos tropicais muito intemperizados, são comuns caulinita e óxidos de ferro e alumínio. Há pouca reserva de certos minerais primários e o fosfato pode se ligar fortemente às superfícies. A baixa saturação por bases e o Al tóxico podem coexistir com boas condições físicas.</p>
        ${tabela(
          ['Situação', 'O que investigar'],
          [
            [
              'Fertilidade natural baixa',
              'Material de origem, mineralogia, pH, teores de bases e retenção de P.',
            ],
            [
              'Fertilidade construída',
              'Efeito residual de calagem, adubações, raízes e resíduos anteriores.',
            ],
            [
              'Fertilidade em declínio',
              'Queda do estoque de nutrientes, perda de cobertura ou erosão entre safras.',
            ],
          ],
        )}
        <p>No semiárido, a menor lavagem pode preservar bases, mas a escassez de água restringe a produção. Se a irrigação acrescentar sais e faltar drenagem, a salinidade pode crescer.</p>`,
      exemplo: [
        'O Cerrado no enunciado',
        'Boa profundidade e relevo favorável permitem mecanização. Acidez, pouco Ca e baixa oferta de P podem limitar raízes. A correção química combinada com conservação permite explorar o potencial físico.',
      ],
      erros: [
        [
          'Todo Latossolo apresenta exatamente a mesma fertilidade.',
          'Há diferenças de material de origem, mineralogia, teor de matéria orgânica e manejo anterior.',
        ],
        [
          'Fertilidade construída é permanente.',
          'Exportar nutrientes e perder solo sem reposição pode consumir o estoque acumulado.',
        ],
      ],
    },
    {
      id: 'perdas',
      nav: 'Balanço e degradação',
      titulo: 'Como a colheita empobrece o talhão?',
      paginas: '42–53',
      chave:
        'O saldo depende de entradas e saídas. Erosão remove partículas, lixiviação transporta solutos e exportação retira nutrientes na parte colhida.',
      texto: `
        <p>Pense num balanço de uma safra. Fertilizantes, materiais trazidos de fora e fixação biológica de N podem acrescentar nutrientes. A colheita, a saída de água com sais, a perda de partículas e algumas perdas gasosas retiram nutrientes.</p>
        ${tabela(
          ['Termo', 'O que se move'],
          [
            ['Extração', 'Tudo o que a planta absorveu, inclusive a parte que permanecerá no campo.'],
            ['Exportação', 'A parcela que deixa a área em grãos, frutos, colmos ou forragem.'],
            ['Erosão', 'Solo arrastado com matéria orgânica, argila e nutrientes associados.'],
            ['Lixiviação', 'Íons dissolvidos que passam para além do alcance efetivo das raízes.'],
          ],
        )}
        <p>Uma folha que volta ao mesmo talhão promove <b>ciclagem</b>. Já a fixação de P em formas pouco lábeis diminui a oferta imediata sem necessariamente diminuir o P total do solo. Declare se o balanço é do total ou apenas do compartimento disponível.</p>`,
      exemplo: [
        'Milho para grão ou para silagem?',
        'Uma cultura absorve 120 kg de K/ha e exporta 30 nos grãos. Se a palhada fica, até 90 podem retornar ao ciclo. Ao retirar quase toda a planta como silagem, a exportação cresce e exige outro balanço.',
      ],
      erros: [
        [
          'Tudo o que a cultura extrai é exportado.',
          'Raízes e resíduos devolvidos mantêm parte do nutriente no sistema.',
        ],
        [
          'Um nutriente fixado saiu do talhão.',
          'Ele pode continuar na fase sólida, pouco acessível no prazo da cultura. É diferente de uma saída por erosão.',
        ],
      ],
    },
    {
      id: 'manejo',
      nav: 'Recuperação e conservação',
      titulo: 'Como recuperar sem repetir a perda?',
      paginas: '43–57',
      chave:
        'Diagnostique a causa, remova a limitação, reponha o que saiu e confira a resposta. A proteção da superfície conserva o investimento em fertilidade.',
      texto: `
        <p>Comece pelo histórico. Observe falhas, cor, raízes e sinais de enxurrada. Separe áreas com textura e manejo diferentes e analise as camadas relevantes. Uma recomendação confiável explica qual evidência levou a cada medida.</p>
        ${linha('Diagnóstico', 'Correção da limitação', 'Reposição', 'Monitoramento')}
        <p><b>Correção</b> modifica uma condição desfavorável, como acidez ou teor muito baixo de P. <b>Manutenção</b> procura sustentar uma fertilidade já construída frente às saídas previstas. A dose economicamente interessante depende da resposta esperada e do custo.</p>
        <p>Manter palha, usar rotação, evitar tráfego em excesso e controlar o escoamento conservam poros e partículas. A matéria orgânica oferece energia aos micróbios, ajuda a reter cátions e favorece agregados. Resíduos de leguminosas e de gramíneas têm comportamentos complementares.</p>`,
      exemplo: [
        'Área adubada com sulcos de erosão',
        'Aumentar a dose sem conter a enxurrada pode elevar a perda. Proteja a superfície e organize o escoamento. Depois reavalie a camada superficial e estime a reposição por nutriente.',
      ],
      erros: [
        [
          'A recuperação depende apenas de fertilizante mineral.',
          'Uma raiz limitada por erosão, encharcamento ou Al pode aproveitar mal o adubo.',
        ],
        [
          'Plantio direto significa somente parar de arar.',
          'A manutenção da cobertura e a diversificação de culturas sustentam o sistema. Parar de revolver sem produzir palha não resolve o balanço de carbono.',
        ],
      ],
    },
    {
      id: 'brasil',
      nav: 'Produção de alimentos',
      titulo: 'Como ligar o Brasil à demanda por alimentos?',
      paginas: '34–42, 46–57',
      chave:
        'O Brasil pode elevar a produção com produtividade, recuperação de áreas e uso eficiente de insumos. A resposta precisa ligar recursos disponíveis, limites e práticas.',
      texto: `
        <p>A relação básica é <b>produção = área colhida × produtividade</b>. Uma região pode ampliar a oferta recuperando áreas subutilizadas, aumentando rendimento por hectare ou colhendo mais de uma safra quando a água e a estação permitem.</p>
        <p>Na discussão do capítulo, pesquisa adaptada aos trópicos, cultivares, diagnóstico de solos, correção da acidez e adubação ajudaram a aproveitar áreas antes limitadas quimicamente. Uma resposta completa também considera custos, acesso à tecnologia, logística, conservação e risco climático.</p>
        <h3>Como escrever a discursiva</h3>
        <p>Abra com a demanda por alimentos. Apresente uma vantagem brasileira, uma restrição concreta e a intervenção que a remove. Termine explicando por que produtividade durável depende de conservar o solo. As estatísticas do capítulo pertencem ao período estudado.</p>`,
      exemplo: [
        'Produzir mais na mesma área',
        'Se 1.000 ha passam de 3 para 4 t/ha, a produção sobe de 3.000 para 4.000 t. O ganho de 1.000 t depende de sustentar água, nutrição e conservação nas safras seguintes.',
      ],
      erros: [
        [
          'A única resposta à demanda crescente é abrir novas áreas.',
          'Também é possível elevar o rendimento e recuperar áreas degradadas.',
        ],
        [
          'Duplicar a dose de adubo duplica a produtividade.',
          'Com a aproximação do potencial, o ganho por unidade adicional tende a cair. Outros recursos passam a limitar a produção.',
        ],
      ],
    },
  ],
  casos: [
    [
      'brasil',
      'Qual é a contribuição do Brasil e onde entra a fertilidade?',
      'A capacidade produtiva pode crescer com pesquisa tropical, recuperação de áreas e aumento de rendimento. Corrigir a acidez e suprir nutrientes amplia a exploração radicular e a produção por hectare. Conservar o solo mantém o resultado.',
      'Lista I · 1',
    ],
    [
      'perdas',
      'Que processos reduzem a fertilidade e como enfrentá-los?',
      'Associe erosão a cobertura e controle do escoamento, lixiviação ao ajuste de época e dose, exportação à reposição e acidificação à avaliação da calagem. Acompanhe o balanço entre safras.',
      'Lista I · 2',
    ],
    [
      'brasil',
      'Como discutir a participação de um país emergente diante do crescimento populacional?',
      'Relacione oferta de alimentos e renda agrícola com pesquisa, assistência técnica, infraestrutura e acesso aos insumos. Mostre por que a baixa fertilidade natural exige investimento e por que a água continua limitante.',
      'Lista I · 3',
    ],
    [
      'brasil',
      'Que perspectivas há para aumentar a produtividade brasileira?',
      'Explique como recuperar áreas e combinar cultivares adaptadas, correção de limitações, adubação equilibrada e conservação. Use a relação entre área, rendimento e produção para demonstrar o ganho.',
      'Lista I · 4',
    ],
    [
      'origem',
      'Um solo fértil pode perder fertilidade?',
      'Sim. Exportações e perdas superiores às entradas esgotam reservas. A erosão remove a camada mais rica e a acidificação pode reduzir o acesso das raízes aos nutrientes restantes.',
      'Lista I · 5',
    ],
    [
      'definicao',
      'Todo solo fértil é produtivo?',
      'A fertilidade é uma condição de suprimento. Para produzir, a cultura também precisa de água, luz, raízes funcionais e sanidade. Uma lavoura fértil com seca no florescimento exemplifica a diferença.',
      'Lista I · 6',
    ],
    [
      'manejo',
      'O que fazer diante da baixa fertilidade?',
      'Delimite glebas, investigue a camada limitante e combine análise, histórico e sintomas. Corrija o fator identificado, faça reposição e controle perdas. Compare rendimento e análise nas safras seguintes.',
      'Lista I · 7',
    ],
  ],
}
