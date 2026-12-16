guia['fertilizantes'] = {
  nome: 'Fertilizantes',
  aula: '12',
  icone: 'camadas',
  autor: 'José Carlos Alcarde',
  descricao:
    'Leia os três números do rótulo, compare fontes e resolva uma mistura de uma tonelada conferindo cada nutriente e a massa total.',
  alt: 'Pá de madeira com grânulos de fertilizantes de diferentes tamanhos e cores.',
  foco: 'A Lista XII pede comparação entre orgânicos e minerais, a formulação 10–10–10 e a avaliação da liberação lenta. Na Lista 3, atenção a segregação, umidade relativa crítica e índice salino.',
  secoes: [
    {
      id: 'rotulo',
      nav: 'Rótulo e classificação',
      titulo: 'O que os três números garantem?',
      paginas: '2–10, 18–19',
      chave:
        'Os números da fórmula expressam porcentagens em massa de N, P₂O₅ equivalente e K₂O equivalente. Multiplique pela massa de produto para achar o aporte.',
      texto: `
        <p>Um fertilizante fornece nutrientes. O primeiro número é nitrogênio expresso em N. O segundo e o terceiro seguem a convenção de equivalentes em óxidos. As raízes absorvem formas como amônio, nitrato, fosfato e K⁺. O rótulo permite comparar produtos numa base comum.</p>
        <p class="formula">Quantidade do nutriente = produto × teor / 100</p>
        <p><b>Exemplo de conversão.</b> Para passar de P₂O₅ a P elementar, multiplique por 0,436. Para passar de K₂O a K, multiplique por 0,83. Faça a conversão apenas se a pergunta mudar a base.</p>
        ${tabela(
          ['Critério', 'Exemplos'],
          [
            ['Natureza', 'Mineral, orgânico e organomineral, conforme origem e composição.'],
            [
              'Nutriente fornecido',
              'Nitrogenado, fosfatado, potássico ou fonte de Ca, Mg, S e micronutrientes.',
            ],
            [
              'Constituição',
              'Uma fonte simples pode entregar mais de um nutriente. Misturas e compostos combinam nutrientes ou matérias-primas.',
            ],
            [
              'Estado físico',
              'Sólidos em pó ou grânulos, fluidos em solução ou suspensão e formas gasosas em sistemas próprios.',
            ],
          ],
        )}
        <p>Uma solução tem os componentes dissolvidos. Em uma suspensão há partículas dispersas que podem sedimentar. Isso muda as exigências de homogeneização e distribuição. Uma fórmula com os mesmos números pode resultar de matérias-primas diferentes e apresentar solubilidade e nutrientes secundários distintos.</p>`,
      exemplo: [
        'Um saco de 50 kg de 04–14–08',
        'O saco contém 2 kg de N, 7 kg de P₂O₅ e 4 kg de K₂O. Em base elementar, os 7 kg de P₂O₅ equivalem a cerca de 3,05 kg de P e os 4 de K₂O a 3,32 kg de K.',
      ],
      erros: [
        [
          'Uma fórmula 10–10–10 traz dez quilos de cada nutriente em qualquer saco.',
          'São 10% de cada garantia. Em 50 kg, são 5 kg por garantia.',
        ],
        [
          'O restante da massa é necessariamente enchimento inútil.',
          'Há átomos que fazem parte dos próprios sais, água, outros nutrientes e eventualmente material de enchimento.',
        ],
      ],
    },
    {
      id: 'origens',
      nav: 'Minerais, orgânicos e fontes',
      titulo: 'Como comparar produtos de origens diferentes?',
      paginas: '3–9, 18–23, 28–29',
      chave:
        'Compare o nutriente efetivamente aproveitável no mesmo período. Considere água, mineralização, nutrientes acompanhantes, frete e efeitos nas propriedades do solo.',
      texto: `
        <p>No <b>mineral</b>, a composição é mais previsível, mas a solubilidade varia. Um fosfato natural difere de um fosfato solúvel. No <b>orgânico</b>, a origem, o grau de decomposição e a umidade alteram o teor por tonelada. O <b>organomineral</b> combina componentes orgânicos e minerais.</p>
        ${tabela(
          ['Matéria-prima ou fonte', 'Pontos para a comparação'],
          [
            [
              'Amônia e derivados',
              'A síntese industrial de amônia dá origem a fontes como ureia, sulfato de amônio e fosfatos amoniacais. Avalie forma do N e risco de perda.',
            ],
            [
              'Rocha fosfatada',
              'O processamento com ácido sulfúrico produz superfosfato simples ou, em outra rota, ácido fosfórico e fosfogesso. Ácido fosfórico e rocha dão superfosfato triplo.',
            ],
            ['KCl e sulfato de K', 'Diferem em concentração, cloreto, S, custo e índice salino.'],
            [
              'Esterco, composto e resíduos',
              'Incluem carbono e diversos nutrientes. O N pode depender de mineralização. O K tende a sair mais prontamente.',
            ],
          ],
        )}
        <p>Um adubo orgânico pode melhorar a agregação e contribuir para a CTC. Calcule seu valor como fonte de nutrientes separadamente desses efeitos. Compare o custo entregue por kg aproveitável e verifique se, ao atender N, você não forneceu P em excesso.</p>`,
      exemplo: [
        'A umidade muda a conta',
        'Uma tonelada de composto com 40% de água contém 600 kg de matéria seca. Se há 2% de N na base seca, são 12 kg de N total. Se o exercício admite liberação de 30% no ciclo, conte 3,6 kg. Os 30% são uma hipótese do exercício.',
      ],
      erros: [
        [
          'É incorreto comparar fontes orgânicas e minerais.',
          'A comparação é possível em base equivalente de nutriente disponível, período e custo. Comparar apenas massa bruta induz erro.',
        ],
        [
          'Se o laudo informa 2% de N na matéria seca, uma tonelada úmida fornece 20 kg de N.',
          'Primeiro desconte a massa de água. Depois estime quanto do N ficará disponível no período.',
        ],
      ],
    },
    {
      id: 'fisica',
      nav: 'Grânulos e segregação',
      titulo: 'Por que uma boa fórmula pode ficar desigual?',
      paginas: '8–18',
      chave:
        'Grânulos com tamanhos, formas e densidades diferentes podem se separar no transporte e na aplicação. O teor médio do lote não garante uniformidade em cada ponto.',
      texto: `
        <p><b>Granulometria</b> descreve a distribuição por tamanho. Em uma mistura de grânulos, materiais distintos carregam nutrientes diferentes. Vibração, queda e movimento fazem os finos passarem pelos espaços entre os maiores. Em um distribuidor centrífugo as trajetórias também variam.</p>
        ${tabela(
          ['Tipo', 'Consequência prática'],
          [
            [
              'Mistura de grânulos',
              'Um grão pode carregar N e outro K. A separação física altera a proporção de nutrientes em cada faixa.',
            ],
            [
              'Mistura granulada ou grânulo composto',
              'Os nutrientes são incorporados juntos nos grânulos. Reduz-se a separação entre componentes, sem dispensar controle de distribuição.',
            ],
            [
              'Micronutriente em pó adicionado a grãos grandes',
              'A pequena dose e a diferença de tamanho ampliam o risco de concentração em poucos pontos.',
            ],
          ],
        )}
        <p>A dureza influencia quebra e geração de pó. Densidade aparente e fluidez afetam a regulagem volumétrica da máquina. Mais partículas finas ampliam superfície de contato e podem acelerar a dissolução de materiais pouco solúveis. Para uma fonte de P solúvel, ampliar demais o contato com o solo também pode aumentar retenção.</p>`,
      exemplo: [
        'Duas faixas com a mesma massa',
        'Uma faixa recebe excesso de K e outra recebe mais N. A média pode fechar o pedido do produtor. Cada planta, porém, depende do que encontra no volume radicular. Verifique granulometria, amostragem do lote e padrão de distribuição.',
      ],
      erros: [
        [
          'Mistura de grânulos elimina a segregação.',
          'Quando nutrientes ficam em partículas diferentes, a segregação pode separar também os nutrientes.',
        ],
        [
          'O aumento de um componente compensa a falta de outro na faixa.',
          'Cada nutriente tem função específica. Excesso de K não substitui o N faltante.',
        ],
      ],
    },
    {
      id: 'quimica',
      nav: 'Solubilidade e compatibilidade',
      titulo: 'O que acontece no depósito e depois da aplicação?',
      paginas: '18–26',
      chave:
        'URC baixa significa maior facilidade de absorver umidade. Salinidade, acidez, empedramento e incompatibilidade são propriedades diferentes.',
      texto: `
        <p>A <mark>umidade relativa crítica (URC)</mark> indica o limiar a partir do qual o produto tende a captar umidade do ar em dada temperatura. Uma mistura pode ter URC inferior à dos componentes. A água dissolve material na superfície e a recristalização cria pontes entre partículas, causando empedramento.</p>
        ${tabela(
          ['Propriedade', 'Risco ou decisão'],
          [
            ['Higroscopicidade', 'Facilidade de ganhar água. Pode prejudicar armazenamento e escoamento.'],
            [
              'Incompatibilidade física ou química',
              'Misturas podem umedecer, empedrar, perder nutrientes ou formar produtos pouco solúveis. Confira compatibilidade antes de formular.',
            ],
            [
              'Índice salino',
              'Expressa o efeito osmótico relativo. Sais concentrados perto da semente podem dificultar a absorção de água.',
            ],
            [
              'Poder acidificante',
              'Relaciona-se ao balanço de reações no solo. A nitrificação de fontes amoniacais libera H⁺.',
            ],
            [
              'Solubilidade',
              'O teor total pode superar a parte prontamente liberada. Para fosfatados confira água, citrato neutro de amônio mais água ou outro extrator especificado.',
            ],
          ],
        )}
        <p>Materiais alcalinos em contato com fontes amoniacais podem favorecer perdas de NH₃. Em solução concentrada, Ca e fosfato podem precipitar. Sob risco de salinização, compare sulfato de potássio e KCl na mesma dose de nutriente e considere a sensibilidade ao Cl.</p>`,
      exemplo: [
        'Dois produtos em ar com 70% de umidade',
        'À mesma temperatura, A tem URC 60% e B, 80%. O ar já ultrapassou o limiar de A, que tende a absorver água. B ainda está abaixo de seu limiar. A é o mais higroscópico nesse exemplo.',
      ],
      erros: [
        [
          'Quanto menor a URC, menor a higroscopicidade.',
          'O limiar mais baixo é atingido mais facilmente. A tendência é maior absorção de umidade.',
        ],
        [
          'Adubo de alto índice salino é sempre o que mais acidifica.',
          'O índice salino trata do efeito osmótico. O poder acidificante trata de produção e consumo de H⁺.',
        ],
      ],
    },
    {
      id: 'lenta',
      nav: 'Liberação e qualidade',
      titulo: 'Quando vale a pena liberar mais devagar?',
      paginas: '22–28 · Aula 07, pp. 47–56',
      chave:
        'O objetivo é sincronizar oferta e demanda. A liberação lenta pode reduzir perdas, mas custa mais e pode ficar adiantada ou atrasada em relação à cultura.',
      texto: `
        <p>Um produto de dissolução lenta ou revestido limita a velocidade de saída do nutriente. Material do revestimento, espessura, temperatura e umidade influenciam a entrega. Um fertilizante estabilizado age de outra forma. Um inibidor de urease retarda a hidrólise da ureia. Um inibidor de nitrificação retarda a formação de nitrato.</p>
        ${tabela(
          ['Vantagem possível', 'Limite a mencionar'],
          [
            [
              'Menos nutriente sujeito à lixiviação de uma vez',
              'Em solo arenoso pode ser útil, mas a liberação precisa coincidir com a demanda.',
            ],
            [
              'Menos aplicações',
              'O preço por kg de nutriente costuma ser maior e o ganho precisa pagar o custo.',
            ],
            [
              'Menor pico de concentração salina',
              'Uma cultura de demanda inicial intensa pode sofrer se a entrega atrasar.',
            ],
          ],
        )}
        <h3>Controle de qualidade</h3>
        <p>Confira procedência, garantias, lote, integridade física e uniformidade. A amostra para conferência deve representar várias partes do lote. Granulometria e composição são verificações diferentes. Fontes alternativas também exigem controle de contaminantes, especialmente quando se trata de culturas destinadas ao consumo direto.</p>`,
      exemplo: [
        'Duas opções com o mesmo teor de N',
        'Em areia sob chuvas frequentes, compare produto revestido com uma fonte convencional parcelada. Considere o custo das entradas no campo e o risco de o N chegar fora da época. Menor perda é uma hipótese a verificar no sistema.',
      ],
      erros: [
        [
          'Liberação controlada e inibidor de urease são o mesmo mecanismo.',
          'O revestimento controla a saída física. O inibidor interfere em uma transformação química mediada por enzima.',
        ],
        [
          'A preocupação com contaminantes é menor em hortaliças.',
          'A aula destaca a atenção a produtos consumidos diretamente. A origem do material e a análise de qualidade importam.',
        ],
      ],
    },
    {
      id: 'mistura',
      nav: 'Conta do 10–10–10',
      titulo: 'Como fechar exatamente uma tonelada?',
      paginas: '30–31 · Lista XII, item 2',
      chave:
        'A base de 500 kg de 04–14–08 já entrega 20, 70 e 40 kg. Faltam 80 de N, 30 de P₂O₅ e 60 de K₂O. O balanço final exige 72,22 kg sem aporte adicional de NPK.',
      texto: `
        <p>A questão dá uma base pronta e especifica o teor de cada fonte. Comece pelo que precisa haver nos 1.000 kg finais. Use sempre a mesma ordem das três colunas.</p>
        ${tabela(
          ['Etapa em kg', 'N', 'P₂O₅', 'K₂O'],
          [
            ['Meta de 1.000 kg × 10%', '100', '100', '100'],
            ['Aporte de 500 kg de 04–14–08', '20', '70', '40'],
            ['Déficit', '80', '30', '60'],
          ],
        )}
        <p class="formula">Massa da fonte = déficit ÷ fração do nutriente</p>
        ${tabela(
          ['Componente', 'Conta', 'Massa em kg'],
          [
            ['04–14–08', 'Dado do exercício', '500,00'],
            ['Ureia 45%', '80 ÷ 0,45', '177,78'],
            ['Superfosfato simples 20%', '30 ÷ 0,20', '150,00'],
            ['KCl 60%', '60 ÷ 0,60', '100,00'],
            ['Subtotal', 'Soma das fontes', '927,78'],
            ['Enchimento compatível sem NPK', '1.000 − 927,78', '72,22'],
            ['Total', 'Soma final', '1.000,00'],
          ],
        )}
        <p>O termo <b>enchimento</b> é uma conclusão do balanço. Se o enunciado proibir qualquer quinto material, não há solução exata com as quatro massas e garantias dadas. Acrescentar mais de uma fonte para fechar o peso ultrapassa pelo menos uma das metas.</p>
        <h3>Se a massa calculada ultrapassar uma tonelada</h3>
        <p>Não existe enchimento negativo. Reavalie o uso de uma fonte mais concentrada ou a fórmula pedida. Quando uma fonte fornece dois nutrientes, desconte os dois antes de calcular as demais.</p>`,
      exemplo: [
        'A conferência que rende o último ponto',
        '20 + 177,78 × 0,45 ≈ 100 kg de N. Para P₂O₅, 70 + 150 × 0,20 = 100. Para K₂O, 40 + 100 × 0,60 = 100. Sem completar o peso, 100 ÷ 927,78 × 100 ≈ 10,78% de cada garantia.',
      ],
      erros: [
        [
          'A ureia precisa fornecer todos os 100 kg de N.',
          'A fórmula inicial já entregou 20. Calcule o complemento com 80 kg.',
        ],
        [
          'Basta misturar os quatro fertilizantes nas massas calculadas e chamar de 10–10–10.',
          'As garantias são percentuais. Sem os 72,22 kg adicionais há apenas 927,78 kg, com cerca de 10,78% de cada nutriente.',
        ],
      ],
    },
  ],
  casos: [
    [
      'origens',
      'É incorreto comparar fertilizante orgânico e mineral como fonte nutricional?',
      'A frase é ampla demais. Compare por kg de nutriente efetivamente fornecido no mesmo período. Corrija a umidade, considere mineralização, solubilidade e custos, além dos benefícios da matéria orgânica que não cabem na comparação de NPK.',
      'Lista XII · 1',
    ],
    [
      'mistura',
      'Como preparar 1 t de 10–10–10 a partir de 500 kg de 04–14–08 e das fontes indicadas?',
      'A base fornece 20, 70 e 40 kg. Para completar, calcule 177,78 kg de ureia a 45%, 150 kg de superfosfato simples a 20% e 100 kg de KCl a 60%. O subtotal é 927,78 kg. São necessários 72,22 kg de enchimento sem NPK. Mostre a condição de viabilidade e confira as três garantias.',
      'Lista XII · 2',
    ],
    [
      'lenta',
      'Qual o ponto positivo, o negativo e o solo de maior interesse para liberação lenta?',
      'Pode sincronizar oferta e absorção e reduzir lixiviação e aplicações. Custa mais e depende do ambiente para liberar na hora certa. Solos arenosos com pouca retenção e muita drenagem são um cenário de interesse, especialmente para N.',
      'Lista XII · 3',
    ],
    [
      'quimica',
      'O produto com menor URC absorve menos água? E qual a relação com empedramento?',
      'Menor URC significa maior suscetibilidade. Após umedecimento e secagem, pontes cristalinas entre partículas podem formar torrões e alterar a distribuição pela máquina.',
      'Treino baseado na Lista 3',
    ],
    [
      'mistura',
      'Como fechar 333,33 kg com ureia a 45% e sulfato de amônio a 20%, fornecendo 120 kg de N?',
      'Chame as massas de x e y. Use x + y = 333,33 e 0,45x + 0,20y = 120. Substituindo y, resulta x ≈ 213,34 kg de ureia e y ≈ 119,99 kg de sulfato. São os teores deste exemplo, que podem diferir dos de outra tabela.',
      'Exercício da Aula 12 · p. 31',
    ],
  ],
}
