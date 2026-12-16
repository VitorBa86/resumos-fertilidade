guia['potassio'] = {
  nome: 'Potássio',
  aula: '09',
  icone: 'cristal',
  autor: 'Paulo Roberto Ernani e colaboradores',
  descricao:
    'Entenda o papel do K na água da planta, de onde vem a reserva do solo e como decidir entre aplicar de uma vez ou parcelar.',
  alt: 'Cacho de bananas ao lado de um mineral rosado e de grânulos de adubo potássico.',
  foco: 'A Lista IX fornece a mesma dose para dois solos e pede estratégias diferentes. A Lista 3 explora a forma de K predominante, os minerais que o liberam, o transporte até a raiz e a eficiência das fontes.',
  secoes: [
    {
      id: 'funcoes-k',
      nav: 'Funções e sintomas',
      titulo: 'Por que a falta começa nas bordas das folhas velhas?',
      paginas: '1–3, 17–22 · Aula 13, pp. 50–51',
      chave:
        'K⁺ regula o equilíbrio osmótico e ativa enzimas. A planta o remobiliza e a deficiência tende a começar com clorose e depois necrose nas margens de folhas antigas.',
      texto: `
        <p>O <mark>potássio (K)</mark> permanece principalmente como íon K⁺ nos tecidos. A planta ajusta sua distribuição para controlar a entrada e a saída de água das células. Isso ajuda a explicar por que uma deficiência afeta a turgescência, os estômatos e o crescimento.</p>
        ${fluxo(['gota', 'Água', 'O K altera o potencial osmótico.'], ['folhas', 'Estômatos', 'O turgor regula as trocas gasosas.'], ['raiz', 'Rendimento', 'A nutrição afeta toda a planta.'])}
        <p>Quando as células-guarda acumulam K⁺ e outros solutos, o potencial osmótico fica mais negativo. Água entra e o turgor favorece a abertura do estômato. Quando perdem solutos e água, a abertura diminui. O K também ajuda a ativar enzimas e a transportar açúcares para órgãos em crescimento.</p>
        <p>Na deficiência, o K das folhas antigas pode ser redistribuído às novas. As margens das antigas amarelecem e podem secar. A perda de qualidade dos frutos e o enfraquecimento de colmos também podem acompanhar a deficiência.</p>`,
      exemplo: [
        'Soja com bordas queimadas',
        'Confirme que os sinais começaram nas folhas de baixo e avançaram das margens para dentro. A hipótese principal é K. Compare com Mg, que tende a deixar as nervuras verdes e amarelar o espaço entre elas, e investigue salinidade, que também pode queimar bordas.',
      ],
      erros: [
        ['K é componente estrutural do ATP.', 'K auxilia enzimas. Os grupos fosfato do ATP contêm P.'],
        [
          'A deficiência de K começa obrigatoriamente nos brotos.',
          'Por sua mobilidade no floema, o padrão clássico começa nas folhas antigas.',
        ],
      ],
    },
    {
      id: 'reservas-k',
      nav: 'Reservas minerais e troca',
      titulo: 'Que parte do K total a raiz consegue usar?',
      paginas: '2–12',
      chave:
        'K da solução é absorvido, K trocável repõe rapidamente, K não trocável pode contribuir mais devagar e K estrutural depende de alteração dos minerais.',
      texto: `
        <p>O laudo de rotina cobre apenas parte do estoque de K. Para prever o fornecimento, identifique a forma e a velocidade de liberação no tempo da cultura.</p>
        ${tabela(
          ['Forma', 'Onde está', 'Como contribui'],
          [
            ['Em solução', 'K⁺ na água do solo', 'É a fração imediatamente acessível à raiz.'],
            [
              'Trocável',
              'Cargas negativas de argila e húmus',
              'Volta rapidamente à solução por troca de cátions.',
            ],
            [
              'Não trocável ou fixado',
              'Entrecamadas e zonas de encaixe de alguns minerais 2:1',
              'Pode ser liberado à medida que cai o K em solução.',
            ],
            [
              'Estrutural',
              'Rede de minerais primários',
              'Depende do intemperismo. Pode dominar o total quando há minerais portadores de K.',
            ],
          ],
        )}
        <p>As <b>micas</b> são filossilicatos. Os <b>feldspatos potássicos</b> são tectossilicatos. Parte do K fica entre camadas de minerais. O encaixe de K⁺ em certas cavidades favorece o fechamento de entrecamadas e a fixação. NH₄⁺ pode competir por esses locais. Isso é diferente da ligação específica do fosfato aos óxidos.</p>
        <p>Em clima muito intemperizado, uma rocha originalmente rica em K pode ter deixado pouca reserva aproveitável. O K dos resíduos, por outro lado, pode ser lavado das células pela chuva antes de toda a palha se decompor.</p>`,
      exemplo: [
        'A cultura absorveu mais K do que o laudo sugeria',
        'Uma possibilidade é contribuição das formas não trocáveis quando a raiz reduz o K da rizosfera. Verifique também profundidade de amostragem, raízes abaixo da camada analisada, resíduos e época de coleta.',
      ],
      erros: [
        [
          'A maior parte do K total fica sempre nas cargas trocáveis.',
          'O material distingue a reserva estrutural, em geral grande, da reserva trocável, mais importante para o suprimento imediato.',
        ],
        [
          'Feldspatos são nesossilicatos.',
          'Na questão de mineralogia a associação pedida é mica com filossilicato e feldspato com tectossilicato.',
        ],
      ],
    },
    {
      id: 'movimento-k',
      nav: 'Difusão e lixiviação',
      titulo: 'Como K pode difundir até a raiz e também ser lavado?',
      paginas: '12–20, 27–29',
      chave:
        'A difusão costuma dominar no trajeto curto até a raiz. A percolação pode levar K para baixo quando a retenção é baixa ou há excesso na solução.',
      texto: `
        <p>A raiz absorve K⁺ e cria uma região mais pobre ao seu redor. A diferença de concentração promove <b>difusão</b>. A água em movimento também traz K por fluxo de massa. Se há pouca água contínua nos poros, o transporte difusivo cai. Mais raízes finas encurtam a distância.</p>
        <p>O <b>poder tampão de K</b> descreve quanto a fase sólida troca com a solução para uma mesma variação da intensidade. Em análises de quantidade e intensidade, pode-se comparar a atividade do K com as de Ca e Mg, que também ocupam sítios de troca. Uma concentração de K isolada não resume esse equilíbrio.</p>
        <p>Quando a entrada de KCl eleva muito o K da solução, uma parte ocupa cargas negativas. Se a CTC é baixa e a chuva percola, o restante pode acompanhar a água com ânions. Mesmo um cátion trocável está sujeito a lixiviação. Em solos de carga variável a calagem pode aumentar a CTC, embora o Ca adicionado também participe da competição.</p>`,
      exemplo: [
        'Chuva depois de uma dose alta',
        'Em um talhão de areia, com pouca matéria orgânica e raízes novas, aplicar toda a dose muito antes da demanda prolonga a exposição a perdas. Em um solo com mais sítios de troca, uma parte maior pode permanecer retida e voltar à solução gradualmente.',
      ],
      erros: [
        [
          'Como o K lixivia, ele chega à raiz principalmente por fluxo de massa em qualquer solo.',
          'O deslocamento vertical com drenagem e o suprimento por difusão em torno de uma raiz são fenômenos em escalas diferentes.',
        ],
        [
          'Uma CTC alta garante K suficiente.',
          'Os sítios podem estar ocupados por outros cátions. Avalie o teor trocável e a resposta da cultura.',
        ],
      ],
    },
    {
      id: 'diagnose-k',
      nav: 'Análise e balanço',
      titulo: 'Quando a cultura tende a responder à adubação?',
      paginas: '19–25, 27–28, 32–37',
      chave:
        'Interprete K extraído usando o método, a CTC e a tabela regional. Confira análise de folhas, exportação, histórico e competição com Ca e Mg.',
      texto: `
        <p>O teste de solo estima uma fração de K, em geral associada ao trocável. As faixas de interpretação dependem do extrator e do sistema de recomendação. A aula traz um exemplo do Cerrado em que a classificação muda conforme a CTC a pH 7 esteja abaixo ou acima de 4 cmolc/dm³.</p>
        <p><b>Análise foliar</b> avalia o que entrou na planta, desde que folha e estádio sejam corretos. Em frutíferas, o teor no fruto também pode ajudar a avaliar qualidade e equilíbrio com Ca. Consumo de luxo ocorre quando a planta acumula mais K sem aumento proporcional de produção.</p>
        <p>O excesso de K pode limitar Mg e Ca por competição. Observe o conjunto de teores, sem reduzir o diagnóstico a uma relação fixa. Para planejar várias safras, considere K exportado na colheita, retornado em resíduos e fornecido por irrigação, dejetos e fertilizantes.</p>`,
      exemplo: [
        'Do laudo para a unidade de carga',
        '117,3 mg de K/dm³ correspondem a 117,3 ÷ 391 = 0,30 cmolc/dm³. Se T for 6, isso representa 5% de T. O percentual descreve a ocupação e precisa de calibração para orientar adubação.',
      ],
      erros: [
        [
          'Quanto maior o teor de K na folha, maior será a produção.',
          'Após a suficiência pode ocorrer consumo de luxo. A faixa adequada varia com tecido e estádio.',
        ],
        [
          'A palha só libera K quando a decomposição termina.',
          'K é principalmente iônico nos tecidos e pode sair rapidamente com a água. Parte importante da ciclagem antecede a decomposição completa.',
        ],
      ],
    },
    {
      id: 'fontes-k',
      nav: 'Fontes e salinidade',
      titulo: 'Por que trocar KCl por outra fonte?',
      paginas: '24–32',
      chave:
        'Compare as fontes na mesma dose de K₂O. A escolha depende do custo por unidade, do sal acompanhante, da cultura e dos nutrientes extras.',
      texto: `
        ${tabela(
          ['Fonte', 'Teor ilustrativo de K₂O', 'O que muda'],
          [
            ['KCl', '60%', 'Concentrado e solúvel. Fornece cloreto e tem índice salino relativamente alto.'],
            [
              'K₂SO₄',
              '50%',
              'Também fornece S. Útil quando há restrição ao cloreto ou preocupação com salinidade.',
            ],
            ['KNO₃', '46%', 'Também fornece N nítrico. Desconte esse N no restante da fórmula.'],
            ['Sulfato duplo de K e Mg', 'Variável', 'Pode atender parte de K, Mg e S em conjunto.'],
            ['Resíduos e cinzas', 'Variável', 'Analise a composição. Contabilize outros nutrientes e sais.'],
          ],
        )}
        <p>As fontes solúveis tendem a ter eficiência semelhante como fornecedoras de K em condições comparáveis. Uma diferença de resposta pode vir de S, N, cloreto ou salinidade. Rochas moídas pouco solúveis podem ter comportamento bem mais lento.</p>
        <p>Uma faixa muito concentrada de sais perto da semente dificulta a entrada de água e prejudica a emergência. Distribuição, distância da semente, umidade e parcelamento importam. Via foliar fornece quantidades limitadas frente à demanda total por esse macronutriente.</p>`,
      exemplo: [
        'Escolha em área irrigada',
        'Para 60 kg de K₂O/ha, seriam 100 kg de KCl a 60% ou 120 kg de sulfato a 50%. Em cultura sensível ao cloreto e com risco de salinização, avalie o sulfato junto com a água de irrigação, a drenagem e a necessidade de S.',
      ],
      erros: [
        [
          'Todo adubo potássico entrega a mesma quantidade de K por saco.',
          'A equivalência considera a dose de nutriente. Concentrações e massas de produto variam.',
        ],
        [
          'K₂O é a molécula absorvida pelas raízes.',
          'É a convenção de expressão no rótulo. A absorção ocorre como K⁺. Para converter K₂O em K elementar multiplique por aproximadamente 0,83.',
        ],
      ],
    },
    {
      id: 'solos-k',
      nav: 'Solos A e B da lista',
      titulo: 'Mesma dose, mesmo manejo?',
      paginas: '23–29, 32–37 · Lista IX, p. 10',
      chave:
        'A tem mais argila, MOS e CTC. B tem pouca retenção e maior risco de perda. A dose proposta é 60 kg de K₂O ou 100 kg de KCl a 60% por hectare.',
      texto: `
        <p>Comece pela linha mais útil do quadro, a CTC total. Confira depois se argila e matéria orgânica sustentam a interpretação. Separe a questão de retenção de K da necessidade de corrigir acidez.</p>
        ${tabela(
          ['Dado da lista', 'Solo A', 'Solo B'],
          [
            ['Argila', '45%', '15%'],
            ['Matéria orgânica', '4,9%', '1,8%'],
            ['pH', '4,5', '6,0'],
            ['H+Al em cmolc/dm³', '6,7', '2,1'],
            ['CTC total em cmolc/dm³', '12,0', '3,3'],
          ],
        )}
        <p>No <b>A</b>, a maior CTC favorece retenção. A dose em aplicação única pode ser viável, se respeitados a cultura, a localização e o risco salino. Investigue a acidez e o Al. No <b>B</b>, a CTC menor favorece parcelar próximo da demanda e evitar grande antecedência, especialmente com chuva ou irrigação intensa.</p>
        <p>A última linha de K na cópia digital parece trazer valores maiores que a própria CTC na unidade indicada. Não use essa linha para calcular saturação sem conferir a unidade. A dose já está dada e as demais informações permitem discutir o manejo.</p>`,
      exemplo: [
        'Uma divisão possível para explicar o cálculo',
        'Em B, dividir os 100 kg de KCl em 40 e 60 kg de produto por hectare forneceria 24 e 36 kg de K₂O. A soma continua em 60. É um exemplo de parcelamento para a conta, sem fixar uma proporção obrigatória.',
      ],
      erros: [
        [
          'B retém mais potássio porque tem pH mais alto.',
          'A CTC informada de B é 3,3 contra 12 em A. A leitura do pH sozinho inverteria o diagnóstico.',
        ],
        [
          'Parcelar significa aplicar a recomendação inteira em cada época.',
          'A soma das parcelas é que deve atingir a dose total. Repetir a dose integral duplicaria o aporte.',
        ],
      ],
    },
  ],
  casos: [
    [
      'solos-k',
      'Como manejar 60 kg de K₂O/ha nos dois solos do milho?',
      'Converta para 100 kg/ha de KCl a 60%. A apresenta 45% de argila e T de 12, com maior retenção e possibilidade de uma aplicação. Avalie sua acidez. B apresenta 15% e T de 3,3. Parcele perto da demanda para limitar lixiviação e concentração salina. Proteja a semente em ambos.',
      'Lista IX · 1',
    ],
    [
      'diagnose-k',
      'Como estruturar uma resposta completa sobre manejo de K?',
      'Comece com o teor disponível, CTC, produtividade e exportação. Escolha a fonte pelo custo, salinidade e nutrientes acompanhantes. Defina época e localização conforme a textura e a cultura. Monitore folhas, especialmente o equilíbrio com Ca e Mg, e atualize o balanço após a colheita.',
      'Lista IX · 2',
    ],
    [
      'reservas-k',
      'Um resultado de K trocável baixo garante resposta imediata ao adubo?',
      'Não garante. Pode haver contribuição de reservas de liberação lenta, resíduos e camadas profundas ou outra limitação à produção. O laudo altera a probabilidade de resposta e precisa de calibração.',
      'Treino · Aula 09, p. 33',
    ],
    [
      'movimento-k',
      'K é cátion trocável. Como pode chegar por difusão e se perder na chuva?',
      'A raiz diminui a concentração ao redor e gera um gradiente que move o K dissolvido. Em chuva com drenagem, parte do K em solução pode acompanhar a água abaixo da raiz, especialmente em baixa CTC. Uma via não exclui a outra.',
      'Treino baseado na Lista 3',
    ],
  ],
}
