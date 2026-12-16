guia['solo-planta'] = {
  nome: 'Relação solo-planta',
  aula: '04',
  icone: 'molecula',
  autor: 'Roberto Ferreira Novais e Jaime Wilson Vargas de Mello',
  descricao:
    'Acompanhe o nutriente desde a superfície da argila até a raiz. Aprenda a desenhar Q e I e a justificar cada termo da lei de Fick.',
  alt: 'Raízes finas de uma plântula atravessam um corte de solo.',
  foco: 'A lei de Fick aparece nas páginas 4, 16 e 17 da Lista Completa. A figura de Q e I reaparece nas finais. Ao responder, escreva qual variável muda, em que sentido e qual é a consequência para a raiz.',
  secoes: [
    {
      id: 'fases',
      nav: 'Fases e minerais',
      titulo: 'Onde o nutriente fica antes de chegar à raiz?',
      paginas: '2–10',
      chave:
        'A fase sólida armazena, a solução transporta e os poros com ar permitem a respiração. A superfície dos coloides controla grande parte das trocas.',
      texto: `
        <p>O solo é um sistema de sólidos, líquido e gases. As partículas minerais e orgânicas formam a parte sólida. A água com íons dissolvidos forma a solução. O ar nos poros fornece oxigênio para as raízes. Uma raiz viva precisa de energia para absorver seletivamente os íons que chegam até ela.</p>
        ${fluxo(['solo', 'Coloides', 'Argila e húmus oferecem superfícies.'], ['gota', 'Solução', 'Íons se deslocam na água.'], ['raiz', 'Membrana', 'Transportadores controlam a entrada.'])}
        <p><b>Coloides</b> são partículas muito pequenas com grande área de superfície por unidade de massa. Partir um bloco em pedaços expõe faces antes escondidas. A mesma massa passa a interagir mais com a água.</p>
        ${tabela(
          ['Mineral ou grupo', 'Estrutura e consequência'],
          [
            [
              'Caulinita 1:1',
              'Uma lâmina tetraédrica e uma octaédrica. Menor expansão e CTC relativamente baixa.',
            ],
            [
              'Argilas 2:1',
              'Duas lâminas tetraédricas ao redor de uma octaédrica. Esmectitas podem expandir. Micas têm K nas entrecamadas.',
            ],
            [
              'Óxidos de Fe e Al',
              'Superfícies com grupos OH e cargas dependentes de pH. Retêm fosfato por ligações específicas.',
            ],
          ],
        )}`,
      exemplo: [
        'Dois solos com 40% de argila',
        'Se o primeiro for rico em esmectita e o outro em caulinita e óxidos, o primeiro pode reter mais cátions por troca e o segundo mais fosfato por adsorção específica. Teor e tipo de argila respondem a perguntas diferentes.',
      ],
      erros: [
        [
          'Argila é sempre um mineral de alta CTC.',
          'A fração argila reúne minerais diferentes, inclusive óxidos e caulinita de baixa CTC.',
        ],
        [
          'Transporte até a raiz e absorção pela raiz são o mesmo processo.',
          'O primeiro aproxima o nutriente. A absorção requer atravessar uma membrana e depende da fisiologia da planta.',
        ],
      ],
    },
    {
      id: 'cargas',
      nav: 'Cargas, CTC e adsorção',
      titulo: 'Por que o solo segura Ca e P de modos diferentes?',
      paginas: '10–23',
      chave:
        'CTC expressa capacidade de reter cátions por troca. CTA envolve ânions por troca. CMAP expressa o limite de adsorção de fósforo no ensaio.',
      texto: `
        <p>Uma <b>carga permanente</b> pode surgir quando um íon de menor carga positiva substitui outro na rede do mineral, como Mg²⁺ no lugar de Al³⁺. O déficit de uma carga positiva deixa um saldo negativo. A carga variável muda quando grupos de superfície ganham ou perdem H⁺.</p>
        ${linha('pH aumenta', 'Grupos perdem H⁺', 'Mais carga negativa', 'Maior CTC variável')}
        <p>Abaixo do ponto de carga zero de uma superfície variável, a carga líquida tende a ser positiva. Acima, negativa. No ponto zero, cargas opostas podem se compensar. Uma camada de íons de sinal contrário se concentra perto da superfície carregada, formando a dupla camada elétrica. Maior concentração de eletrólitos tende a comprimir a parte difusa.</p>
        ${tabela(
          ['Processo', 'Como ocorre'],
          [
            [
              'Troca de cátions',
              'Ca²⁺, Mg²⁺, K⁺ ou Al³⁺ são retidos por atração eletrostática em cargas negativas. A CTC mede carga, não número de partículas.',
            ],
            [
              'Troca de ânions',
              'Uma superfície positiva pode atrair ânions. A CTA depende do pH e da mineralogia.',
            ],
            [
              'Adsorção específica',
              'O fosfato pode substituir grupos da superfície e formar ligação direta com Fe ou Al. A CMAP descreve a capacidade máxima estimada para P.',
            ],
          ],
        )}
        <p>A seletividade também depende da carga, hidratação e concentração do íon. A eletroneutralidade vale em equivalentes de carga.</p>`,
      exemplo: [
        'Quanto K substitui um Ca?',
        'Um Ca²⁺ ocupa duas cargas negativas. Em uma troca ideal por K⁺, entram dois K⁺ para sair um Ca²⁺. Um mol de Ca²⁺ corresponde a dois mols de carga positiva.',
      ],
      erros: [
        [
          'A CMAP mede a quantidade de Ca trocável.',
          'Para cátions trocáveis use CTC. O P em CMAP indica fósforo.',
        ],
        [
          'No ponto de carga zero todas as cargas desapareceram.',
          'O saldo é zero. Sítios positivos e negativos ainda podem coexistir.',
        ],
      ],
    },
    {
      id: 'indices',
      nav: 'SB, t, T, V e m',
      titulo: 'Como resolver a parte de cargas de um laudo?',
      paginas: '18–22',
      chave:
        'Some bases em unidades de carga. A CTC efetiva t inclui Al trocável. A potencial T inclui H+Al. Calcule V com T e m com t.',
      texto: `
        <p>Converta todos os dados para <b>cmolc/dm³</b>. Para mmolc/dm³, divida por 10. Para K em mg/dm³, divida por aproximadamente 391. Verifique se a tabela inclui Na na soma das bases.</p>
        ${tabela(
          ['Índice', 'Conta', 'Interpretação'],
          [
            ['SB', 'Ca + Mg + K + Na, se previsto', 'Soma das bases trocáveis.'],
            ['t', 'SB + Al', 'CTC efetiva no pH atual.'],
            ['T', 'SB + (H+Al)', 'CTC potencial a pH 7.'],
            ['V%', '100 × SB / T', 'Porcentagem da CTC potencial ocupada por bases.'],
            ['m%', '100 × Al / t', 'Porcentagem da CTC efetiva ocupada por Al.'],
          ],
        )}
        <p>H+Al já representa a acidez potencial, incluindo a parcela trocável. Somar novamente Al aumentaria T artificialmente. V e m usam denominadores diferentes, portanto não precisam somar 100%.</p>`,
      exemplo: [
        'Faça sem decorar as letras',
        'Com Ca = 2, Mg = 0,8, K = 0,2, Na desprezível, Al = 1 e H+Al = 5, SB = 3. Então t = 4 e T = 8. V = 37,5% e m = 25%. A troca dos denominadores produziria números plausíveis, mas incorretos.',
      ],
      erros: [
        [
          'A saturação por Al vale 100 menos V.',
          'O complemento de V usa H+Al e T. Para m use apenas Al trocável e t.',
        ],
        [
          '78,2 mg/dm³ de K podem entrar na soma como 78,2.',
          'Depois de converter, entram como 0,20 cmolc/dm³. Misturar massa e carga invalida a soma.',
        ],
      ],
    },
    {
      id: 'reservas',
      nav: 'Q, I e poder tampão',
      titulo: 'Como desenhar a figura das duas reservas?',
      paginas: '24–36',
      chave:
        'I é a intensidade na solução. Q é a reserva lábil em equilíbrio rápido com I. O fator capacidade é ΔQ/ΔI. O tamanho máximo da caixa difere do conteúdo.',
      texto: `
        <p>Desenhe uma caixa maior para o sólido lábil e uma menor para a solução. Use duas setas entre elas. A planta consome da solução. A queda de I favorece dessorção, que repõe parte do que foi retirado. Quando se adiciona adubo solúvel, a seta pode inverter.</p>
        <figure class="figura">
          <figcaption>Como a solução repõe o que a raiz absorveu?</figcaption>
          <div class="reservas">
            <div>Reserva não lábil<small>Liberação lenta</small></div>
            <span>⇢</span>
            <div>Q · Sólido lábil<small>Reserva disponível para troca</small></div>
            <span>⇄</span>
            <div>I · Solução<small>Íons na água</small></div>
            <span>→</span>
            <div>Raiz<small>Absorção</small></div>
          </div>
          <p>Leia a seta dupla nos dois sentidos. Depois da absorção, parte do nutriente sai de Q para I. Depois da adubação solúvel, parte pode sair de I para Q.</p>
        </figure>
        <p><b>Fator intensidade</b> descreve concentração ou atividade na solução. <b>Quantidade</b> representa o estoque trocável ou lábil que conversa com essa solução no intervalo estudado. A reserva não lábil tem troca lenta. <b>Fator capacidade</b> ou poder tampão expressa quanto Q precisa variar para mudar I.</p>
        <p class="formula">FC = ΔQ / ΔI</p>
        <p>Em um gráfico com Q no eixo vertical e I no horizontal, uma inclinação maior indica maior tamponamento. Com os eixos trocados, a inclinação passa a representar o inverso. A CMAP indica um teto de retenção de P por adsorção e não informa quanto da reserva continua lábil.</p>`,
      exemplo: [
        'Mesma retirada, quedas diferentes',
        'Se Q cair 10 unidades e I cair 0,1 em A e 0,5 em B, o FC vale 100 em A e 20 em B. A resiste mais à mudança. Também exige mais adição para elevar I em igual valor, mantidas as condições.',
      ],
      erros: [
        [
          'O solo com o maior FC tem sempre maior I.',
          'O FC descreve variações. Um solo fortemente tamponado pode ter solução muito pobre.',
        ],
        [
          'A raiz absorve diretamente o estoque não lábil.',
          'Para contribuir no curto prazo, o nutriente tem de entrar em formas acessíveis e chegar à superfície absorvente.',
        ],
      ],
    },
    {
      id: 'atividade',
      nav: 'Concentração e atividade',
      titulo: 'Por que a mesma concentração de Al pode ter efeitos diferentes?',
      paginas: '26–33',
      chave:
        'Atividade química depende da concentração da espécie livre e do coeficiente de atividade. A força iônica pesa a carga ao quadrado e a complexação reduz a fração livre.',
      texto: `
        <p>Uma análise pode incluir íons livres e espécies associadas. Para avaliar o efeito do Al³⁺, interessa quanto está livre e como o ambiente iônico altera sua atuação. Representamos a atividade por <b>a = γ × concentração livre</b> na convenção de solução diluída.</p>
        <p class="formula">Força iônica = ½ Σ cᵢ zᵢ²</p>
        <p>Cada concentração molar entra multiplicada pelo quadrado da carga. Em soluções diluídas, o aumento da força iônica tende a reduzir o coeficiente de atividade dos íons, especialmente os de carga alta. Um sulfato pode ainda formar AlSO₄⁺, diminuindo o Al³⁺ livre.</p>
        <p>No exemplo da aula, uma concentração próxima de 1 mg/L de Al pode causar dano em meio distrófico, pobre em bases. Em meio eutrófico, com mais bases e outro ambiente iônico, o valor crítico pode ser <b>maior</b>, próximo de 2 mg/L. São números ilustrativos. A espécie vegetal e a composição da solução importam.</p>`,
      exemplo: [
        'Um sal com cálcio',
        'Em uma solução idealizada com 1 mmol/L de Ca²⁺ e 2 mmol/L de Cl⁻, a força iônica é ½ × (1 × 4 + 2 × 1) = 3 mmol/L. O cálcio entra com fator quatro por causa da carga ao quadrado.',
      ],
      erros: [
        [
          'O valor crítico de Al precisa ser menor em solo eutrófico.',
          'Na comparação da aula é maior. Mais Ca e menor atividade do Al livre podem reduzir o efeito de uma mesma concentração analítica.',
        ],
        [
          'Todo o Al medido está como Al³⁺ livre.',
          'Complexos orgânicos, espécies hidrolisadas e pares iônicos mudam a distribuição.',
        ],
      ],
    },
    {
      id: 'transporte',
      nav: 'Três vias de transporte',
      titulo: 'Como o nutriente chega à raiz?',
      paginas: '37–43',
      chave:
        'Fluxo de massa acompanha a água, difusão segue o gradiente e interceptação ocorre com o crescimento da raiz. Dê dois exemplos de cada.',
      texto: `
        ${tabela(
          ['Mecanismo', 'Quem se move?', 'Exemplos'],
          [
            [
              'Fluxo de massa',
              'Água vai em direção à raiz e leva solutos dissolvidos.',
              'NO₃⁻ e Ca²⁺. Também pode suprir Mg e sulfato.',
            ],
            [
              'Difusão',
              'O íon se desloca de maior para menor concentração após a retirada pela raiz.',
              'Fosfato e K⁺.',
            ],
            [
              'Interceptação radicular',
              'A raiz cresce e alcança novas superfícies e solução.',
              'Contato com Ca e P do novo volume explorado.',
            ],
          ],
        )}
        <p>No fluxo de massa, multiplique o volume de água absorvido pela concentração do nutriente. Se esse aporte for menor que a demanda, a concentração junto à raiz cai e a difusão ganha importância. Se houver mais chegada que consumo, pode ocorrer acúmulo junto à raiz.</p>
        <p>A interceptação direta costuma responder pela menor parcela. Ainda assim, raízes novas, pelos e micorrizas reduzem a distância de difusão, algo decisivo para P. Os exemplos não tornam os mecanismos exclusivos.</p>`,
      exemplo: [
        'A água dá conta?',
        'Se passam 10 L com 2 mg/L de nutriente, chegam 20 mg por fluxo de massa. Uma demanda de 35 mg deixa diferença de 15 mg a ser suprida por outros mecanismos ou pela ampliação da exploração.',
      ],
      erros: [
        [
          'Fluxo de massa exige grande gradiente de concentração do íon.',
          'Ele depende do movimento da água e da concentração transportada. Gradiente de concentração é o motor da difusão.',
        ],
        [
          'Interceptação é a principal fonte de P porque as raízes crescem.',
          'O contato direto contribui pouco. A exploração de novos volumes favorece principalmente a difusão a curta distância.',
        ],
      ],
    },
    {
      id: 'fick',
      nav: 'Lei de Fick',
      titulo: 'Como justificar a queda do fluxo de P?',
      paginas: '42–52 · Equações 4 e 5',
      chave:
        'Na expressão da aula, compactação intensa reduz f. Maior tamponamento reduz ΔI/ΔQ. Os dois efeitos reduzem D e o módulo de F, se os demais termos forem constantes.',
      texto: `
        <p class="formula">F = −D × A × ΔC/Δx</p>
        <p class="formula">D = D₁ × θ × f × ΔI/ΔQ</p>
        <p>A primeira equação calcula a taxa total que atravessa uma área. O sinal negativo aponta o transporte para concentrações menores. Para comparar o quanto chega, compare o módulo, ou seja, o tamanho do fluxo.</p>
        ${tabela(
          ['Termo', 'Interpretação prática'],
          [
            ['A', 'Área disponível. Mais contato efetivo aumenta a taxa total.'],
            [
              'ΔC/Δx',
              'Diferença de concentração dividida pela distância. Dobrar a distância com a mesma diferença reduz o gradiente à metade.',
            ],
            ['D₁', 'Difusividade do íon na água. Depende do íon e da temperatura.'],
            ['θ', 'Conteúdo volumétrico de água. A seca reduz a continuidade dos filmes de água.'],
            ['f', 'Fator de impedância na convenção da aula. Caminho mais difícil significa f menor.'],
            ['ΔI/ΔQ', 'Inverso do poder tampão. Se FC cresce, esse termo diminui.'],
          ],
        )}
        <h3>As duas justificativas que se repetem</h3>
        ${compararFluxos()}
        <p><b>Compactação intensa</b> diminui a continuidade dos caminhos úteis e o fator f. Além disso, pode reduzir a área explorada. <b>CMAP maior</b> costuma estar associada, nos solos comparados, a mais retenção e maior FC. Então ΔI/ΔQ diminui. Nas duas hipóteses, D cai e menos P chega à raiz para um mesmo gradiente.</p>
        <p>Por que isso não contradiz a reposição por Q? Um solo tamponado resiste à mudança de I, mas o suprimento por difusão também depende da mobilidade ao longo do percurso. Reposição local e velocidade de transporte são propriedades distintas.</p>`,
      exemplo: [
        'Duas mudanças ao mesmo tempo',
        'Se f cai de 0,8 para 0,4, D cai pela metade. Se o FC também dobra, o inverso cai pela metade novamente. Com os outros termos fixos, o fluxo passa a 25% do inicial. A queda é de 75%.',
      ],
      erros: [
        [
          'Compactar aumenta a impedância e por isso aumenta o fator multiplicativo f.',
          'Na notação do capítulo, o coeficiente f diminui quando o percurso efetivo piora.',
        ],
        [
          'A fórmula de D usa ΔQ/ΔI.',
          'Esse é o fator capacidade. Na segunda equação de Fick aparece o inverso.',
        ],
      ],
    },
    {
      id: 'absorcao',
      nav: 'Absorção e adaptação',
      titulo: 'Como uma planta explora um solo pobre?',
      paginas: '44–53, 53–65',
      chave:
        'Raízes, difusão e cinética atuam em série. Uma raiz eficiente pode ser limitada pela chegada de nutrientes. Plantas eficientes também produzem mais por unidade absorvida.',
      texto: `
        <p>Raízes finas e profundas exploram poros distintos. Pelos radiculares e micorrizas ampliam a superfície. Exsudatos podem modificar o pH da rizosfera ou complexar metais. A planta também pode remobilizar nutrientes das folhas antigas.</p>
        <p>Quando o nutriente chega, a absorção líquida depende de Imáx, Km e Cmin. Em baixa concentração, Cmin e Km baixos favorecem a aquisição, mantido o restante. Com muita oferta, a capacidade máxima ganha importância. Chame de <b>eficiência de utilização</b> a produção por unidade de nutriente absorvido.</p>
        <p>A idade das raízes altera sua atividade. Em população densa, as zonas de esgotamento podem se sobrepor. A localização do fertilizante, a água, o ânion acompanhante e as reações com o solo alteram o suprimento. Modelos mecanísticos combinam esses fatores. Uma análise de sensibilidade varia um de cada vez para identificar o limitante.</p>`,
      exemplo: [
        'Duas cultivares e o mesmo P',
        'Se A e B absorvem 10 kg de P/ha e produzem 4 e 5 t/ha, B produz 500 kg de grãos por kg de P absorvido contra 400 de A. B tem melhor utilização interna. Para afirmar melhor aquisição, compare o P absorvido sob a mesma oferta.',
      ],
      erros: [
        [
          'Basta elevar Imáx para resolver qualquer deficiência.',
          'Um transportador veloz ajuda pouco se o P não chega à raiz.',
        ],
        [
          'Toda argila de alta atividade fixa mais P.',
          'Alta atividade pode indicar CTC alta em minerais 2:1. Para P, óxidos de Fe e Al costumam oferecer mais sítios específicos.',
        ],
      ],
    },
  ],
  casos: [
    [
      'fick',
      'Explique o efeito da compactação e da CMAP sobre a difusão de P.',
      'Cite as duas equações. A compactação intensa reduz f. Maior CMAP, quando associada a maior FC, reduz ΔI/ΔQ. Ambos diminuem D, o módulo de F e o aporte de P à superfície da raiz, mantendo o restante constante.',
      'Lista IV · 1 e prova 2015.2, p. 16',
    ],
    [
      'fick',
      'Compare P em solo com argila 2:1 e em solo oxídico.',
      'Em condições semelhantes, óxidos tendem a adsorver mais P especificamente. Maior FC reduz ΔI/ΔQ e a difusão efetiva. A alta atividade de algumas argilas 2:1 se refere à troca de cátions e não prova maior retenção de fosfato.',
      'Lista IV · 2',
    ],
    [
      'transporte',
      'Quais são as três vias? Dê dois exemplos por via.',
      'Fluxo de massa leva nitrato e cálcio com a água. Difusão conduz P e K pelo gradiente. Interceptação é o contato da raiz que cresce com novo volume, incluindo Ca e P. O mesmo elemento pode chegar por mais de uma via.',
      'Lista IV · 3 e 1ª prova, p. 6',
    ],
    [
      'reservas',
      'Como explicar quantidade, intensidade e capacidade tampão?',
      'Desenhe Q ⇄ I → raiz. Q é reserva lábil e I representa o que está na solução. FC = ΔQ/ΔI expressa o tamponamento. Diferencie a reserva atual do teto de retenção chamado CMAP para P.',
      'Lista IV · 4 e final 2015.2, p. 18',
    ],
    [
      'fick',
      'Como o tráfego de implementos afeta o desenvolvimento?',
      'Aumenta a densidade, reduz macroporos, dificulta a aeração e a penetração das raízes. A menor exploração e o fluxo difusivo menor limitam a nutrição, mesmo com laudo químico adequado.',
      'Lista IV · 5',
    ],
    [
      'absorcao',
      'Que características buscar para um solo pobre?',
      'Raízes finas, profundas e ramificadas, associações micorrízicas, tolerância às restrições locais e absorção eficiente sob baixa concentração. Acrescente capacidade de produzir biomassa por unidade absorvida.',
      'Lista IV · 6',
    ],
    [
      'cargas',
      'O que representam as capacidades máximas na figura da Final?',
      'Para cátions como Ca e Mg, a CTC expressa retenção reversível em cargas negativas. Para P, CMAP indica o limite estimado de adsorção. Diferencie capacidade de ocupação e participação efetiva no estoque lábil.',
      'Final 2015.1 · 1',
    ],
    [
      'fick',
      'Quais fatores alteram o fluxo difusivo na lei de Fick?',
      'Mostre o sinal e explique área, gradiente, distância, difusividade em água, umidade, f e inverso do tamponamento. Conclua com uma aplicação, como seca ou compactação que reduz o aporte de P.',
      'Final 2015.1 · 2',
    ],
    [
      'fick',
      'A compactação prejudica menos o semiárido que o Cerrado?',
      'É uma hipótese condicionada aos solos comparados. Em solo menos intemperizado, menor retenção específica de P pode ajudar a manter o transporte. No Cerrado oxídico, a alta retenção se soma à queda de f. A falta de água no semiárido pode inverter a vantagem.',
      '2ª prova · p. 12, item 3',
    ],
  ],
}
