guia['acidez'] = {
  nome: 'Acidez e calagem',
  aula: '05',
  icone: 'cristal',
  autor: 'Djalma Martinhão Gomes de Sousa e colaboradores',
  descricao:
    'Entenda de onde vêm os H⁺, por que o alumínio prejudica as raízes e como passar da análise de solo à quantidade de calcário.',
  alt: 'Calcário agrícola em pó junto a fragmentos de rocha calcária.',
  foco: 'A tolerância ao Al foi cobrada na primeira prova e na Final 2015.1. Na lista, a questão da soja e da cana pede informações para testar hipóteses. Um resultado de produção sozinho não determina a causa.',
  secoes: [
    {
      id: 'origem-acida',
      nav: 'Origem da acidez',
      titulo: 'Como um solo se torna ácido?',
      paginas: '2–10',
      chave:
        'O pH cai quando aumenta a atividade de H⁺. A perda de bases, a hidrólise do Al, a nitrificação e a exportação de cátions ajudam a manter a acidez.',
      texto: `
        <p>Um ácido pode doar um próton H⁺ e uma base pode recebê-lo. O <mark>pH</mark> é o logaritmo negativo da atividade de H⁺. Quando o pH cai de 6 para 5, essa atividade fica dez vezes maior. Isso ainda não informa quanto calcário será necessário.</p>
        <p>Em solos sujeitos a chuva e intemperismo prolongados, Ca²⁺, Mg²⁺ e K⁺ deixam o perfil acompanhando ânions. Com reposição insuficiente, cai a participação das bases no complexo de troca. Espécies de Al tendem a ganhar importância.</p>
        <p class="formula">Al³⁺ + 3 H₂O ⇌ Al(OH)₃ + 3 H⁺</p>
        <p>A hidrólise do alumínio acontece em etapas. A equação mostra o saldo até o hidróxido. Para cada mol de Al³⁺ que completa o processo, aparecem <b>três mols de H⁺</b>. A reserva de Al pode assim repor parte da acidez quando H⁺ é consumido.</p>
        ${tabela(
          ['Outra fonte', 'O que ocorre'],
          [
            [
              'Respiração e decomposição',
              'CO₂ dissolvido forma ácido carbônico. Grupos orgânicos também podem doar H⁺.',
            ],
            [
              'Adubação amoniacal',
              'A nitrificação de um NH₄⁺ até NO₃⁻ libera dois H⁺. A hidrólise da ureia compensa parte desse saldo.',
            ],
            [
              'Raízes e colheita',
              'Absorver mais cátions que ânions favorece liberação de H⁺. Retirar a colheita reduz o retorno das bases.',
            ],
          ],
        )}`,
      exemplo: [
        'Duas reações, dois números',
        'Na comparação da prova, 2 mol de Al³⁺ em hidrólise completa liberam 6 mol de H⁺. Já a nitrificação de 2 mol de NH₄⁺ produz 4 mol de H⁺. Observe qual espécie está reagindo.',
      ],
      erros: [
        [
          'A hidrólise completa de um Al³⁺ produz dois H⁺.',
          'O saldo até Al(OH)₃ é três. Dois é o valor por NH₄⁺ nitrificado.',
        ],
        [
          'O nitrato é a forma de N que precisa ser nitrificada e acidifica.',
          'O substrato inicial é o N amoniacal. O nitrato é produto da nitrificação.',
        ],
      ],
    },
    {
      id: 'tipos',
      nav: 'Ativa, trocável e potencial',
      titulo: 'O que o pH não consegue mostrar sozinho?',
      paginas: '10–17',
      chave:
        'Acidez ativa está na solução. A trocável é extraída por sal neutro e envolve sobretudo Al. A potencial H+Al inclui a trocável e a reserva neutralizável até o pH de referência.',
      texto: `
        <p>Imagine retirar H⁺ da solução. O sólido pode liberar mais H⁺ e Al. Dois solos inicialmente no mesmo pH podem exigir quantidades distintas de base para atingir o mesmo alvo.</p>
        ${tabela(
          ['Medida', 'O que representa', 'Como aparece no laudo'],
          [
            [
              'Ativa',
              'Intensidade da acidez na solução.',
              'pH em água ou em solução salina. Identifique o método.',
            ],
            [
              'Trocável',
              'Íons ácidos retidos por forças eletrostáticas, principalmente Al³⁺.',
              'Al extraído normalmente com KCl 1 mol/L.',
            ],
            [
              'Não trocável',
              'Acidez de grupos que liberam H⁺ ao elevar o pH e outras formas neutralizáveis.',
              'Parte da reserva de acidez.',
            ],
            [
              'Potencial',
              'Soma das parcelas trocável e não trocável até o pH de referência.',
              'H+Al por solução tamponada ou estimativa calibrada, como a feita com SMP.',
            ],
          ],
        )}
        <p>O pH medido em CaCl₂ pode diferir do pH em água porque o sal modifica a força iônica e a troca nas superfícies. Compare com classes do mesmo método. O <b>poder tampão</b> depende da quantidade e natureza da argila e da matéria orgânica.</p>`,
      exemplo: [
        'Dois solos com pH 5',
        'Se A tem pouca argila e pouco húmus e B tem muita superfície reativa, a mesma dose pode elevar demais o pH de A e pouco o de B. Compare H+Al, T e a resposta à incubação.',
      ],
      erros: [
        [
          'H+Al é toda a quantidade de H⁺ livre na solução.',
          'O laudo inclui uma reserva neutralizável. Quem indica a acidez ativa é o pH.',
        ],
        [
          'Somar Al ao H+Al melhora a estimativa da CTC potencial.',
          'Faria dupla contagem da acidez trocável. Para T, some SB e H+Al.',
        ],
      ],
    },
    {
      id: 'aluminio',
      nav: 'Toxidez e tolerância ao Al',
      titulo: 'O que o Al faz na ponta da raiz?',
      paginas: '17–25, 59–62 · Lista, pp. 6 e 17',
      chave:
        'Al livre restringe alongamento radicular. Plantas tolerantes podem excluir o Al da raiz, complexá-lo ou limitar seu transporte e manter raízes absorventes.',
      texto: `
        <p>O primeiro órgão a investigar é a raiz. O Al reativo interfere na divisão e no alongamento celular dos ápices. As raízes podem ficar curtas, espessas, com poucas ramificações finas e pontas danificadas. A planta explora menos volume e sofre mais nos veranicos.</p>
        ${linha('Al ativo no ápice', 'Menor alongamento', 'Menos água e nutrientes', 'Menor produção')}
        ${tabela(
          ['Estratégia', 'Como protege'],
          [
            [
              'Exclusão por exsudatos',
              'Malato, citrato ou outros ânions orgânicos complexam Al na rizosfera e reduzem o Al livre.',
            ],
            [
              'Mudança do pH perto da raiz',
              'Em certas espécies, elevação local do pH favorece formas hidrolisadas e precipitação de Al(OH)₃.',
            ],
            [
              'Tolerância interna',
              'Complexação, isolamento em compartimentos celulares e controle de transporte reduzem o contato com alvos sensíveis.',
            ],
            [
              'Manutenção da aquisição',
              'Formação de novas raízes e capacidade de sustentar absorção de Ca e P reduzem o impacto nutricional.',
            ],
          ],
        )}
        <p>O termo <b>rizosfera</b> designa o solo influenciado pela raiz. Observe a diferença entre impedir que Al entre e tolerar o que já entrou. Além de Al, solo ácido pode ter Mn em excesso e oferta insuficiente de Ca, Mg, P ou Mo.</p>`,
      exemplo: [
        'Eucalipto crescendo em solo ácido',
        'Uma espécie tolerante pode manter raízes funcionais apesar do Al. Mesmo assim, a produção de madeira e casca pode demandar muito Ca. Investigue a necessidade nutricional separadamente da tolerância à toxidez.',
      ],
      erros: [
        [
          'Uma planta tolerante ao Al dispensa cálcio.',
          'Tolerar Al e exigir Ca são propriedades distintas. Ca participa de paredes e membranas e precisa chegar às regiões de crescimento.',
        ],
        [
          'O Al precipita porque a raiz acrescenta mais H⁺.',
          'A elevação local do pH favorece o hidróxido. Mais acidez tende a conservar Al solúvel.',
        ],
      ],
    },
    {
      id: 'reacao',
      nav: 'Como age o calcário',
      titulo: 'Quem neutraliza a acidez do solo?',
      paginas: '25–29, 38–44',
      chave:
        'Carbonatos consomem acidez, Ca e Mg ocupam o complexo de troca e o aumento do pH reduz a atividade do Al. A distribuição determina o volume corrigido.',
      texto: `
        <p>O calcário contém carbonatos de Ca e, em proporções variáveis, de Mg. Na presença de água e acidez, o carbonato recebe prótons. Uma forma de escrever o saldo é esta.</p>
        <p class="formula">CaCO₃ + 2 H⁺ → Ca²⁺ + CO₂ + H₂O</p>
        <p>O Ca²⁺ liberado participa da troca. À medida que o pH sobe, o Al³⁺ perde solubilidade e precipita como hidróxido. Grupos de carga variável podem liberar H⁺ e adquirir cargas negativas. A CTC efetiva e a saturação por bases podem aumentar.</p>
        <p>A menor atividade de Al favorece raízes e a atividade biológica. A disponibilidade de P pode melhorar, embora dependa da mineralogia e do Ca. Mo costuma ficar mais disponível. Se o pH subir demais, Zn, Mn, Fe e Cu podem ficar menos disponíveis.</p>
        <h3>Por que incorporar?</h3>
        <p>O calcário é pouco solúvel e reage principalmente perto de onde foi colocado. Na implantação convencional, distribuição uniforme e incorporação no volume previsto, com umidade e antecedência, ampliam o contato. Em plantio direto estabelecido, avalia-se aplicação superficial com critérios próprios e acompanhamento por camada.</p>`,
      exemplo: [
        'Calcário e gesso fornecem Ca. Dá no mesmo?',
        'O carbonato consome H⁺. O sulfato do gesso favorece o transporte de Ca e alterações na atividade do Al em profundidade. Fornecer o mesmo cátion não dá aos dois produtos igual poder de neutralização.',
      ],
      erros: [
        [
          'O Ca²⁺ sozinho neutraliza diretamente os prótons.',
          'A parte básica do corretivo consome acidez. Ca e Mg ocupam sítios de troca e suprem a planta.',
        ],
        [
          'Incorpora-se o calcário porque ele se desloca muito facilmente.',
          'A baixa mobilidade é justamente uma razão para misturá-lo ao volume a corrigir quando o sistema permite.',
        ],
      ],
    },
    {
      id: 'prnt',
      nav: 'PN, reatividade e PRNT',
      titulo: 'Como avaliar a qualidade do calcário?',
      paginas: '39–44 · Quadros 12 a 14',
      chave:
        'PN mede potencial químico e RE ou ER estima a reação no prazo considerado. PRNT = PN × RE / 100. Compare também MgO, custo entregue e distribuição.',
      texto: `
        <p>O <b>poder de neutralização (PN)</b> compara a capacidade química ao CaCO₃ puro, referência 100. A <b>reatividade (RE)</b>, também chamada eficiência relativa (ER), pondera a granulometria. Partículas menores expõem mais superfície por unidade de massa.</p>
        ${tabela(
          ['Diâmetro no esquema da aula', 'Eficiência usada no cálculo'],
          [
            ['Acima de 2 mm', '0%'],
            ['0,84 a 2 mm', '20%'],
            ['0,30 a 0,84 mm', '60%'],
            ['Abaixo de 0,30 mm', '100%'],
          ],
        )}
        <p class="formula">PRNT (%) = PN (%) × RE (%) ÷ 100</p>
        <p>A classificação por <b>MgO</b> é outro eixo. Calcítico tem menos de 5%, magnesiano de 5 a 12% e dolomítico acima de 12%, na convenção da aula. Para a questão de limites, o material apresenta PN mínimo de 67% para calcário e grupos de PRNT a partir de 45%. Esses números descrevem o material estudado.</p>
        <p>Um bom corretivo combina capacidade química, velocidade adequada, composição coerente com o laudo, uniformidade e custo por unidade efetiva. Frações mais grossas podem reagir depois do período usado no índice.</p>`,
      exemplo: [
        'A amostra do Quadro 14',
        'Dos 200 g, há 5, 25, 50 e 120 g nas classes da mais grossa à mais fina. RE = (5×0 + 25×20 + 50×60 + 120×100) ÷ 200 = 77,5%. Com PN 96%, o PRNT é 74,4%. Para comparar preços por tonelada equivalente, divida o preço entregue por 0,744.',
      ],
      erros: [
        [
          'PRNT alto indica que o calcário é dolomítico.',
          'PRNT se refere à neutralização no prazo previsto. Dolomítico depende de MgO.',
        ],
        [
          'Os valores de referência são PN 45 e PRNT 67.',
          'A troca explorada no material é entre PN 67% e início dos grupos de PRNT em 45%.',
        ],
      ],
    },
    {
      id: 'nc',
      nav: 'Necessidade de calagem',
      titulo: 'Como escolher o método de cálculo?',
      paginas: '29–38 · Quadro 9',
      chave:
        'O método V% usa T e a meta da cultura. O de Al, Ca e Mg considera tolerância, tamponamento e demanda de bases. Use a calibração da região e não some métodos.',
      texto: `
        <p>A <b>necessidade de calagem (NC)</b> representa a dose equivalente de CaCO₃ de referência, usualmente para 0–20 cm em área total. Antes de calcular, confira unidades, cultura e método pedido.</p>
        ${tabela(
          ['Método', 'Vantagem e limite'],
          [
            [
              'Curva de incubação',
              'Doses crescentes e pH de equilíbrio mostram diretamente o tamponamento. Demora e exige espaço.',
            ],
            [
              'Neutralização do Al',
              'É simples, mas pode ignorar acidez de reserva, Mn e necessidade de Ca e Mg.',
            ],
            [
              'Tampão SMP',
              'A queda do pH da solução tampão estima acidez e necessidade por tabelas. Requer calibração para os solos e o alvo.',
            ],
            [
              'pH e matéria orgânica',
              'Usa relação empírica. Pode errar se a mineralogia e a contribuição da argila diferirem das condições de ajuste.',
            ],
            [
              'Al, Ca e Mg',
              'Busca controlar Al e garantir bases. Depende dos parâmetros da cultura e da capacidade tampão.',
            ],
            [
              'Saturação por bases',
              'Usa meta V e T. Solos com mesmo V podem ter diferentes teores absolutos e relação entre pH e V.',
            ],
          ],
        )}
        <h3>Método da saturação por bases</h3>
        <p class="formula">NC = T × (V desejado − V atual) ÷ 100</p>
        <p>T é SB + (H+Al). V atual = 100 × SB/T. Se a meta já foi atingida, o método não gera dose negativa. Confira separadamente o teor de Mg.</p>
        <h3>Método de Minas na aula</h3>
        <p class="formula">NC = Y × [Al − mt × t/100] + [X − (Ca + Mg)]</p>
        <p>Y representa o tamponamento, mt é a porcentagem de saturação por Al tolerada, t é a CTC efetiva e X é a exigência de Ca + Mg. Na aplicação didática, zere cada déficit negativo antes de somar. A expressão usa <b>t</b> no termo de tolerância e <b>T</b> no método anterior.</p>`,
      exemplo: [
        'Faça a conta por parcelas',
        'Com Y = 2, Al = 1, t = 3, mt = 20%, X = 2 e Ca + Mg = 1,5, o Al tolerado é 0,6. O primeiro termo vale 2 × 0,4 = 0,8. O segundo vale 0,5. NC = 1,3 t/ha na referência adotada.',
      ],
      erros: [
        [
          'Basta medir pH para calcular uma dose universal.',
          'Solos com o mesmo pH podem ter tamponamento muito diferente. A meta também varia por cultura.',
        ],
        [
          'Como os métodos são diferentes, somam-se as doses calculadas.',
          'São estimativas alternativas. Escolha o método calibrado solicitado e interprete suas limitações.',
        ],
      ],
    },
    {
      id: 'dose',
      nav: 'Quantidade e aplicação',
      titulo: 'Como transformar NC em produto comercial?',
      paginas: '37–38, 44–49 · Lista, pp. 5 e 18',
      chave:
        'Ajuste a dose ao PRNT, à fração da superfície e à profundidade. Filler reage depressa em pouco volume. Supercalagem pode induzir deficiência de micronutrientes.',
      texto: `
        <p class="formula">QC = NC × 100/PRNT × área tratada/100 × profundidade/20</p>
        <p>Na fórmula, informe a porcentagem da superfície tratada, a profundidade em centímetros e o PRNT em porcentagem. QC é a quantidade por hectare da área total para o volume especificado. A correção proporcional supõe características semelhantes no volume tratado. Não transfira a conta mecanicamente para camadas com outro laudo.</p>
        <p><b>Supercalagem</b> ocorre quando se corrige além da necessidade, inclusive em uma faixa localizada. Pode reduzir disponibilidade de Zn, Mn, Fe, Cu e B e favorecer desequilíbrios. O risco é maior quando há pouco tamponamento.</p>
        ${tabela(
          ['Dados da Final 2015.2', 'Fazenda A', 'Fazenda B'],
          [
            ['Filler no sulco, 300 kg/ha', '1.216 kg/ha', '2.490 kg/ha'],
            ['Calcário incorporado, 4 t/ha', '2.532 kg/ha', '1.125 kg/ha'],
          ],
        )}
        <p>A respondeu melhor à correção de volume maior. Investigue acidez de reserva e tamponamento altos. B pode ter baixa necessidade, com risco de excesso na dose maior. Compare pH, T, V, argila, matéria orgânica e teores foliares. Os dados mudam dose, localização e reatividade simultaneamente.</p>`,
      exemplo: [
        'Do laudo ao caminhão',
        'T = 8, V atual = 30% e meta = 60%. NC = 8 × 30/100 = 2,4 t/ha. Com PRNT de 80%, em área total e 20 cm, QC = 2,4 ÷ 0,80 = 3 t/ha. Para 12 ha são 36 t de produto.',
      ],
      erros: [
        [
          'Um produto com PRNT de 80% pede multiplicar a necessidade por 0,8.',
          'Divida por 0,8. Uma tonelada do produto equivale a 0,8 t da referência no período considerado.',
        ],
        [
          'Um filler muito fino corrige o perfil inteiro com qualquer dose pequena.',
          'A finura acelera a reação. A massa aplicada e a localização ainda limitam quanto solo será tratado.',
        ],
      ],
    },
  ],
  casos: [
    [
      'dose',
      'A soja passou de 1.632 a 2.455 kg/ha, mas a cana caiu de 72 a 49 t/ha. O que investigar?',
      'Compare dentro de cada linha. A soja cresceu cerca de 50% e a cana caiu 32%. Solicite pH, V, m, Ca, Mg, micronutrientes, textura, histórico, cultivar, dose, PRNT e incorporação. Maior resposta da soja e excesso para a cana são hipóteses. A tabela mostra diferença, mas não isola o mecanismo.',
      'Lista V · 2',
    ],
    [
      'origem-acida',
      'De onde vem a acidez dos solos do Cerrado?',
      'Relacione intemperismo intenso e saída de bases à participação do Al. Mostre a hidrólise com três H⁺ e acrescente grupos ácidos da matéria orgânica, nitrificação e exportação nas colheitas.',
      'Lista V · 3',
    ],
    [
      'aluminio',
      'O que observar em plantas expostas a Al alto?',
      'Ápices danificados, raízes curtas e espessas, pouca exploração e maior sensibilidade à seca. A absorção de nutrientes como Ca e P pode cair e limitar o crescimento aéreo.',
      'Lista V · 4',
    ],
    [
      'origem-acida',
      'Qual é a origem química da acidez?',
      'É a presença e reposição de prótons por processos como dissociação de ácidos, hidrólise de Al e nitrificação. A lixiviação de bases favorece a persistência da condição ácida.',
      'Lista V · 5',
    ],
    [
      'aluminio',
      'Por que um solo ácido restringe a planta?',
      'Separe causas químicas da acidez e consequências. Al e Mn podem atingir formas tóxicas, Ca e Mg podem faltar e P ficar pouco acessível. A raiz danificada agrava as limitações de água e nutrição.',
      'Lista V · 6',
    ],
    [
      'reacao',
      'Qual a finalidade da calagem?',
      'Neutralizar acidez no volume explorado, diminuir a toxidez de Al e suprir Ca e, conforme o produto, Mg. A meta é uma condição adequada à cultura, sem obrigação de chegar a pH 7.',
      'Lista V · 7',
    ],
    [
      'dose',
      'Quando ocorre supercalagem?',
      'Quando a dose ultrapassa a necessidade do solo e da cultura. Elevação excessiva do pH pode induzir deficiências de micronutrientes. Verifique tamponamento e a concentração em faixas.',
      'Lista V · 8',
    ],
    [
      'aluminio',
      'Por que algumas plantas toleram a toxidez de Al?',
      'Explique exclusão por exsudação de ácidos orgânicos e modificação do pH na rizosfera. Acrescente complexação interna, compartimentalização e manutenção de raízes finas. Ligue cada mecanismo à redução do dano pelo Al livre.',
      'Lista V · 9, 1ª prova e Final 2015.1',
    ],
    [
      'prnt',
      'O que caracteriza um bom calcário?',
      'Apresente PN, reatividade pela finura, PRNT, teores de Ca e Mg, uniformidade e custo por unidade efetiva. Fundamente a opção pelo dolomítico quando a análise aponta falta de Mg e necessidade de correção.',
      'Lista V · 10',
    ],
    [
      'nc',
      'Quais são os limites dos métodos de NC?',
      'Incubação é lenta. Al sozinho pode deixar falta de bases. SMP e pH com matéria orgânica exigem ajuste regional. Al com Ca e Mg depende de parâmetros da cultura e do solo. V depende de T e da meta e não garante Mg adequado.',
      'Lista V · 11',
    ],
    [
      'dose',
      'Como interpretar as duas fazendas com filler e calcário incorporado?',
      'A produziu mais com 4 t/ha incorporadas e B com 300 kg/ha no sulco. Investigue maior tamponamento e acidez na primeira e menor necessidade ou supercalagem na segunda. Não deduza textura com certeza só da produtividade.',
      'Final 2015.2 · 4',
    ],
  ],
}
