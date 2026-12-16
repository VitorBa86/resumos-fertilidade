guia['crescimento'] = {
  nome: 'Crescimento vegetal',
  aula: '02',
  icone: 'folha',
  autor: 'Egon J. Meurer',
  descricao:
    'Do poro do solo à folha, entenda o que controla o crescimento e como interpretar um experimento de compactação.',
  alt: 'Sequência de germinação de uma semente até a abertura das primeiras folhas.',
  foco: 'Na questão da compactação, comece com dois números da tabela. Explique como a estrutura do solo altera o acesso à água, ao oxigênio e aos nutrientes. Em cinética, indique a condição em que cada parâmetro importa.',
  secoes: [
    {
      id: 'fatores',
      nav: 'Crescimento e desenvolvimento',
      titulo: 'O que limita a produção de uma planta?',
      paginas: '1–2, 17–21',
      chave:
        'Crescer é aumentar tamanho ou massa. Desenvolver-se é passar por mudanças como germinação e florescimento. Genética, ambiente e manejo determinam o resultado.',
      texto: `
        <p>Uma planta pode crescer em altura sem formar tantos grãos. <mark>Crescimento</mark> descreve aumento de massa ou dimensão. Desenvolvimento envolve diferenciação e passagem por fases do ciclo. Uma seca durante a formação de flores pode afetar a colheita mesmo com folhas abundantes.</p>
        ${fluxo(['folhas', 'Genética', 'Potencial e ciclo da cultivar.'], ['gota', 'Ambiente', 'Luz, água, ar e temperatura.'], ['raiz', 'Manejo', 'Quanto desse potencial é atingido?'])}
        <p>A <b>lei do mínimo</b> indica que o recurso mais insuficiente em relação à exigência restringe a resposta aos demais. A analogia do barril de tábuas desiguais ajuda. A água escapa pela mais baixa. Corrigida essa restrição, outra pode assumir o controle.</p>
        <p>A curva de resposta costuma ter uma fase de ganho forte, uma de incrementos decrescentes e um patamar. Em excesso, salinidade ou toxidez podem reduzir a produção. Pela ideia de Mitscherlich, cada novo acréscimo pode recuperar uma fração do ganho que ainda falta até o máximo.</p>`,
      exemplo: [
        'Mais folha, menos fruto',
        'Excesso de N no início pode produzir muita parte aérea. Uma restrição de água no florescimento ainda pode reduzir o número de frutos. Avalie o produto colhido e o estádio afetado.',
      ],
      erros: [
        [
          'A maior concentração de um nutriente identifica o mais importante.',
          'A limitação depende da relação entre oferta e exigência, mesmo para nutrientes requeridos em quantidades pequenas.',
        ],
        [
          'Crescimento e desenvolvimento sempre variam juntos.',
          'Um tratamento pode aumentar a massa vegetativa e atrasar o florescimento.',
        ],
      ],
    },
    {
      id: 'poros',
      nav: 'Água, ar e porosidade',
      titulo: 'Por que a raiz precisa de poros de vários tamanhos?',
      paginas: '2–6',
      chave:
        'A compactação aumenta a densidade aparente e tende a reduzir macroporos. A seca restringe difusão e o encharcamento restringe a respiração.',
      texto: `
        <p>O solo tem partículas, água e ar. <b>Textura</b> é a proporção de areia, silte e argila. <b>Estrutura</b> descreve como essas partículas se agrupam e deixam espaços. Tráfego pode modificar a estrutura sem mudar a textura.</p>
        ${tabela(
          ['Propriedade', 'Como interpretar'],
          [
            ['Densidade do solo', 'Massa seca dividida pelo volume total, inclusive poros.'],
            ['Densidade de partículas', 'Massa de sólidos dividida pelo volume dos sólidos.'],
            [
              'Porosidade total',
              'Fração de espaço vazio. Estime por 1 − densidade do solo ÷ densidade de partículas.',
            ],
            ['Macroporos', 'Favorecem drenagem, aeração e passagem das raízes.'],
            ['Poros menores', 'Retêm água, embora parte dela fique presa com força excessiva para a planta.'],
          ],
        )}
        <p>Quando seca, a água forma filmes descontínuos e aumenta a resistência à penetração. Quando satura, o oxigênio se difunde devagar e pode faltar energia para a absorção ativa. Uma camada adensada pode encharcar a superfície e deixar a raiz vulnerável à seca posterior.</p>`,
      exemplo: [
        'Quanto espaço foi perdido?',
        'Com densidade de partículas de 2,65 g/cm³, uma densidade aparente de 1,325 indica 50% de poros. Se subir a 1,59, a porosidade cai para 40%. São 10 pontos percentuais, sem revelar quais poros restaram.',
      ],
      erros: [
        [
          'Toda água retida está disponível.',
          'Parte fica em poros tão pequenos que a raiz não consegue extraí-la.',
        ],
        [
          'Há um único valor de densidade crítica para qualquer solo.',
          'Textura, umidade, estrutura e capacidade de penetração da cultura mudam o limite.',
        ],
      ],
    },
    {
      id: 'compactacao',
      nav: 'A tabela de compactação',
      titulo: 'Como interpretar a absorção de P, K, Ca e Mg?',
      paginas: '3–5 · Quadro 3',
      chave:
        'Compare tratamentos dentro de cada cultura. Uma leve compactação pode melhorar o contato, enquanto a intensa restringe raízes, ar e transporte de nutrientes.',
      texto: `
        <p>O experimento mede <b>quantidade absorvida em mg por vaso</b>. Leia a primeira coluna como nível aplicado e não como concentração de nutriente. Na soja, os resultados do Quadro 3 são estes.</p>
        ${tabela(
          ['Nível', 'P', 'K', 'Ca', 'Mg'],
          [
            ['0', '7,91', '53,92', '45,51', '25,88'],
            ['6', '8,03', '58,67', '52,43', '28,13'],
            ['11', '5,77', '46,93', '40,99', '22,46'],
            ['18', '2,69', '29,21', '24,49', '13,11'],
          ],
        )}
        <p>No nível 6, os quatro valores da soja sobem um pouco. Melhor contato entre raiz, água e partículas é uma explicação possível. No nível 18, todos estão abaixo do controle. Sem teste estatístico, descreva as diferenças observadas sem declarar significância.</p>
        <h3>Explique por mecanismo</h3>
        <p>P e K dependem bastante da difusão. A compactação intensa restringe raízes e os caminhos efetivos de transporte. Ca e Mg também sofrem quando há menos água chegando por fluxo de massa e menor superfície radicular ativa. Menor biomassa ainda reduz a demanda total.</p>`,
      exemplo: [
        'Quanto caiu a absorção de P?',
        'Na soja, (7,91 − 2,69) ÷ 7,91 × 100 ≈ 66%. A de K caiu cerca de 46%. No tremoço da lista, o P sobe de 5,25 a 6,76 no nível 11 e depois cai a 4,08. As espécies respondem de forma diferente.',
      ],
      erros: [
        [
          'Toda elevação de compactação reduz imediatamente todos os teores.',
          'A própria tabela mostra aumento inicial e mede conteúdo por vaso. A queda acentuada aparece sob compactação intensa.',
        ],
        [
          'P caiu mais porque o solo perdeu P por lixiviação.',
          'O ensaio mede absorção. Menor acesso por difusão e raízes restritas já explicam a tendência sem pressupor perda de P do solo.',
        ],
      ],
    },
    {
      id: 'quimica',
      nav: 'Ambiente químico',
      titulo: 'Por que o nutriente presente pode não chegar à planta?',
      paginas: '6–16',
      chave:
        'Mineralogia, pH, salinidade, matéria orgânica e oxirredução alteram a forma química e a oferta dos nutrientes.',
      texto: `
        <p>Minerais primários podem liberar K e outros elementos. Argilas e matéria orgânica retêm íons ou os devolvem à solução. A reação do solo, medida pelo pH, influencia as cargas e a solubilidade. Em ambiente muito ácido pode sobrar Al ativo e faltar Ca, Mg ou P acessível.</p>
        ${tabela(
          ['Pista', 'Hipótese e efeito'],
          [
            [
              'Crosta salina e irrigação',
              'Sais diminuem o potencial osmótico da água. A planta tem mais dificuldade de absorvê-la mesmo em solo úmido.',
            ],
            [
              'Dispersão de argila e infiltração ruim',
              'Excesso de Na trocável pode destruir a estrutura. Avalie sodicidade separadamente da salinidade.',
            ],
            [
              'Baixada encharcada',
              'Sem O₂, o ambiente fica redutor. Aumentam formas solúveis de Fe e Mn e pode ocorrer desnitrificação.',
            ],
            [
              'Histórico de resíduos ou contaminação',
              'Metais em excesso podem restringir raízes e competir com nutrientes. Teor total e forma disponível diferem.',
            ],
          ],
        )}
        <p>A matéria orgânica fornece nutrientes, aumenta a retenção de cátions e pode complexar metais. A mesma ligação pode aliviar toxidez ou diminuir a disponibilidade imediata de um micronutriente.</p>`,
      exemplo: [
        'Planta murcha no chão molhado',
        'Investigue condutividade elétrica, drenagem e raízes. Salinidade dificulta a entrada de água. Falta de oxigênio prejudica a respiração. Acrescentar fertilizante solúvel sem diagnóstico pode piorar a situação.',
      ],
      erros: [
        [
          'Solo salino é sempre sódico.',
          'Salinidade descreve sais solúveis. Sodicidade envolve a participação do Na no complexo de troca.',
        ],
        [
          'A concentração total revela o que a raiz absorve.',
          'Importam a espécie química livre, a reposição da solução e a capacidade de a raiz alcançá-la.',
        ],
      ],
    },
    {
      id: 'biologia',
      nav: 'Raízes, biologia e clima',
      titulo: 'Como a mesma cultivar responde a ambientes diferentes?',
      paginas: '17–21',
      chave:
        'Raízes finas, micorrizas, fixação biológica e adaptação ao clima afetam o aproveitamento dos nutrientes. Pragas e mato competem ou danificam o sistema.',
      texto: `
        <p>Uma cultivar com muitas raízes finas explora grande área por unidade de matéria seca. Pelos radiculares e fungos micorrízicos alcançam nutrientes pouco móveis, como P. Rizóbios compatíveis ajudam leguminosas a obter N do ar. A microbiota decompositora pode liberar ou imobilizar N.</p>
        <p><b>Luz</b> fornece energia à fotossíntese. Temperatura altera metabolismo, respiração e velocidade de desenvolvimento. Chuva, umidade do ar e vento mudam o consumo de água. A duração do dia influencia a passagem para a fase reprodutiva em espécies sensíveis.</p>
        <p>O manejo escolhe cultivar, época, população e cobertura. Plantas daninhas disputam água, luz e nutrientes. Doenças radiculares podem imitar fome de nutrientes. Em regiões tropicais, uma seca curta em fase crítica ou um solo muito ácido podem prevalecer sobre a abundância de luz.</p>`,
      exemplo: [
        'Amarelecimento e porte baixo',
        'Se começa nas folhas velhas, investigue N. Se começa nas jovens, considere S ou Fe conforme o desenho da clorose. Observe a distribuição na área, retire raízes, confira encharcamento, pragas e histórico. Compare amostras de solo e folhas de áreas sadias e afetadas.',
      ],
      erros: [
        [
          'Planta pequena e amarela confirma falta de N.',
          'A idade da folha e o padrão do amarelecimento ajudam a separar outras causas nutricionais e físicas.',
        ],
        [
          'Uma cultivar que produz mais com adubação alta sempre vence em solo pobre.',
          'A capacidade de explorar o perfil, tolerar Al e absorver em baixa concentração varia entre genótipos.',
        ],
      ],
    },
    {
      id: 'cinetica',
      nav: 'Cmin, Km e Imáx',
      titulo: 'Como ler uma curva de absorção?',
      paginas: '18–19 · Aula 04, pp. 53–61',
      chave:
        'Imáx é o teto de influxo. Cmin marca saldo zero. Km baixo costuma favorecer a absorção em solução diluída, comparando os outros parâmetros.',
      texto: `
        <p>A raiz tem transportadores de membrana em número finito. Quando aumenta a concentração externa C, a entrada cresce e se aproxima de um teto. Uma parte do nutriente também pode sair. Por isso a taxa líquida é a diferença entre entrada e saída.</p>
        ${tabela(
          ['Parâmetro', 'Leitura no gráfico'],
          [
            ['Imáx', 'Altura do patamar de influxo para a unidade de raiz e tempo adotada.'],
            ['Cmin', 'Concentração em que influxo e efluxo se compensam. A absorção líquida é zero.'],
            [
              'Km',
              'Na curva simples, concentração para metade do máximo. Na curva corrigida, representa a diferença C − Cmin para metade do máximo.',
            ],
          ],
        )}
        <p class="formula">I = Imáx × (C − Cmin) / (Km + C − Cmin)</p>
        ${curvaAbsorcao()}
        <p>Use essa expressão corrigida para C acima de Cmin. Com pouca oferta, Cmin baixo e maior razão Imáx/Km ajudam. Com oferta alta, Imáx pesa mais. Em ensaio de depleção, acompanha-se a queda da concentração ao longo do tempo para estimar os parâmetros.</p>`,
      exemplo: [
        'Metade do teto',
        'Se Imáx = 12, Km = 4 e Cmin = 1, em C = 5 a diferença útil vale 4. Então I = 12 × 4 ÷ 8 = 6. Em C = 1 o saldo é zero. As concentrações precisam usar a mesma unidade.',
      ],
      erros: [
        [
          'Cmin é a concentração de absorção máxima.',
          'Marca o limite de saldo zero. O máximo aparece no patamar de alta concentração.',
        ],
        [
          'Km maior indica maior afinidade.',
          'Mantidos os outros fatores, Km menor permite alcançar metade do teto com menos nutriente em solução.',
        ],
      ],
    },
  ],
  casos: [
    [
      'compactacao',
      'O que a compactação fez com a absorção dos quatro nutrientes?',
      'Na soja, do nível 0 ao 18, P caiu de 7,91 a 2,69 mg/vaso e K de 53,92 a 29,21. Ca e Mg também caíram. O nível 6 apresentou aumento inicial. Relacione o efeito intenso à restrição radicular, aeração, difusão de P e K e fluxo de água com Ca e Mg.',
      'Lista II · 1',
    ],
    [
      'biologia',
      'Qual diagnóstico propor para amarelecimento e porte reduzido?',
      'Investigue deficiência de N se a clorose for geral e começar em folhas basais. A falta de N limita clorofila e proteínas. Diferencie S, Fe, salinidade e problemas de raiz usando idade, distribuição e análises pareadas.',
      'Lista II · 2',
    ],
    [
      'fatores',
      'Que fatores governam crescimento e desenvolvimento?',
      'Combine potencial genético, condições físicas, químicas e biológicas, clima e manejo. Exemplifique uma interação, como compactação que reduz profundidade radicular e agrava o efeito da estiagem.',
      'Lista II · 3',
    ],
    [
      'cinetica',
      'Como definir Cmin, Km e Imáx?',
      'Marque saldo zero em Cmin, patamar em Imáx e meia altura para Km no modelo simples. Na fórmula corrigida a meia altura ocorre quando C = Cmin + Km. Relacione Km baixo ao desempenho sob baixa concentração.',
      'Lista II · 4',
    ],
    [
      'biologia',
      'O que controla a produtividade agrícola nos trópicos?',
      'Além de luz e temperatura, considere distribuição da chuva, armazenamento de água, acidez, oferta de P, manejo da MOS, genótipo, pragas e doenças. Dê um exemplo de fator que reduz a resposta à adubação.',
      'Lista II · 5',
    ],
  ],
}
