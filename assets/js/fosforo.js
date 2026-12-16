guia.fosforo = {
  nome: 'Fósforo',
  aula: '08',
  icone: 'cristal',
  autor: 'Roberto Ferreira Novais e colaboradores',
  descricao:
    'Entenda por que o solo retém tanto fósforo, como interpretar a análise e quando cada fonte favorece a planta.',
  alt: 'Fragmentos de rocha fosfatada perto de uma muda com bordas arroxeadas.',
  foco: 'Na Final, as questões 7 a 9 combinam fixação, extratores e fosfato natural. Na Avaliação Final, compare Q com I e procure o tempo de agitação do P-rem. Na Lista 3, atenção à troca dos reagentes.',
  secoes: [
    {
      id: 'planta',
      nav: 'P no solo e na planta',
      titulo: 'Por que o fósforo limita o crescimento?',
      paginas: '2–9, 50–54 · Aula 04, transporte de nutrientes',
      chave:
        'O P participa do ATP, do DNA e das membranas. Chega à raiz principalmente por difusão e é móvel dentro da planta.',
      texto: `
        <p>O <mark>fósforo (P)</mark> participa da transferência de energia pelo ATP, integra DNA e RNA e forma parte dos fosfolipídios das membranas. A falta de P restringe o crescimento, mesmo quando o solo contém muito fósforo total.</p>
        ${fluxo(['solo', 'Fase sólida', 'O solo retém grande parte do P.'], ['gota', 'Solução', 'Uma pequena fração fica na água.'], ['raiz', 'Raiz', 'A planta absorve o fosfato dissolvido.'])}
        <p>As raízes absorvem principalmente <b>H₂PO₄⁻</b>, predominante em meio ácido, e <b>HPO₄²⁻</b>, cuja proporção aumenta com o pH. Quando a raiz retira fosfato da água ao seu redor, cai a concentração local. O gradiente provoca <b>difusão</b> das regiões mais concentradas para a raiz.</p>
        <p>Como o P reage muito com o solo, percorre distâncias curtas. A seca interrompe caminhos de água e dificulta a difusão. Pelos radiculares e hifas de micorrizas ampliam o volume explorado.</p>
        <p><b>Dentro da planta</b>, o P pode sair de folhas velhas e ir para tecidos jovens. A deficiência pode reduzir o crescimento e causar folhas antigas verde-escuras ou arroxeadas pelo acúmulo de antocianinas. A cor isolada não fecha o diagnóstico.</p>
        <p>O P orgânico de resíduos, células e fitatos também entra no ciclo. Fosfatases liberam fosfato inorgânico, que pode ser absorvido, retido pelo solo ou incorporado à biomassa microbiana.</p>`,
      exemplo: [
        'Uma raiz não alcança o adubo',
        'Uma faixa de P ficou longe das raízes novas, em solo seco. Mesmo com teor alto nessa faixa, o fosfato pode não chegar a tempo à plântula. A proximidade e a umidade afetam a difusão.',
      ],
      erros: [
        [
          'Por ser pouco móvel no solo, o P é imóvel na planta.',
          'O solo retém o P, mas a planta consegue redistribuí-lo. Procure sintomas primeiro nas folhas mais velhas.',
        ],
        [
          'O potássio é o elemento que compõe os grupos fosfato do ATP.',
          'Os grupos fosfato contêm fósforo. K participa da regulação osmótica e da ativação de enzimas.',
        ],
      ],
    },
    {
      id: 'qi',
      nav: 'Quantidade e intensidade',
      titulo: 'Q, I e a reserva que alimenta a solução',
      paginas: '6–14',
      chave:
        'I é a concentração em solução. Q é a reserva lábil capaz de repor I. O P não lábil pouco contribui no curto prazo. CMAP é o limite de adsorção.',
      texto: `
        <p>Imagine uma caixa-d’água ligada a um copo. A raiz bebe do copo. Quando ela retira água, a caixa pode repor o que saiu. Nesse modelo, importa tanto o que está acessível agora quanto a reposição.</p>
        ${tabela(
          ['Símbolo', 'O que representa', 'Pergunta que responde'],
          [
            ['I · intensidade', 'Concentração de P na solução do solo.', 'Quanto está dissolvido agora?'],
            [
              'Q · quantidade',
              'P lábil da fase sólida em equilíbrio com a solução.',
              'Quanto pode repor a solução no intervalo considerado?',
            ],
            ['NQ · não lábil', 'P fora desse equilíbrio no curto prazo.', 'Quanto ficou pouco acessível?'],
            [
              'CMAP',
              'Capacidade máxima de adsorção de P estimada por um modelo.',
              'Qual é o limite de retenção por adsorção?',
            ],
          ],
        )}
        <p>Se a planta consome I, uma parte de Q pode voltar à solução por <b>dessorção</b>. Se entra adubo solúvel e I sobe, ocorre o caminho inverso, a adsorção. O P que vai para NQ pode permanecer pouco acessível por muito tempo.</p>
        <p>Um solo funciona como <b>dreno</b> quando retira P da solução e compete com a cultura. Como <b>fonte</b>, repõe o P absorvido. Em solos tropicais muito intemperizados e pobres em P, a abundância de óxidos de Fe e Al favorece o caráter dreno. Adubações sucessivas podem alterar o balanço.</p>`,
      exemplo: [
        'O copo precisa encher muitas vezes',
        'Em 1 ha, os primeiros 20 cm têm 2.000 m³. Com 30% do volume em água, são 600.000 L. A 0,02 mg de P/L, há só 12.000 mg, ou 12 g de P dissolvido. Se a cultura absorver 12 kg ao longo do ciclo, usará o equivalente a mil vezes esse estoque instantâneo.',
      ],
      erros: [
        [
          'Q é todo o fósforo existente no solo.',
          'Q exclui a reserva que não está em equilíbrio com I no intervalo considerado.',
        ],
        [
          'Um solo com CMAP alta já contém muito P disponível.',
          'Capacidade é o tamanho da reserva possível. O estoque lábil atual pode ser pequeno.',
        ],
      ],
    },
    {
      id: 'prem',
      nav: 'FCP, P-rem e nível crítico',
      titulo: 'Quanto o solo resiste a mudar o P em solução?',
      paginas: '10–14, 20–24, 56–58',
      chave:
        'FCP = ΔQ/ΔI. Quanto mais o solo retém P no ensaio, menor o P-rem e, em geral, maior o FCP. A agitação dura 1 hora.',
      texto: `
        <p>O <b>fator capacidade de fósforo (FCP)</b> mede o tamponamento do P. Se for preciso transferir muito P entre o sólido e a solução para mudar pouco a concentração, o FCP é alto.</p>
        <p class="formula">FCP = ΔQ / ΔI</p>
        <p>O símbolo Δ indica variação. Com reserva lábil suficiente, um solo muito tamponado repõe a solução com pequena queda de I. Pelo mesmo motivo, uma adição de P eleva pouco o I. Para elevar I até um alvo, esse solo tende a exigir mais fertilizante.</p>
        <h3>O ensaio que aparece na prova</h3>
        <ol><li>Coloca-se a amostra em solução de <b>CaCl₂ 0,01 mol/L</b> com <b>60 mg de P/L</b>, na proporção solo e solução de 1 para 10.</li><li>Agita-se por <mark>1 hora</mark> e separa-se a solução.</li><li>Mede-se a concentração de P que sobrou na solução de equilíbrio. Esse é o <b>P-remanescente</b>.</li></ol>
        ${tabela(
          ['Tendência', 'Arenoso, poucos óxidos', 'Argiloso, rico em óxidos'],
          [
            ['Retenção e FCP', 'Menores', 'Maiores'],
            ['P-rem', 'Maior', 'Menor'],
            ['Nível crítico em solução no exemplo da lista', '0,5 mg/L', '0,02 mg/L'],
            ['Dose para elevar I em igual valor', 'Menor', 'Maior'],
          ],
        )}
        <p>O <b>nível crítico</b> delimita probabilidades de resposta à adubação. Se Q repõe pouco, a concentração em solução precisa começar mais alta para sustentar a absorção. Os valores da lista ilustram isso e variam com cultura, método e solo.</p>
        <h3>Como ler uma isoterma</h3>
        <p>Equilibram-se amostras com doses crescentes de P sob temperatura constante. No gráfico de quantidade adsorvida contra concentração de equilíbrio, uma inclinação local maior indica maior FCP. Se os eixos se inverterem, use o inverso da inclinação. Por exemplo, se ΔQ for 20 mg/kg para uma mudança de 0,1 mg/L em I, o FCP no intervalo será 20 ÷ 0,1 = 200 L/kg. Langmuir estima um máximo de adsorção. Freundlich descreve uma curva empírica sem fixar esse teto.</p><p>Na forma de Langmuir <b>q = b · kC / (1 + kC)</b>, q é a quantidade adsorvida por massa de solo, C é a concentração de equilíbrio, b é a CMAP e k expressa a afinidade. Quando C cresce muito, q se aproxima de b. Na forma de Freundlich <b>q = K · Cⁿ</b>, K e n ajustam a curva aos dados.</p>`,
      exemplo: [
        'Dois frascos começaram com 60 mg/L',
        'No frasco A sobraram 8 mg/L e no B, 44 mg/L. A retirou o equivalente a 52 mg/L da solução e B, 16 mg/L, nas mesmas condições. A tem P-rem menor e maior capacidade de retenção. Os 52 mg/L são a diferença e não o P-rem.',
      ],
      erros: [
        [
          'Agita-se por 24 horas para determinar o P-rem da aula.',
          'O protocolo cobra 1 hora. Na Avaliação Final, os outros números podem estar corretos e só o tempo mudar.',
        ],
        [
          'Um P-rem alto indica que muito P ficou preso ao solo.',
          'O aparelho mede o que sobrou dissolvido. Mais retenção deixa menos P na solução do ensaio.',
        ],
      ],
    },
    {
      id: 'fixacao',
      nav: 'Fixação e calagem',
      titulo: 'Como o fosfato fica retido',
      paginas: '14–20, 25–31',
      chave:
        'A fixação envolve uma fase rápida e outra lenta. A calagem altera cargas, Al e Ca. O efeito líquido depende do solo.',
      texto: `
        <p><b>Adsorção</b> significa ligação à superfície. Na adsorção específica, o fosfato substitui grupos superficiais como OH ou água em óxidos de ferro e alumínio. Essa troca de ligantes forma uma ligação forte, mesmo onde a atração elétrica sozinha seria pequena.</p>
        ${tabela(
          ['Processo', 'Como acontece', 'Consequência'],
          [
            [
              'Fase inicial rápida',
              'Em minutos ou horas, formam-se ligações superficiais, inclusive simples.',
              'A concentração na solução cai. Parte do P ainda pode retornar.',
            ],
            [
              'Fase lenta',
              'Ligações adicionais, difusão para microporos e oclusão dificultam a volta.',
              'Aumenta a participação do P não lábil.',
            ],
            [
              'Precipitação',
              'Íons em solução formam novos sólidos pouco solúveis.',
              'Podem se formar fosfatos de Fe e Al em meio ácido ou de Ca em meio rico em cálcio e com pH alto.',
            ],
          ],
        )}
        <p>No modelo da aula, a ligação por um ponto é chamada monodentada. A formação de dois vínculos, inclusive envolvendo dois centros metálicos, ajuda a explicar a retenção mais forte. Nem todo P adsorvido já se tornou indisponível.</p>
        <h3>A calagem aumenta a adsorção?</h3>
        <p>Elevar o pH tende a reduzir cargas positivas e aumentar as negativas. Isso dificulta a aproximação do fosfato, um ânion. Também diminui o Al³⁺ em solução e pode melhorar o crescimento das raízes.</p>
        <p>Há efeitos em sentido contrário. Hidróxidos de Al recém-formados oferecem superfícies de adsorção, a proporção de HPO₄²⁻ aumenta e pode haver precipitação com Ca. Por isso, a capacidade máxima pode mudar pouco. Ganho de produção após a calagem não demonstra sozinho que houve menos adsorção.</p>`,
      exemplo: [
        'A mesma dose, dois tempos de contato',
        'No solo oxídico, uma fonte solúvel deixada meses em contato com grande volume de solo pode gerar mais P não lábil do que uma aplicação próxima à semeadura. O nutriente continua no solo, mas sua velocidade de retorno caiu.',
      ],
      erros: [
        [
          'A fixação é uma única atração elétrica instantânea.',
          'Há reação específica rápida e processos lentos que dificultam a dessorção. Precipitação também pode retirar P da solução.',
        ],
        [
          'A aplicação de calcário sempre aumenta a adsorção de P.',
          'O efeito varia com pH, mineralogia, formas de Al e Ca. Também é incorreto dizer que a dinâmica do P independe da calagem.',
        ],
      ],
    },
    {
      id: 'natural',
      nav: 'Fosfato natural e drenos',
      titulo: 'Dissolver a rocha é só o primeiro passo',
      paginas: '31–46 · Quadros 10–12',
      chave:
        'Acidez e retirada de Ca e P favorecem a dissolução do fosfato natural. O dreno de Ca costuma ser mais crítico. O P liberado ainda pode ser fixado.',
      texto: `
        <p>O <b>fosfato natural (FN)</b> contém minerais como apatita, ricos em cálcio e fósforo. Prótons (H⁺) favorecem a dissolução. Se Ca e fosfato se acumulam perto da partícula, a reação perde impulso. Remover os produtos permite que mais rocha se dissolva.</p>
        ${linha('Apatita + acidez', 'Ca²⁺ e fosfato em solução', 'Absorção ou retenção')}
        <ul><li><b>Dreno-Ca.</b> Cargas negativas da matéria orgânica e de argilas com alta CTC retêm Ca²⁺. A absorção pelas plantas também retira Ca da solução. Importam a afinidade e a ocupação dos sítios.</li><li><b>Dreno-P.</b> Óxidos adsorvem fosfato e podem estimular a dissolução do FN. A raiz também retira P. Só no segundo caso esse P já entrou na planta.</li><li><b>Qual pesa mais?</b> Nos solos discutidos, o P já é muito tamponado. A remoção de Ca tende a ser o fator mais limitante para manter a dissolução.</li></ul>
        <p>Solos orgânicos ácidos com alta CTC, pouco Ca em solução e Al complexado podem favorecer o FN. Espécies que absorvem Ca intensamente ou acidificam a rizosfera, a faixa de solo junto à raiz, também ajudam. A nitrificação do amônio do sulfato de amônio produz H⁺.</p>
        <p><b>Acidez tem dois lados.</b> Ajuda a rocha a dissolver, mas excesso de Al e falta de Ca podem limitar a raiz. Se o fosfato se dissolver muito antes de a raiz chegar, o solo pode captar o P primeiro.</p>`,
      exemplo: [
        'Aplicar Araxá antes da calagem?',
        'No Quadro 12, no solo Bom Jesus com 57% de argila, o sorgo absorveu 1,07 mg de P por vaso com o fosfato 90 dias antes do calcário e 6,33 mg com aplicação conjunta. No solo com 9% de argila, as épocas não diferiram significativamente. “Antes é sempre melhor” não se sustenta.',
      ],
      erros: [
        [
          'Quanto maior a dissolução do FN, maior será sempre a absorção pela planta.',
          'O solo pode retirar P da solução mais depressa que a raiz. Isso estimula a dissolução e, ao mesmo tempo, reduz o aproveitamento imediato.',
        ],
        [
          'Baixa afinidade pelo cálcio favorece a dissolução do FN.',
          'É preciso retirar Ca da vizinhança da rocha. Alta afinidade e capacidade disponível favorecem esse dreno.',
        ],
      ],
    },
    {
      id: 'adubacao',
      nav: 'Fontes e aplicação',
      titulo: 'Quando concentrar e quando espalhar',
      paginas: '29–38, 42–50, 54',
      chave:
        'Para arranque em solo com forte fixação, costuma-se localizar P solúvel. Para favorecer a dissolução do FN, costuma-se ampliar o contato com solo ácido.',
      texto: `
        <p>Pergunte qual etapa limita o fornecimento. Uma fonte solúvel libera P prontamente. O desafio é manter esse P acessível à raiz. Uma rocha pouco reativa ainda precisa se dissolver.</p>
        ${tabela(
          ['Fonte', 'O que oferece', 'Uso que explica a questão'],
          [
            [
              'Superfosfato simples',
              'P solúvel, Ca e S. A fabricação com ácido sulfúrico também forma gesso.',
              'Suprimento inicial e aporte de S.',
            ],
            [
              'Superfosfato triplo',
              'Produzido com ácido fosfórico. Mais P por massa e pouco S.',
              'Maior concentração de P no plantio.',
            ],
            [
              'MAP e DAP',
              'Fosfatos mono e diamônico. Fornecem P e N amoniacal.',
              'A dissolução do MAP gera solução mais ácida e a do DAP, inicialmente mais alcalina.',
            ],
            [
              'Termofosfato',
              'Rocha tratada pelo calor. A solubilidade difere das fontes solúveis em água.',
              'Avaliar a fração solúvel no extrator indicado.',
            ],
            [
              'Fosfato natural',
              'Reatividade variável. Araxá é exemplo pouco reativo.',
              'Resposta depende da origem, finura, solo, cultura e tempo.',
            ],
          ],
        )}
        <p><b>Fonte solúvel.</b> Em solo pobre com muitos sítios de retenção, localizar perto das raízes reduz o volume em contato e concentra o P. Uma adubação corretiva a lanço pode buscar elevar a fertilidade de toda a camada explorada.</p>
        <p><b>FN.</b> Distribuir a lanço e incorporar amplia o contato com solo e drenos. Partículas mais finas expõem maior superfície. Uma cultura anual de ciclo curto pode precisar de fonte solúvel no arranque. Culturas perenes podem aproveitar parte do efeito residual.</p>
        <p>Manter umidade, favorecer raízes e micorrizas, corrigir limitações químicas e manter matéria orgânica ajuda a planta a competir pelo P. Compostos orgânicos podem ocupar sítios de adsorção. O parcelamento frequente típico do N não é a regra para P.</p>`,
      exemplo: [
        'Como ler o rótulo',
        'Em 100 kg de um MAP 11–52–00 há 11 kg de N e 52 kg de P₂O₅ equivalente. Para obter P elementar, multiplique 52 por 0,436. São cerca de 22,7 kg de P. O número do meio não representa P puro.',
      ],
      erros: [
        [
          'O fosfato natural de baixa reatividade deve ficar concentrado para se dissolver mais.',
          'A concentração de Ca e fosfato junto à partícula pode limitar a reação. O raciocínio clássico é aumentar o contato com o solo.',
        ],
        [
          'Fertilizante solúvel deve ser sempre aplicado a lanço.',
          'Para suprir a raiz no início em solo com alta fixação, a localização pode proteger parte do P. A correção de área total tem outro objetivo.',
        ],
      ],
    },
    {
      id: 'extratores',
      nav: 'Extratores e análise',
      titulo: 'Como dois laboratórios chegam a 79 e 6?',
      paginas: '55–65',
      chave:
        'Mehlich-1 pode superestimar P em presença de fosfato de Ca residual e subestimar em solo muito tamponado. Interprete o número com o método e o histórico.',
      texto: `
        <p><b>P disponível</b> é o que o sistema consegue suprir à planta no período de interesse. O <b>P extraível</b> é o que um método remove na análise. Na convenção do capítulo, “P-disponível” entre aspas é um índice de laboratório que deve se correlacionar com a absorção ou a resposta da cultura.</p>
        ${tabela(
          ['Método', 'Como atua', 'Onde prestar atenção'],
          [
            [
              'Mehlich-1',
              'Mistura ácida de HCl 0,05 mol/L e H₂SO₄ 0,0125 mol/L.',
              'Dissolve P-Ca. Pode perder força em solos argilosos muito tamponados.',
            ],
            [
              'Bray-1 e Bray-2',
              'Ácido e fluoreto. O fluoreto complexa Al.',
              'Bray-1 é sensível a P-Al. Bray-2 é mais ácido e também ataca P-Ca.',
            ],
            [
              'Olsen',
              'Bicarbonato de sódio em meio alcalino.',
              'Frequente em solos calcários. Tem seletividade diferente da mistura ácida.',
            ],
            [
              'Resina de troca aniônica',
              'Retira fosfato da solução e estimula reposição.',
              'Simula um dreno. Pode não captar tudo o que uma rocha ainda liberará durante o ciclo.',
            ],
          ],
        )}
        <h3>Quando o Mehlich-1 erra para cada lado</h3>
        <p><b>Para cima.</b> O ácido dissolve parte de fosfatos cálcicos residuais, como Araxá. O laboratório conta P que a planta talvez não consiga acessar no ciclo. <b>Para baixo.</b> Em solo fortemente tamponado, a acidez do extrator é consumida e o sulfato pode ser retido. A recuperação de P cai.</p>
        <p>Por isso o nível crítico pelo Mehlich-1 pode ser menor em solos argilosos. A interpretação deve usar classes calibradas para o método e o tamponamento, estimado por textura ou P-rem. Um resultado de análise em mg/dm³ de solo e uma concentração em mg/L de solução são medidas diferentes.</p>`,
      exemplo: [
        'Os dois laudos da Lista Completa',
        'Na área 1, A mediu 5 e B mediu 6. Na área 2, A mediu 79 e B mediu 6. Uma hipótese é que a área 2 recebeu FN e A usou um ácido como Mehlich-1, enquanto B usou resina ou outro método menos sensível ao P-Ca. Confirme extratores, unidades, histórico e preparo das amostras antes de atribuir erro a um laboratório.',
      ],
      erros: [
        [
          'Todos os extratores devem dar o mesmo teor numa amostra homogênea.',
          'A extração depende do reagente e das formas presentes. Comparar números sem a calibração de cada método pode induzir erro.',
        ],
        [
          'Após fosfato de Araxá, Mehlich-1 subestima o P por não atacar o cálcio.',
          'O caráter ácido permite dissolver P-Ca e tende a superestimar a oferta imediata.',
        ],
      ],
    },
    {
      id: 'fracionamento',
      nav: 'Fracionamento do P',
      titulo: 'Qual reagente retira cada forma de P?',
      paginas: '58–62',
      chave:
        'Na sequência de Chang e Jackson, NH₄Cl retira P facilmente solúvel, NH₄F indica P-Al, NaOH indica P-Fe e H₂SO₄ indica P-Ca.',
      texto: `
        <p>O fracionamento sequencial investiga <b>como o P inorgânico está retido</b>. Depois de cada extração, usa-se o sólido restante para a etapa seguinte. A associação entre reagente e forma de P depende dessa ordem.</p>
        ${tabela(
          ['Ordem', 'Reagente da aula', 'Fração indicada'],
          [
            ['1', 'NH₄Cl · 1 mol/L', 'P facilmente solúvel, chamado P-H₂O'],
            ['2', 'NH₄F · 0,5 mol/L', 'P ligado ao alumínio (P-Al)'],
            ['3', 'NaOH · 0,1 mol/L', 'P ligado ao ferro (P-Fe)'],
            ['4', 'H₂SO₄ · 0,25 mol/L', 'P ligado ao cálcio (P-Ca)'],
          ],
        )}
        <p>O esquema original também investiga <b>P ocluso</b> com redutores. É uma fração presa em partículas de óxidos e pouco acessível no curto prazo. Os nomes designam frações definidas pelo procedimento, sem garantir separação química perfeita.</p>`,
      exemplo: [
        'O laboratório começou com NaOH',
        'Pulando os dois primeiros passos, a base pode retirar também P solúvel e P-Al. Atribuir todo o P recuperado ao ferro inflaria a estimativa daquela fração.',
      ],
      erros: [
        [
          'NH₄Cl é o extrator específico de P-Al.',
          'A troca é Cl por F. O cloreto vem primeiro para o P facilmente solúvel. O fluoreto vem depois para o P-Al.',
        ],
        [
          'Pode-se trocar a ordem sem afetar o resultado.',
          'O reagente posterior pode remover formas que ainda não foram separadas. A sequência faz parte da definição da fração.',
        ],
      ],
    },
  ],
  casos: [
    [
      'natural',
      'A solubilização de um FN pouco reativo aumenta com o FCP?',
      'No ensaio de incubação descrito nas páginas 39 e 40, sim. O dreno-P remove fosfato da solução e favorece a dissolução. A correlação com a CMAP foi positiva e com o P-rem foi negativa. O enunciado fala de solubilização. Seria errado deduzir automaticamente maior absorção ou garantir essa correlação em qualquer solo, sem considerar pH e dreno-Ca.',
      'Lista VIII · 1 e Recomendação 2015.2, item 4',
    ],
    [
      'extratores',
      'Por que A e B deram 5 e 6 na área 1, mas 79 e 6 na área 2?',
      'Proponha P-Ca residual apenas na área 2 e extratores distintos. Um ácido como Mehlich-1 pode dissolver a rocha residual e medir 79. Uma resina pode indicar oferta imediata muito menor. É uma hipótese para testar com o histórico e os protocolos.',
      'Lista VIII · 2',
    ],
    [
      'prem',
      'Como se mede o P-rem e qual a relação com o FCP?',
      'Agita-se o solo por 1 h com 60 mg de P/L em CaCl₂ 0,01 mol/L, na proporção de 1 para 10. Mede-se o P que permanece em solução. Maior retenção tende a produzir menor P-rem e maior FCP.',
      'Lista VIII · 3',
    ],
    [
      'adubacao',
      'Como favorecer a planta em um solo tropical com alta fixação?',
      'Localize a fonte solúvel próxima das raízes no plantio para reduzir contato com os sítios de retenção. Favoreça o enraizamento, a umidade e a manutenção de MOS. Se a meta for corrigir todo o perfil explorado, diferencie a adubação corretiva da de arranque.',
      'Lista VIII · 4',
    ],
    [
      'fixacao',
      'É verdade que a calagem aumenta a adsorção de fósforo?',
      'Não como regra geral. O aumento do pH tende a reduzir cargas positivas, mas hidróxidos de Al recém-formados podem adsorver P. Além disso, precipitação com cálcio não é adsorção. O saldo depende das reações predominantes.',
      'Lista VIII · 5',
    ],
    [
      'prem',
      'Por que a lista usa 0,5 mg/L no arenoso e 0,02 mg/L no argiloso?',
      'Com baixo tamponamento, a reposição a partir de Q é menor e I precisa começar maior. Em solo com reserva lábil e FCP altos, pequenas quedas de I mobilizam mais P. São valores ilustrativos de solução, não doses de adubo.',
      'Lista VIII · 6',
    ],
    [
      'extratores',
      'Quando a análise superestima ou subestima o P?',
      'Com Mehlich-1, o ácido pode atacar P-Ca de FN residual e superestimar a oferta. Em solo muito tamponado, o extrator perde capacidade de recuperar P e pode subestimar. Declare o método antes de indicar a direção.',
      'Lista VIII · 7',
    ],
    [
      'extratores',
      'Que tipos de extratores você pode citar?',
      'Mistura ácida, como Mehlich-1. Ácido com fluoreto, como Bray. Bicarbonato alcalino, como Olsen. Resina de troca aniônica, que funciona como dreno. Para cada um, explique a reação que provoca.',
      'Lista VIII · 8',
    ],
    [
      'natural',
      'Aplicar FN meses antes da calagem garante maior eficiência?',
      'Falso como afirmação geral. A acidez ajuda a dissolver, mas a espera aumenta o contato com sítios de fixação. No Quadro 12, a aplicação conjunta foi superior nos dois solos mais argilosos. No arenoso, não houve diferença significativa.',
      'Lista VIII · 9',
    ],
    [
      'extratores',
      'Por que questionar o Mehlich-1 depois de aplicar fosfato de Araxá?',
      'É uma crítica válida para avaliar a oferta imediata. O extrator ácido dissolve P-Ca da rocha de baixa reatividade que a raiz ainda não usaria na mesma proporção. O laudo pode sugerir suficiência indevida.',
      'Lista VIII · 10',
    ],
    [
      'extratores',
      'Por que o nível crítico por Mehlich-1 costuma ser menor no argiloso?',
      'O extrator recupera uma proporção menor do P em solos muito tamponados. A calibração reflete essa diferença. Um limite analítico menor pode coexistir com necessidade de dose maior para elevar o teor.',
      'Lista VIII · 11 e Final 2015.2, item 5',
    ],
  ],
}
