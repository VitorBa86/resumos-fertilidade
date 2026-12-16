guia['enxofre'] = {
  nome: 'Enxofre',
  aula: '10',
  icone: 'cristal',
  autor: 'Víctor Hugo Alvarez V. e colaboradores',
  descricao:
    'Acompanhe o S dos resíduos ao sulfato, compare sua retenção com a do fósforo e aprenda a interpretar o P-rem junto com a análise.',
  alt: 'Mineral de enxofre amarelo ao lado de bulbos e folhas de alho.',
  foco: 'A lista pede seis explicações. Nas questões sobre calagem e P-rem, fale das cargas do solo e diga o que acontece com o sulfato depois que entra na solução.',
  secoes: [
    {
      id: 'ciclo-s',
      nav: 'Formas e ciclo do S',
      titulo: 'Do que a planta precisa para formar proteínas?',
      paginas: '1–9, 23–28',
      chave:
        'A principal forma absorvida pela raiz é SO₄²⁻. Dentro da planta, o S participa de cisteína, metionina, proteínas e coenzimas. A falta costuma aparecer em folhas jovens.',
      texto: `
        <p>Na adubação, o enxofre é um macronutriente secundário. Isso descreve o grupo convencional junto com Ca e Mg. Mesmo com N suficiente, a planta não consegue produzir normalmente as proteínas que exigem aminoácidos sulfurados quando falta S.</p>
        ${fluxo(['folhas', 'Resíduos', 'Parte do S fica em compostos orgânicos.'], ['microbios', 'Transformação', 'Decomposição pode liberar sulfato.'], ['raiz', 'Entrada', 'Raízes captam SO₄²⁻ da solução.'])}
        <p>A planta absorve principalmente <b>sulfato</b>. Depois da absorção, a assimilação reduz o S e o incorpora em compostos orgânicos. Parte volta ao solo em folhas e raízes. Pode haver entrada adicional por fertilizantes, irrigação, intemperismo e deposição atmosférica. Saídas incluem exportação, lixiviação, erosão e gases.</p>
        ${tabela(
          ['Forma', 'Onde encontrá-la'],
          [
            ['S orgânico', 'Aminoácidos sulfurados, biomassa, ésteres de sulfato e húmus.'],
            ['Sulfato', 'Dissolvido na água, adsorvido em superfícies ou presente em sais como o gesso.'],
            ['S elementar', 'Forma de alguns fertilizantes. Precisa ser oxidado para fornecer sulfato.'],
            ['Sulfetos', 'Podem aparecer sob condições muito redutoras, como sedimentos encharcados.'],
          ],
        )}`,
      exemplo: [
        'N aplicado, folhas novas ainda pálidas',
        'Compare S e N. A deficiência de N tende a surgir nas velhas. A de S tende a atingir as novas e limitar a conversão do N em proteína. Confira o teor de S no solo em profundidade e nas folhas adequadas.',
      ],
      erros: [
        [
          'A principal forma absorvida é sulfito, SO₃²⁻.',
          'A forma cobrada é sulfato, SO₄²⁻. Observe o número de oxigênios.',
        ],
        [
          'O S pode ser substituído por uma dose maior de N.',
          'São constituintes diferentes de compostos orgânicos. N em excesso pode acentuar o desequilíbrio quando falta S.',
        ],
      ],
    },
    {
      id: 'mos-s',
      nav: 'Matéria orgânica e queima',
      titulo: 'Quando os resíduos liberam enxofre?',
      paginas: '5–10, 16–22 · Aula 06, pp. 73–77',
      chave:
        'A matéria orgânica é importante reserva de S na superfície. Mineralização libera formas inorgânicas e imobilização incorpora S à biomassa. A queima pode retirar parte da reserva.',
      texto: `
        <p>Em muitos solos, grande parte do S superficial está ligada ao carbono. Sulfatases podem separar sulfato de ésteres. Outras moléculas passam por decomposição e oxidação. A rapidez depende da composição dos resíduos, temperatura, água e oxigênio.</p>
        <p>Os decompositores também precisam de S. Se recebem muito C aproveitável e pouco S, podem retirar sulfato da solução e imobilizá-lo nas células. Quando há S sobrando em relação à demanda, a liberação líquida tende a predominar. A razão C/S é um indício, sem descrever sozinha a velocidade de decomposição.</p>
        <h3>O que acontece quando o solo inunda?</h3>
        <p>Em ambientes com pouco oxigênio e condições fortemente redutoras, o sulfato pode ser usado na respiração microbiana e reduzido a sulfetos. A redução para respiração difere da incorporação do S em aminoácidos. Com aeração, formas reduzidas podem voltar a ser oxidadas.</p>`,
      exemplo: [
        'Cerrado arenoso ou solo argiloso do Canadá?',
        'Se a queima retirar a mesma fração da cobertura e o arenoso tiver menor reserva, menor retenção e rápida decomposição, ele tende a ser mais vulnerável à falta de S e à erosão. Um solo que contém mais S pode perder mais em massa absoluta. O enunciado não fornece estoques para comparar os quilos perdidos.',
      ],
      erros: [
        [
          'As cinzas devolvem todo o S queimado.',
          'A combustão pode levar S à atmosfera. Também se perde cobertura e parte do carbono que sustentaria a ciclagem.',
        ],
        [
          'A matéria orgânica sempre fornece sulfato de imediato.',
          'Resíduos podem estimular imobilização temporária. É preciso distinguir estoque total e fluxo líquido.',
        ],
      ],
    },
    {
      id: 'adsorcao-s',
      nav: 'Sulfato e fosfato',
      titulo: 'Por que o sulfato costuma descer mais que o P?',
      paginas: '10–19',
      chave:
        'O solo retém SO₄²⁻ por atração eletrostática e por adsorção específica. Fosfato tende a se ligar mais fortemente. Textura e mineralogia influenciam os dois.',
      texto: `
        <p>A concentração de sulfato dissolvido é a intensidade I. A quantidade adsorvida que consegue retornar à solução no intervalo estudado integra Q. O fator capacidade tampão de sulfato, CTS, mede a resistência a mudanças na concentração.</p>
        <p class="formula">CTS = ΔQ / ΔI</p>
        <p>Algumas superfícies ficam positivas em pH baixo e atraem ânions. O sulfato também pode estabelecer ligações específicas com a superfície. A fração de retorno rápido, a de retorno lento e a pouco lábil têm efeitos diferentes durante o ciclo.</p>
        ${tabela(
          ['Comparação', 'Como raciocinar'],
          [
            [
              'P diante de S',
              'O fosfato costuma formar ligações específicas mais fortes, mesmo em superfícies de saldo negativo. Em geral o sulfato se desloca mais.',
            ],
            [
              'Argiloso diante de arenoso',
              'Para mineralogia semelhante, mais argila significa mais área de reação e maior capacidade de retenção.',
            ],
            [
              'Óxidos diante de argilas 2:1',
              'Óxidos protonados favorecem retenção de ânions. Muitas argilas 2:1 têm carga negativa permanente.',
            ],
          ],
        )}
        <p>A sequência geral de retenção de sulfato na página 14 é <b>óxidos de Al > óxidos de Fe > caulinita > argilas 2:1</b>. Cristalinidade e pH podem alterar a magnitude. Um solo muito adsorvente pode proteger o sulfato da lixiviação e, ao mesmo tempo, dificultar o suprimento imediato.</p>`,
      exemplo: [
        'Dois motivos para faltar S',
        'No arenoso, pouco húmus e pouca retenção favorecem perdas. Em um subsolo oxídico ácido, pode existir bastante sulfato retido com retorno lento. As duas situações podem deixar pouca oferta imediata por mecanismos diferentes.',
      ],
      erros: [
        [
          'Só a quantidade de argila interessa para adsorver S.',
          'O tipo de superfície define as cargas e os sítios de ligação. Solos com a mesma textura podem ter CTS diferentes.',
        ],
        [
          'Por ter carga negativa dupla, sulfato é sempre mais fixado que fosfato.',
          'A natureza da ligação também conta. O fosfato costuma ter maior afinidade por superfícies de óxidos.',
        ],
      ],
    },
    {
      id: 'ph-s',
      nav: 'Calagem e competição',
      titulo: 'A calagem aumenta a disponibilidade de S?',
      paginas: '11–15, 19–23, 29–32',
      chave:
        'Elevar o pH geralmente reduz a retenção de sulfato em superfícies de carga variável. Pode haver mais S em solução e, ao mesmo tempo, maior risco de deslocamento.',
      texto: `
        <p>Em pH ácido, grupos de superfície recebem H⁺ e podem atrair sulfato. Com a calagem, diminui a carga positiva e aumentam as cargas negativas. Parte do sulfato antes retido pode voltar à solução. A atividade microbiana e a mineralização também podem mudar.</p>
        ${linha('pH sobe', 'Menos sítios positivos', 'Sulfato em solução', 'Absorção ou deslocamento')}
        <p>O fosfato pode competir por sítios e deslocar sulfato. O resultado líquido depende de dose, solo, tempo e atividade biológica. O sulfato móvel pode ficar retido em profundidade, onde há menos matéria orgânica e maior presença de superfícies favoráveis.</p>
        <p>Mais sulfato na solução hoje não garante mais S absorvido ao longo da safra. Se a drenagem transportar o ânion abaixo das raízes, a disponibilidade efetiva para uma planta de ciclo curto pode cair.</p>`,
      exemplo: [
        'Laudo superficial baixo depois da correção',
        'Antes de concluir que todo o S foi perdido, confira 20–40 cm e outras camadas relevantes. Sulfato acumulado em profundidade pode alimentar uma cultura enraizada e ficar pouco acessível à muda recém-plantada.',
      ],
      erros: [
        [
          'Calcário comum fornece sulfato para a cultura.',
          'O efeito discutido é a alteração de cargas e da disponibilidade. Calcários comuns são fontes de carbonatos, Ca e eventualmente Mg.',
        ],
        [
          'Aplicar P e fazer calagem sempre aumenta a absorção de S.',
          'Dessorção, imobilização, transporte e demanda atuam juntos. Parte do S deslocado pode escapar das raízes.',
        ],
      ],
    },
    {
      id: 'prem-s',
      nav: 'P-rem e análise de S',
      titulo: 'Como usar um ensaio de fósforo para ler o S?',
      paginas: '29–34 · Quadro 7',
      chave:
        'P-rem é um indicador indireto da retenção de ânions. No método da aula, use a faixa de P-rem para localizar a linha correta e depois classifique o S extraído.',
      texto: `
        <p>Um P-rem baixo indica que o solo retirou muito P da solução de equilíbrio. Superfícies que retêm fosfato também podem reter sulfato. Por isso P-rem ajuda a estimar o tamponamento de S, levando em conta quantidade e qualidade da argila.</p>
        <p>No método do Quadro 7, o laboratório extrai S com fosfato monocálcico em ácido acético. O fosfato ajuda a deslocar sulfato. O S pode ser determinado por turbidimetria após formação de sulfato de bário. O tempo de 45 minutos dessa extração difere da agitação de uma hora para P-rem.</p>
        ${tabela(
          ['P-rem em mg/L', 'Faixa média de S em mg/dm³', 'Nível crítico da tabela'],
          [
            ['0 a 4', '2,6 a 3,6', '3,6'],
            ['4 a 10', '3,7 a 5,0', '5,0'],
            ['10 a 19', '5,1 a 6,9', '6,9'],
            ['19 a 30', '7,0 a 9,4', '9,4'],
            ['30 a 44', '9,5 a 13,0', '13,0'],
            ['44 a 60', '13,1 a 18,0', '18,0'],
          ],
        )}
        <p>A tabela se refere a culturas de ciclo curto e ao extrator indicado. O limite superior da classe média foi usado como nível crítico. Outras culturas e métodos podem seguir critérios diferentes.</p>`,
      exemplo: [
        'Mesmo teor, outra interpretação',
        'Com 8 mg/dm³ de S e P-rem de 15, o valor supera 6,9 e entra na classe boa do quadro. Com P-rem de 25, os mesmos 8 ficam na classe média. A análise de S não mudou, mas mudou a faixa de referência.',
      ],
      erros: [
        [
          'O P-rem já informa quantos mg de S o solo contém.',
          'Ele orienta a interpretação. O S precisa ser determinado em análise própria.',
        ],
        [
          'Quanto maior o P-rem, maior a capacidade de reter ânions.',
          'P-rem alto significa que sobrou mais P na solução do ensaio e geralmente aponta menor retenção.',
        ],
      ],
    },
    {
      id: 'fontes-s',
      nav: 'Fontes, dose e manejo',
      titulo: 'Quando escolher sulfato ou S elementar?',
      paginas: '29–39',
      chave:
        'Sulfatos fornecem a forma prontamente utilizável. S elementar precisa ser oxidado, processo que acidifica o meio. Desconte o S de fontes de N, P, K e Ca.',
      texto: `
        ${tabela(
          ['Fonte', 'Decisão de manejo'],
          [
            [
              'Gesso agrícola',
              'Fornece sulfato e Ca. A dose para nutrição com S pode ser bem menor que a da gessagem em profundidade.',
            ],
            ['Sulfato de amônio', 'Fornece N e S. Considere o efeito acidificante da nitrificação.'],
            [
              'Superfosfato simples',
              'Aporta P, Ca e S. Trocar por uma fonte concentrada de P pode retirar S do programa.',
            ],
            ['Sulfato de K', 'Fornece K e S sem o aporte de cloreto do KCl.'],
            [
              'S elementar',
              'Exige oxidação. Partículas menores, aeração, umidade e temperatura favoráveis aceleram o processo.',
            ],
          ],
        )}
        <p class="formula">2 S⁰ + 3 O₂ + 2 H₂O → 2 SO₄²⁻ + 4 H⁺</p>
        <p>Para as condições do Cerrado discutidas na página 39, a aula exemplifica 30 e 15 kg de S/ha para baixa e média disponibilidade em 0–40 cm em determinados sistemas. Antes de usar números, confira a cultura, a camada, o método e o S das outras fontes. Em areia, planeje o fornecimento próximo da demanda.</p>`,
      exemplo: [
        'O adubo nitrogenado já pagou parte da conta',
        'Meta didática de 30 kg de S/ha. Se 100 kg de sulfato de amônio fornecem 23 kg de S, faltam 7. Com gesso a 15% de S, seriam 7 ÷ 0,15 = 46,7 kg/ha adicionais. Conte também o N recebido.',
      ],
      erros: [
        [
          'S elementar tem o mesmo efeito imediato de um sulfato solúvel.',
          'O elemento precisa de oxidação. A escolha da época muda com o tempo necessário para a conversão.',
        ],
        [
          'Uma fórmula NPK concentrada garante S suficiente.',
          'Os três números indicam N, P₂O₅ e K₂O. Verifique a garantia de S e o restante do programa.',
        ],
      ],
    },
  ],
  casos: [
    [
      'prem-s',
      'Por que usar P-rem para avaliar S disponível?',
      'P e S interagem com superfícies parcialmente comuns. P-rem indica a retenção ligada ao teor e ao tipo de argila, ajudando a escolher a faixa de interpretação do sulfato extraído. Não substitui o ensaio de S.',
      'Lista X · 1',
    ],
    [
      'ph-s',
      'A calagem aumenta a disponibilidade de S?',
      'Pode aumentar a concentração em solução ao reduzir cargas positivas e favorecer dessorção. A absorção final depende da mineralização, do fluxo de água e das raízes. O S pode se deslocar para outra camada.',
      'Lista X · 2',
    ],
    [
      'mos-s',
      'Qual a relação entre matéria orgânica e S?',
      'Parte expressiva do S superficial está em moléculas orgânicas. Mineralização fornece sulfato. Imobilização o incorpora à biomassa. Resíduos, clima e manejo regulam o balanço.',
      'Lista X · 3',
    ],
    [
      'fontes-s',
      'Como decidir fonte, dose e aplicação de S?',
      'Interprete camadas, P-rem e exigência. Desconte os aportes dos outros adubos. Para resposta rápida, considere sulfatos. Para S elementar, antecipe a oxidação e avalie o efeito no pH. Converta a dose pelo teor garantido.',
      'Lista X · 4',
    ],
    [
      'mos-s',
      'Qual solo tende a sofrer mais com a queima, areia do Cerrado ou argila do Canadá?',
      'Para vulnerabilidade à deficiência, o arenoso do Cerrado é a hipótese sob reservas menores e menor retenção. Justifique com perda gasosa, remoção de cobertura e lixiviação posterior. A massa efetivamente perdida depende da biomassa, do estoque e da intensidade do fogo.',
      'Lista X · 5',
    ],
    [
      'adsorcao-s',
      'Compare P e S em diferentes texturas e mineralogias.',
      'Com minerais semelhantes, o argiloso oferece mais superfície. Os óxidos de Fe e Al tendem a reter mais ânions que argilas 2:1 de carga negativa. O P forma ligações específicas mais fortes e o sulfato costuma ser mais móvel.',
      'Lista X · 6',
    ],
  ],
}
