guia['gessagem'] = {
  nome: 'Gessagem',
  aula: '05',
  icone: 'cristal',
  autor: 'Djalma Martinhão Gomes de Sousa e colaboradores · Correção em profundidade',
  descricao:
    'Saiba quando o gesso favorece raízes profundas, o que muda na solução e por que a mesma dose pode ajudar um talhão e prejudicar outro.',
  alt: 'Cristais de gipsita entre pequenas plantas enraizadas.',
  foco: 'A decisão de aplicar 3 t/ha em toda a fazenda aparece na Lista V e na avaliação de 2015.2. Justifique a decisão com uma análise por profundidade, o mecanismo químico e o risco de deslocar bases.',
  secoes: [
    {
      id: 'perfil',
      nav: 'O problema no subsolo',
      titulo: 'Por que a cultura sofre na primeira semana sem chuva?',
      paginas: '47–51, 53–57',
      chave:
        'Uma camada superficial corrigida pode esconder falta de Ca ou toxidez de Al abaixo dela. Com raízes rasas, a planta depende da água que seca primeiro.',
      texto: `
        <p>Pense em uma lavoura com raízes numerosas até 20 cm e escassas abaixo. Depois de alguns dias sem chuva, a superfície seca, mas ainda há água em profundidade. Se a ponta da raiz encontra pouco Ca e Al ativo, o crescimento em profundidade pode parar antes de alcançar essa reserva.</p>
        ${fluxo(['gota', 'Chuva', 'A água atravessa o perfil.'], ['solo', 'Subsolo', 'Ca e Al afetam o ambiente.'], ['raiz', 'Raiz', 'A profundidade muda o acesso à água.'])}
        <p>O Ca é necessário para o crescimento dos tecidos novos. Como se redistribui pouco pelo floema, o suprimento local na região de alongamento é importante. A correção apenas na superfície pode deixar uma barreira química abaixo.</p>
        <p>Antes de propor gesso, abra o perfil e investigue também impedimento mecânico, drenagem, camada cimentada e profundidade efetiva. Um veranico evidencia a consequência do enraizamento raso, mas não identifica sozinho a causa.</p>`,
      exemplo: [
        'Duas lavouras após a chuva',
        'A explorou 20 cm e B, 60 cm. Se cada centímetro fornecesse a mesma água útil e o perfil estivesse abastecido, B teria acesso potencial a três vezes o volume. Isso não significa triplicar a produtividade.',
      ],
      erros: [
        [
          'Se faltou água, o gesso produz água nova no solo.',
          'O benefício possível é ampliar o volume explorado pelas raízes e o acesso à água já armazenada.',
        ],
        [
          'Nenhuma raiz passa de 20 cm, logo falta gesso.',
          'Investigue compactação e química de cada camada. Gesso não rompe sozinho uma barreira mecânica.',
        ],
      ],
    },
    {
      id: 'produto',
      nav: 'Gesso ou calcário?',
      titulo: 'O que cada produto entrega?',
      paginas: '25–27, 48–52 · Aula 12, pp. 28–29',
      chave:
        'Gesso agrícola fornece Ca e S como sulfato. É mais móvel que o calcário. A neutralização da acidez superficial depende de um corretivo apropriado.',
      texto: `
        <p>O gesso agrícola é principalmente sulfato de cálcio di-hidratado, <mark>CaSO₄·2H₂O</mark>. O fosfogesso se origina do processamento da rocha fosfatada com ácido sulfúrico e água para obter ácido fosfórico. A indústria separa o sulfato de cálcio formado.</p>
        ${tabela(
          ['Característica', 'Calcário', 'Gesso'],
          [
            ['Componente relevante', 'Carbonatos de Ca e eventualmente Mg', 'Sulfato de Ca hidratado'],
            [
              'Objetivo habitual',
              'Neutralizar acidez no volume tratado',
              'Levar Ca e sulfato ao perfil e melhorar o ambiente radicular',
            ],
            ['Movimentação', 'Limitada, depende do contato', 'Maior, depende de água, retenção e dose'],
            ['Efeito no pH', 'Elevação esperada quando há acidez', 'Em geral pequeno e variável'],
          ],
        )}
        <p>O gesso dissociado libera Ca²⁺ e SO₄²⁻. Parte pode formar pares CaSO₄⁰. Ao se deslocar para baixo, o Ca pode ocupar sítios de troca e aumentar sua disponibilidade onde o calcário ainda não reagiu.</p>`,
      exemplo: [
        'Duas finalidades na mesma área',
        'Se a camada de 0–20 cm requer elevação de V e a de 20–40 cm tem pouco Ca, calcário e gesso podem se complementar. Avalie a necessidade de cada um por seu critério específico.',
      ],
      erros: [
        [
          'O ácido empregado na rota do fosfogesso é o nítrico.',
          'A rota da questão envolve ácido sulfúrico. O ácido fosfórico é o produto de interesse e o gesso é coproduto.',
        ],
        [
          'Como ambos fornecem Ca, a dose de gesso substitui a de calcário.',
          'O sulfato não tem a capacidade de neutralização dos carbonatos. As doses respondem a problemas diferentes.',
        ],
      ],
    },
    {
      id: 'mecanismos',
      nav: 'Al, sulfato e força iônica',
      titulo: 'Como aliviar a toxidez sem elevar muito o pH?',
      paginas: '49–53',
      chave:
        'Mais Ca no complexo de troca, menor fração de Al livre e menor atividade do Al³⁺ podem favorecer raízes mesmo com pequena mudança de pH.',
      texto: `
        <p>A resposta da Final combina vários mecanismos. Separe a quantidade de Al trocável, a espécie presente em solução e sua atividade química.</p>
        ${tabela(
          ['Mecanismo possível', 'Consequência'],
          [
            [
              'Ca entra no complexo de troca',
              'Aumenta a participação de bases. A saturação por Al pode cair.',
            ],
            [
              'Al³⁺ + SO₄²⁻ ⇌ AlSO₄⁺',
              'A associação diminui a fração livre de Al³⁺ e forma uma espécie geralmente menos tóxica.',
            ],
            [
              'Complexos com fluoreto',
              'Quando há F no material, podem surgir espécies como AlF²⁺. Um F⁻ reduz de +3 para +2 a carga do complexo.',
            ],
            [
              'Adsorção de sulfato',
              'A troca de ligantes em certos óxidos pode liberar OH⁻ e favorecer Al(OH)₃ localmente.',
            ],
            [
              'Mais íons dissolvidos',
              'O aumento da força iônica pode reduzir o coeficiente de atividade do Al³⁺ nas condições discutidas.',
            ],
          ],
        )}
        <p>O capítulo ainda menciona precipitação de minerais com sulfato de Al em condições favoráveis. Esses caminhos não têm o mesmo peso em todo solo. A pequena liberação local de OH⁻ às vezes chamada de autocalagem não torna o gesso equivalente a carbonato.</p>`,
      exemplo: [
        'Por que m pode cair?',
        'Para Al = 1 e SB = 1, m = 100 × 1/2 = 50%. Se SB subir para 3 e Al continuar 1, m cai para 25%. Se ainda ocorrer complexação do Al em solução, sua atividade também pode cair. São efeitos diferentes.',
      ],
      erros: [
        [
          'O gesso diminui a força iônica porque reduz a atividade do alumínio.',
          'Os sais dissolvidos elevam a força iônica. O coeficiente de atividade do Al livre pode diminuir justamente por esse aumento.',
        ],
        [
          'Formar AlSO₄⁺ é eliminar todo o alumínio do solo.',
          'O elemento continua presente em outra espécie. O que interessa à toxicidade é, entre outros fatores, a atividade da forma livre.',
        ],
      ],
    },
    {
      id: 'criterios',
      nav: 'Camadas e critérios',
      titulo: 'Quando há maior chance de resposta?',
      paginas: '57–59 · Quadros 23 e 24',
      chave:
        'No critério estudado para o Cerrado, m acima de 20% ou Ca abaixo de 0,5 cmolc/dm³ na subsuperfície indica maior probabilidade de resposta.',
      texto: `
        <p>Colete e interprete separadamente as camadas. A aula destaca 20–40 e 40–60 cm para culturas anuais e a investigação de 60–80 cm para perenes. Observe até onde as raízes da cultura podem explorar. Peça textura e os dados para calcular a saturação por Al.</p>
        <p class="formula">m (%) = 100 × Al / (SB + Al)</p>
        <p>O critério do capítulo é <mark>m maior que 20% ou Ca menor que 0,5 cmolc/dm³</mark>. Uma condição basta para indicar probabilidade de resposta no contexto estudado. Verifique o Ca isolado e a unidade. Meio cmolc corresponde a 5 mmolc.</p>
        ${tabela(
          ['Camada de exemplo', 'Ca em cmolc/dm³', 'm', 'Leitura'],
          [
            ['Talhão A', '0,30', '12%', 'Sinal pelo Ca baixo.'],
            ['Talhão B', '0,85', '35%', 'Sinal pela saturação alta de Al.'],
            ['Talhão C', '0,80', '10%', 'Sem sinal por esses dois critérios.'],
          ],
        )}
        <p>O diagnóstico químico vem antes da dose. Se o objetivo for apenas suprir S, use a recomendação nutricional de S, que pode exigir massa muito menor de produto.</p>`,
      exemplo: [
        'A média esconde o obstáculo',
        'Se Ca vale 2,0 em superfície e 0,2 logo abaixo, juntar volumes iguais daria perto de 1,1. A mistura esconderia o valor limitante de 0,2 em profundidade.',
      ],
      erros: [
        [
          'Exige-se que m supere 20% e Ca seja baixo simultaneamente.',
          'O conectivo da aula é “ou”. Uma condição já sinaliza possível resposta, sem prometer aumento da colheita.',
        ],
        [
          'O limite de Ca é 0,05 cmolc/dm³ e usa-se a soma Ca + Mg.',
          'O valor citado é 0,5 para Ca isolado. Cuidado também com a conversão de mmolc.',
        ],
      ],
    },
    {
      id: 'ng',
      nav: 'Dose, aplicação e risco',
      titulo: 'Por que não copiar as 3 t/ha do vizinho?',
      paginas: '51–59 · Equação 32',
      chave:
        'Depois do diagnóstico, estime a dose com a tabela ou equação indicada. Solos arenosos com baixa CTC têm maior risco de movimentação excessiva de bases.',
      texto: `
        <p>O capítulo apresenta métodos distintos. Na equação 32 para o Cerrado, a necessidade de gesso (NG) em t/ha é o percentual de argila multiplicado por um fator. Use 0,050 para anuais e 0,075 para perenes. Uma tabela por classes pode arredondar os resultados de outra maneira.</p>
        ${tabela(
          ['Argila', 'Anual em t/ha', 'Perene em t/ha'],
          [
            ['10%', '0,50', '0,75'],
            ['30%', '1,50', '2,25'],
            ['60%', '3,00', '4,50'],
          ],
        )}
        <p>Se a análise trouxer 300 g/kg de argila, converta para 30%. Outro critério se baseia no P-rem, que indica a capacidade de retenção de ânions. Menor P-rem geralmente sinaliza maior retenção. Use a tabela daquele método sem somar as estimativas.</p>
        <h3>O que muda com água e textura?</h3>
        <p>O gesso pode ser distribuído a lanço na superfície em associação ao planejamento da calagem. Chuva ou irrigação promovem a descida. O Ca pode deslocar Mg e K, que acompanham ânions. Em areia, pouca retenção e muita percolação elevam o risco de ultrapassar a zona radicular. Acompanhe as bases e o sulfato por camada.</p>`,
      exemplo: [
        'Compare com a dose para S',
        'Para um produto com 15% de S, fornecer 30 kg de S/ha exige 200 kg de produto/ha. Já 3 t/ha forneceriam 450 kg de S. A finalidade e a escala da conta mudaram. Os números ilustram o raciocínio do exercício.',
      ],
      erros: [
        [
          '3 t/ha são adequadas para qualquer cultura porque deram certo na fazenda vizinha.',
          'Na equação da aula, correspondem a uma anual com 60% de argila ou a uma perene com 40%, ainda dependendo do diagnóstico.',
        ],
        [
          'Quanto mais arenoso, maior a dose para compensar a lavagem.',
          'O risco de deslocar nutrientes abaixo das raízes aumenta com a baixa retenção. Os fatores da aula geram doses menores com menos argila.',
        ],
      ],
    },
  ],
  casos: [
    [
      'ng',
      'O produtor aplicou 3 t/ha de gesso em todos os talhões. Como avaliar?',
      'A decisão carece de diagnóstico. Separe talhões e profundidades, confira Ca e m, textura ou P-rem e cultura. Explique o efeito do cálcio e sulfato, compare doses e destaque o risco de deslocar Mg e K em solo arenoso.',
      'Lista V · 1 e prova de 2015.2, p. 16',
    ],
    [
      'criterios',
      'Quando a gessagem ganha importância e para que serve?',
      'Com barreira química abaixo da camada corrigida, baixo Ca ou saturação elevada por Al, a gessagem pode ampliar a exploração de água e nutrientes. Fornece Ca e S e pode reduzir a atividade tóxica de Al. Não substitui o calcário quando é necessário neutralizar a acidez superficial.',
      'Lista V · 12',
    ],
    [
      'mecanismos',
      'Como explicar o efeito do gesso se o pH quase não mudou?',
      'Cite entrada de Ca, diminuição de m, AlSO₄⁺, eventual complexo com F, aumento da força iônica e redução da atividade do Al³⁺. A adsorção de sulfato pode liberar OH⁻ localmente sem grande mudança no pH médio.',
      'Treino baseado na Final · 3',
    ],
    [
      'ng',
      'Uma cultura anual em solo com 400 g/kg de argila atenderia à conta de 3 t/ha?',
      'Converta para 40%. Se houver diagnóstico e for usada a equação 32, 40 × 0,050 = 2,0 t/ha para anual. O valor de 3,0 seria o resultado da conta para perene. A equação é regional.',
      'Exercício calculado · Aula 05',
    ],
  ],
}
