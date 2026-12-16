guia['elementos'] = {
  nome: 'Elementos essenciais',
  aula: '03',
  icone: 'folha',
  autor: 'Lista Completa, seção III, e aulas 05, 07 a 11 e 13. Complemento de nutrição vegetal da UF/IFAS.',
  descricao:
    'Aprenda a reconhecer a folha que adoeceu primeiro, identificar o nutriente provável e explicar duas funções dele na planta.',
  alt: 'Folha verde, folha com clorose entre nervuras e folha com necrose marginal.',
  foco: 'O PDF da aula III não está na pasta. Este capítulo reúne as perguntas da seção III, as funções estudadas nas demais aulas e o diagnóstico da aula XIII. A lista salta da questão 2 para a 6. Preservei os números impressos.',
  secoes: [
    {
      id: 'essenciais',
      nav: 'Essencial ou benéfico?',
      titulo: 'Por que a lista fala em 14 elementos?',
      paginas: 'Lista III, p. 3 · UF/IFAS, quadro 1',
      chave:
        'São 14 nutrientes minerais essenciais. Somando C, H e O, são 17 elementos. Um elemento essencial tem função específica e direta e sua falta impede completar o ciclo.',
      texto: `
        <p>A planta fabrica açúcares usando carbono do CO₂ e água. Para transformar esse material em membranas, proteínas e tecidos, precisa incorporar outros elementos. Pergunte o que ocorre quando cada um deles falta.</p>
        ${tabela(
          ['Critério de essencialidade', 'O que demonstrar'],
          [
            [
              'Ciclo de vida',
              'Sem o elemento, a planta não completa normalmente o ciclo, inclusive a reprodução.',
            ],
            [
              'Especificidade',
              'Outro elemento não substitui integralmente sua função. A reposição do elemento corrige a falta específica.',
            ],
            [
              'Participação direta',
              'A função integra a estrutura ou o metabolismo da planta. Um efeito apenas indireto no ambiente não basta.',
            ],
          ],
        )}
        <p><b>Macronutrientes minerais</b> são N, P, K, Ca, Mg e S. <b>Micronutrientes</b> são B, Cl, Cu, Fe, Mn, Mo, Ni e Zn. A divisão considera a quantidade requerida. Carbono, hidrogênio e oxigênio completam os 17.</p>
        <p>Na categoria dos benéficos, a lista trabalha com Si, Na, Co e Se. O silício pode favorecer a resistência de certas gramíneas. O cobalto participa do metabolismo de microrganismos associados a leguminosas. Uma vantagem em determinada espécie ou simbiose não basta para classificar um elemento como essencial para todas as plantas.</p>`,
      exemplo: [
        'Um elemento abundante é sempre essencial?',
        'Uma planta acumula sódio quando cultivada em meio salino. A análise mostra teor elevado, mas isso pode representar exposição ou tolerância. Seria preciso demonstrar prejuízo específico por omissão e participação direta no ciclo.',
      ],
      erros: [
        [
          'O cloro é apenas benéfico porque as plantas precisam de pouco.',
          'Cl é micronutriente essencial. A lista de benéficos usa Si, Na, Co e Se.',
        ],
        [
          'Se um micronutriente falta, um pouco mais de N compensa.',
          'A exigência pequena não elimina a especificidade da função. N adicional não repõe Zn ou B.',
        ],
      ],
    },
    {
      id: 'passos',
      nav: 'Roteiro de diagnóstico',
      titulo: 'Qual folha apresentou o sintoma primeiro?',
      paginas: 'Lista III, p. 3 · Aula 13, pp. 49–53',
      chave:
        'Comece pela idade da folha. Depois observe se a lesão é geral, marginal ou entre nervuras. Termine com duas funções e uma forma de confirmar.',
      texto: `
        <p><b>Clorose</b> é a perda de cor verde. <b>Necrose</b> é morte do tecido, frequentemente com área seca e escura. <b>Internerval</b> significa entre as nervuras. Folhas basais são em geral mais antigas. O meristema é a região de formação de novos tecidos.</p>
        ${linha('Idade da folha', 'Desenho da lesão', 'Hipótese', 'Confirmação')}
        <p>O xilema conduz água e sais das raízes. O floema redistribui compostos e alguns nutrientes. Sob deficiência de um elemento móvel, folhas antigas podem cedê-lo às novas. O sinal aparece primeiro nas antigas. Com baixa redistribuição, o tecido em crescimento depende muito do suprimento atual.</p>
        ${tabela(
          ['Padrão inicial', 'Em folhas velhas', 'Em folhas novas'],
          [
            ['Amarelo generalizado', 'N', 'S'],
            ['Amarelo entre nervuras', 'Mg', 'Fe ou Mn'],
            ['Borda que seca', 'K', 'Verifique Ca e lesão localizada'],
            ['Deformação e morte de ponteiros', 'Investigue o histórico', 'Ca ou B, entre outras causas'],
          ],
        )}
        <p>Veja também se o sintoma acompanha a linha de adubação, manchas de drenagem ruim ou ataque de pragas. Compare plantas equivalentes sadias e afetadas, coletadas separadamente. A idade na qual o sintoma começou é mais útil que uma foto tardia de toda a planta amarela.</p>`,
      exemplo: [
        'Como responder em quatro frases',
        '“Suspeito de Mg porque a clorose começou entre nervuras de folhas velhas. O Mg é remobilizado para as jovens. Integra a clorofila e ativa enzimas ligadas ao ATP. Confirmaria com análise foliar e avaliação de Mg, K e pH do solo.” ',
      ],
      erros: [
        [
          'Clorose internerval significa automaticamente Fe.',
          'Em folha velha, a primeira hipótese clássica é Mg. Em folha nova compare Fe e Mn.',
        ],
        [
          'Elemento móvel no solo precisa ser móvel no floema.',
          'São sistemas de transporte diferentes. O Ca pode chegar à raiz pela água e apresentar pouca redistribuição para frutos.',
        ],
      ],
    },
    {
      id: 'npk',
      nav: 'N, P e K',
      titulo: 'Como distinguir três faltas em folhas velhas?',
      paginas: 'Lista III, itens 7 e 9 · Aula 13, pp. 50–51',
      chave:
        'N dá clorose geral, P pode dar arroxeamento e K costuma atingir as margens. Os três podem ser remobilizados.',
      texto: `
        ${tabela(
          ['Nutriente', 'Duas funções para escrever', 'Pista'],
          [
            [
              'N · nitrogênio',
              'Entra em aminoácidos e proteínas. Compõe a clorofila.',
              'Amarelo geral nas folhas antigas. No milho pode avançar em V da ponta pela nervura central.',
            ],
            [
              'P · fósforo',
              'Participa da transferência de energia no ATP. Compõe ácidos nucleicos e fosfolipídios.',
              'Crescimento lento, verde escuro e às vezes pigmento púrpura por antocianinas.',
            ],
            [
              'K · potássio',
              'Ativa enzimas e regula potencial osmótico, incluindo movimento de estômatos.',
              'Clorose na ponta e nas margens, que pode evoluir para necrose.',
            ],
          ],
        )}
        <p>A entrada de K⁺ nas células-guarda favorece a entrada de água e aumenta o turgor associado à abertura do estômato. A saída de solutos reduz o turgor. Assim, uma falta de K também afeta trocas gasosas e economia de água.</p>
        <p>O arroxeamento por P é variável. Frio e problemas radiculares podem limitar a absorção mesmo com P no solo. Procure concordância entre sintomas, distribuição e condições de cultivo.</p>`,
      exemplo: [
        'Soja da questão 7',
        'A combinação de folhas basais, clorose marginal e evolução para necrose favorece K. Acrescente ativação de enzimas e controle osmótico. A deformação isolada teria várias explicações.',
      ],
      erros: [
        [
          'K faz parte da molécula de ATP.',
          'K ativa diversas enzimas, mas os grupos fosfato do ATP contêm P.',
        ],
        [
          'O tom púrpura da falta de P é causado por clorofila.',
          'A coloração púrpura se relaciona ao acúmulo de antocianinas.',
        ],
      ],
    },
    {
      id: 'secundarios',
      nav: 'Ca, Mg e S',
      titulo: 'Como separar parede celular, clorofila e proteína?',
      paginas: 'Lista III, itens 1, 10 e 11 · Aula 05, pp. 59–62 · Aula 10, pp. 23–28',
      chave:
        'Mg participa da clorofila e é redistribuído. Ca protege parede e membranas nos tecidos novos. S integra aminoácidos e sua falta costuma amarelar folhas novas.',
      texto: `
        ${tabela(
          ['Elemento', 'Função e consequência'],
          [
            [
              'Ca²⁺',
              'Liga pectinas da parede e estabiliza membranas. A deficiência prejudica pontas de raízes, brotações e frutos.',
            ],
            [
              'Mg²⁺',
              'É o átomo central da clorofila e participa da ativação de enzimas ligadas ao ATP. A falta causa clorose internerval nas folhas mais velhas.',
            ],
            [
              'S como sulfato',
              'Após assimilação forma cisteína e metionina e participa de coenzimas e proteínas. A falta pode causar amarelecimento de tecidos novos.',
            ],
          ],
        )}
        <p><b>Por que falta Ca no fruto mesmo com Ca no laudo?</b> Grande parte do Ca acompanha o fluxo transpiratório no xilema. Folhas transpiram mais que frutos. Irrigação irregular, raízes danificadas e salinidade podem restringir a chegada aos frutos em crescimento.</p>
        <p>No cedro da lista, sapé e samambaia são indícios de ambiente que merece investigação. Os números de uma fórmula NPK não garantem fornecimento de magnésio. Verifique a composição e a análise antes de propor calcário com Mg.</p>`,
      exemplo: [
        'A conta da cova do cedro',
        '80 g de 04–14–08 fornecem 3,2 g de N, 11,2 g de P₂O₅ e 6,4 g de K₂O. Nenhum desses números informa aporte de Mg. Com clorose internerval nas folhas antigas, investigue Mg e acidez antes da implantação.',
      ],
      erros: [
        [
          'Fundo preto no melão prova que o solo inteiro tem pouco cálcio.',
          'O distúrbio indica problema de suprimento local. Investigue água, salinidade e crescimento radicular.',
        ],
        [
          'O átomo central da clorofila é ferro.',
          'O centro contém Mg. Fe é necessário em processos da síntese de clorofila e no transporte de elétrons.',
        ],
      ],
    },
    {
      id: 'micros',
      nav: 'Os oito micronutrientes',
      titulo: 'Que funções usar nas questões de identificação?',
      paginas: 'Lista III, itens 2, 8 e 12–13 · Aulas 11 e 13 · UF/IFAS',
      chave:
        'Associe B a tecidos novos e flores, Zn a entrenós curtos, Fe e Mn à clorose jovem, Cu a enzimas e lignificação e Mo ao metabolismo do N.',
      texto: `
        ${tabela(
          ['Elemento', 'Funções que ajudam a explicar a falta', 'Sinal ou associação'],
          [
            [
              'B',
              'Integridade da parede e crescimento do tubo polínico.',
              'Folhas novas espessas e quebradiças, abortamento floral.',
            ],
            ['Zn', 'Atividade de enzimas e metabolismo das auxinas.', 'Entrenós curtos e folhas pequenas.'],
            [
              'Fe',
              'Transferência de elétrons e participação na síntese da clorofila.',
              'Clorose internerval jovem, podendo ficar esbranquiçada.',
            ],
            [
              'Mn',
              'Participa da quebra da água na fotossíntese e ativa enzimas.',
              'Clorose com pequenas pontuações necróticas.',
            ],
            [
              'Cu',
              'Transferência de elétrons e enzimas de lignificação.',
              'Brotações fracas, deformações e seca de ponteiros.',
            ],
            [
              'Mo',
              'Nitrato redutase na planta e nitrogenase em fixadores de N₂.',
              'Pode imitar deficiência de N. O molibdato tende a ficar mais disponível com a calagem.',
            ],
            [
              'Cl',
              'Equilíbrio osmótico e funcionamento do fotossistema II.',
              'Deficiência pouco comum. Excesso pode causar queima de bordas.',
            ],
            [
              'Ni',
              'Ativa urease, permitindo processar ureia e reciclar seu N.',
              'Acúmulo de ureia pode causar necrose de pontas em espécies sensíveis.',
            ],
          ],
        )}
        <p>Na alternativa sobre Mo, identifique a enzima com cuidado. A nitrato redutase pode atuar em raízes e folhas. A nitrogenase pertence aos microrganismos fixadores. Atribuir a fixação diretamente às células vegetais muda o sentido.</p>`,
      exemplo: [
        'Videira com flores abortadas',
        'Folhas novas pequenas, espessas e quebradiças mais abortamento floral sugerem B. A parede comprometida explica a deformação e a falha no tubo polínico ajuda a explicar a reprodução prejudicada. Se o destaque fosse entrenó encurtado, investigue Zn.',
      ],
      erros: [
        [
          'Se as folhas estão deformadas, basta marcar B.',
          'Ca e outros fatores também alteram tecidos novos. Observe flores, extremidades de raízes, frutos e comprimento de entrenós.',
        ],
        [
          'A calagem diminui a disponibilidade de todos os micronutrientes.',
          'Mo é a exceção clássica da lista. A elevação do pH pode diminuir a retenção de molibdato em óxidos.',
        ],
      ],
    },
  ],
  casos: [
    [
      'secundarios',
      'Cedro com clorose entre nervuras das folhas velhas recebeu 04–14–08. O que faltou avaliar?',
      'A hipótese é Mg. Antes do plantio, analisar pH, Al, Ca e Mg e calcular a necessidade de correção. Se houver indicação de calagem e Mg baixo, uma fonte dolomítica pode suprir ambos. A fórmula NPK por si só não garante Mg.',
      'Lista III · 1',
    ],
    [
      'micros',
      'Na videira há tecidos novos quebradiços e abortamento floral. Que elemento e quais funções?',
      'Boro. Relacione formação da parede celular à deformação e crescimento do tubo polínico ao pegamento das flores.',
      'Lista III · 2',
    ],
    [
      'essenciais',
      'Diferencie essenciais e benéficos, com quatro exemplos de cada.',
      'N, P, K e Mg têm funções específicas indispensáveis ao ciclo. Si, Na, Co e Se podem favorecer certas espécies ou associações sem cumprir os critérios gerais para todas as plantas.',
      'Lista III · 6',
    ],
    [
      'npk',
      'Por onde iniciar o diagnóstico da soja com margens basais cloróticas e depois necróticas?',
      'Identifique idade e desenho da lesão. O padrão sugere K, móvel na planta. Cite controle osmótico dos estômatos e ativação enzimática. Confira a análise foliar e o K do solo.',
      'Lista III · 7',
    ],
    [
      'micros',
      'Que micronutriente acompanha a tendência de aumento com o pH pedida pela lista?',
      'Molibdênio. Como molibdato, tende a ficar menos retido após a elevação do pH. A nitrato redutase depende de Mo para a redução de nitrato a nitrito.',
      'Lista III · 8',
    ],
    [
      'npk',
      'Milho com clorose generalizada nas folhas de baixo. Qual elemento?',
      'Nitrogênio. A remobilização favorece os tecidos jovens. Cite composição de aminoácidos e participação na molécula de clorofila.',
      'Lista III · 9',
    ],
    [
      'secundarios',
      'Melão com raízes escuras, folhas jovens deformadas e fundo preto. Qual a hipótese?',
      'Suprimento insuficiente de Ca aos tecidos em crescimento. Cite união de pectinas e integridade das membranas. Confira o regime hídrico e o ambiente radicular.',
      'Lista III · 10',
    ],
    [
      'secundarios',
      'Mangueira com V invertido e clorose entre nervuras nas folhas antigas. Por quê?',
      'Mg é móvel e falta primeiro em folhas antigas. Compõe a clorofila e participa de reações enzimáticas envolvendo ATP.',
      'Lista III · 11',
    ],
    [
      'passos',
      'Como investigar a videira de Petrolina antes de corrigir a falha de brotação e floração?',
      'Levante época, distribuição e histórico da irrigação. Compare folhas padronizadas de áreas afetadas e sadias, confira solo, pH e raízes. O conjunto de sintomas aponta para B. Evite aplicação indiscriminada pela pequena margem até a toxidez.',
      'Lista III · 12',
    ],
    [
      'passos',
      'Como organizar uma resposta de sintomas e funções?',
      'Identifique idade, padrão e elemento provável. Dê duas funções diferentes e faça a ligação causal. Para K, por exemplo, explique por que a lesão começa nas bordas das velhas e cite ajuste osmótico e ativação enzimática.',
      'Lista III · 13',
    ],
    [
      'essenciais',
      'Quais são os três critérios de essencialidade?',
      'A falta impede completar o ciclo. A função é específica e não pode ser inteiramente substituída. O elemento atua diretamente no metabolismo ou integra componente indispensável.',
      'Lista III · 14',
    ],
  ],
}
