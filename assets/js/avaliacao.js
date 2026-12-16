guia['avaliacao'] = {
  nome: 'Avaliação da fertilidade',
  aula: '13',
  icone: 'prova',
  autor:
    'Reinaldo Bertola Cantarutti, Nairam Félix de Barros, Hermínia Emilia Prieto Martinez e Roberto Ferreira Novais',
  descricao:
    'Da coleta de solo à recomendação, aprenda a interpretar um laudo, distinguir correlação de calibração e calcular quanto comprar.',
  alt: 'Tubos de ensaio com extratos coloridos junto a uma pá com amostra de solo.',
  foco: 'A Final troca correlação por calibração e altera a definição de nível crítico. Nas abertas, explique onde coletar em culturas perenes e como transformar a recomendação por hectare em massa de cada produto.',
  secoes: [
    {
      id: 'modelo',
      nav: 'Etapas da avaliação',
      titulo: 'Como sair de uma amostra e chegar a uma decisão?',
      paginas: '2–6, 28–37',
      chave:
        'Amostragem representa o talhão. Análise gera um índice. O diagnóstico compara com referências. A recomendação traduz a limitação em fonte, dose, época e modo.',
      texto: `
        <p>Imagine que o laudo traga 8 mg/dm³ de fósforo. Falta saber de onde veio a amostra, qual extrator foi usado, quanto o solo retém e qual a cultura. Sem isso, um número preciso ainda pode levar à recomendação errada.</p>
        ${linha('Amostragem', 'Análise', 'Diagnóstico', 'Recomendação')}
        <p>A abordagem mais difundida na disciplina usa análise química do solo, classes de disponibilidade e tabelas calibradas para determinada região e cultura. A análise da planta acrescenta a informação sobre o que foi absorvido. O histórico e a inspeção do perfil ajudam a explicar por que os dois retratos às vezes diferem.</p>
        ${tabela(
          ['Pergunta', 'Fonte de informação'],
          [
            ['O que o solo pode oferecer?', 'Teor extraível, pH, matéria orgânica, textura e histórico.'],
            ['O que efetivamente chegou à planta?', 'Folhas ou outro tecido padronizado e sintomas.'],
            [
              'A produção responde ao nutriente?',
              'Ensaios com omissão ou doses crescentes e condições comparáveis.',
            ],
            ['Quanto devo fornecer?', 'Calibração regional, produção esperada, fontes e balanço.'],
          ],
        )}`,
      exemplo: [
        'É possível o teor do solo ser alto e o da folha baixo?',
        'Sim. Um solo com P alto em superfície pode secar enquanto as raízes ativas exploram outra camada. Confira localização do fertilizante, água, compactação, sanidade radicular e época da análise.',
      ],
      erros: [
        [
          'O laboratório mede diretamente tudo que a cultura absorverá na safra.',
          'O método fornece um índice da oferta em condições padronizadas. A absorção também depende da cultura e do ambiente.',
        ],
        [
          'Defina a dose antes de classificar a disponibilidade.',
          'Primeiro interprete o resultado nas referências do método. A dose se baseia nessa interpretação e na meta da cultura.',
        ],
      ],
    },
    {
      id: 'correlacao',
      nav: 'Correlação e calibração',
      titulo: 'Como escolher o método e depois definir doses?',
      paginas: '4–16',
      chave:
        'Correlação seleciona o índice que acompanha a resposta da planta. Calibração transforma esse índice em classes, níveis críticos e doses de adubo.',
      texto: `
        <h3>Primeira etapa, correlação</h3>
        <p>Escolha solos variados em teor do nutriente, mineralogia, textura e matéria orgânica. Compare extratores com indicadores da planta, como absorção ou produção relativa. Ensaios em vasos permitem estudar muitos solos. Mantenha os demais fatores adequados para isolar o efeito do nutriente. Avalie também repetibilidade, custo e facilidade de rotina.</p>
        <p class="formula">PR = 100 × produção sem o nutriente / produção com o nutriente</p>
        <p>Uma PR baixa indica maior limitação pelo elemento omitido, se o tratamento completo for uma boa referência. Um bom índice costuma aumentar quando aumenta a produção relativa sem adubação e diminuir quando a resposta adicional é grande.</p>
        <h3>Segunda etapa, calibração</h3>
        <p>Com o método escolhido, conduza ensaios de resposta a doses em condições representativas de campo. Relacione o teor inicial às curvas de produção, identifique o nível crítico e delimite classes. Depois estime doses por classe, cultura, produtividade e critério econômico.</p>
        <p>A mesma substância extratora pode funcionar em um conjunto de solos e exigir estratificação em outro. O uso de classes de P-rem na avaliação de P e S é um exemplo.</p>`,
      exemplo: [
        'Dois campos e duas respostas',
        'Em A, a omissão de P produz 3 t/ha e a parcela completa 5. PR = 60%. Em B, 4,75 e 5 resultam em 95%. A respondeu mais ao P. Para decidir quantos kg aplicar, faltam curvas com doses e análise econômica.',
      ],
      erros: [
        [
          'Correlação define a dose e calibração escolhe o extrator.',
          'A questão inverteu as etapas. Primeiro teste o índice, depois estabeleça referências e doses.',
        ],
        [
          'Uma correlação forte em poucos vasos garante recomendação para toda a região.',
          'Falta representar solos e condições agrícolas, validar em campo e calibrar intervalos e doses.',
        ],
      ],
    },
    {
      id: 'critico',
      nav: 'Nível crítico e lei do mínimo',
      titulo: 'Quando uma resposta ao adubo é provável?',
      paginas: '10–17, 53–55, 62',
      chave:
        'Nível crítico é um teor de referência que separa maior e menor probabilidade de resposta. A lei do mínimo explica por que outro fator pode impedir o ganho esperado.',
      texto: `
        <p>Nos exemplos de solo, o <mark>nível crítico (NC)</mark> pode ser associado a cerca de 80 a 90% da produção máxima. No diagnóstico foliar é comum a referência de 90%. Identifique o eixo do gráfico. O nível crítico é um <b>teor</b>, e a dose é a quantidade aplicada.</p>
        ${tabela(
          ['Faixa', 'Interpretação'],
          [
            ['Abaixo da referência', 'A limitação é mais provável. O ganho potencial costuma ser maior.'],
            ['Próxima da suficiência', 'O ganho por dose adicional tende a cair. Avalie manutenção.'],
            ['Bem acima', 'Pode haver consumo de luxo ou desequilíbrio e, em excesso, toxidez.'],
          ],
        )}
        <p>A <b>lei do mínimo</b> diz que o recurso mais limitado em relação à demanda restringe a produção. Um teor abaixo do crítico sugere uma limitação, mas adubar só esse elemento pode não resolver outra deficiência simultânea.</p>
        <p>A dose de máxima produção física é a do topo da curva. A dose de máxima eficiência econômica depende da relação entre o preço do insumo e o valor do produto. Em uma curva de incrementos decrescentes, o ótimo econômico costuma vir antes do máximo físico.</p>`,
      exemplo: [
        'O último saco vale a pena?',
        'Se mais R$ 180 de insumo elevam a receita em R$ 120, a produção subiu, mas a margem caiu R$ 60. O rendimento máximo e o melhor retorno não precisam coincidir.',
      ],
      erros: [
        [
          'Nível crítico é o ponto de 100% da produção máxima.',
          'O critério da aula costuma trabalhar com uma fração próxima do máximo e com a chance de resposta.',
        ],
        [
          'Acima do nível crítico nunca se aplica nutriente.',
          'Pode haver adubação de manutenção para repor exportações. A resposta imediata e a sustentabilidade do estoque são perguntas distintas.',
        ],
      ],
    },
    {
      id: 'amostra',
      nav: 'Amostragem de solo',
      titulo: 'Como evitar uma média que não representa ninguém?',
      paginas: '17–28 · Figura 11',
      chave:
        'Separe glebas homogêneas e camadas. Reúna amostras simples de mesmo volume em uma composta. Em perenes, a faixa fertilizada e a entrelinha não devem ser misturadas indiscriminadamente.',
      texto: `
        <p>Uma <b>gleba homogênea</b> reúne solo, relevo, drenagem, cor, uso, idade da cultura e histórico de manejo semelhantes. Um talhão com baixada úmida e encosta arenosa pode exigir duas glebas. Não misture uma mancha problemática com a área normal se a pergunta é diagnosticar a mancha.</p>
        <h3>Do campo ao laboratório</h3>
        <p>Defina o objetivo e a profundidade. Percorra pontos distribuídos pela gleba. Evite locais atípicos, como concentração de esterco, salvo quando forem o alvo. Remova resíduos soltos sem raspar a camada mineral. Use ferramenta limpa e retire volumes iguais. Cada ponto produz uma amostra simples.</p>
        <p>Misture as simples da mesma gleba e profundidade em recipiente limpo. Retire a porção representativa, identifique área, profundidade, cultura, data e manejo e siga as orientações do laboratório. Coletas de 0–20 e 20–40 cm têm destinos separados.</p>
        <p>O número de pontos depende da variabilidade e da precisão desejada. Cerca de 20 é uma referência didática frequente. A aula discute faixas maiores e menores. A variabilidade do P pode superar a do pH por causa das linhas de adubação. Repetir a leitura da mesma amostra reduz dúvida analítica, mas não conserta uma coleta enviesada.</p>
        <h3>Onde coletar em perenes?</h3>
        <p>Em pomar estabelecido, represente a faixa adubada, normalmente na projeção da copa. Se houver fertirrigação, localize a faixa molhada e siga o protocolo correspondente. Entrelinhas com cultivo ou manejo próprio formam outra unidade. Para a implantação, a área ainda sem copas deve ser caracterizada antes do preparo.</p>`,
      exemplo: [
        'Uma faixa de 20 em 80 cm',
        'No exemplo de cultura anual em linhas, uma faixa adubada de 20 cm em espaçamento de 80 ocupa 25% da largura. Para representar a área toda com 20 amostras de igual volume, seriam 5 na faixa e 15 fora. Esse exemplo tem objetivo diferente da coleta dirigida sob a copa.',
      ],
      erros: [
        [
          'Basta aumentar o número de pontos em proporção direta aos hectares.',
          'A heterogeneidade e a precisão desejada governam a quantidade. Primeiro verifique se é preciso dividir a área.',
        ],
        [
          'Misture sob a copa e entrelinha para obter o teor médio do pomar.',
          'A mistura pode diluir a informação da faixa manejada. Na situação da aula, trate separadamente a entrelinha de manejo distinto.',
        ],
      ],
    },
    {
      id: 'recomendacao',
      nav: 'Tabelas e balanço',
      titulo: 'Como transformar a classe em adubação?',
      paginas: '28–48',
      chave:
        'Use a tabela da cultura, região e método. O balanço compara a demanda e o suprimento esperado. Converta a necessidade em massa de fonte e desconte nutrientes acompanhantes.',
      texto: `
        <p>Uma tabela combina a classe do laudo com a planta e a meta de produção. Antes de ler a linha, confira unidade, profundidade, extrator, textura ou P-rem e estágio da cultura. A classe do P por Mehlich-1 pode variar com o tamponamento. A de K pode depender da CTC.</p>
        <p>Os modelos de balanço, como FERTICALC e NUTRICALC, organizam a demanda para a produção desejada e o suprimento do solo, resíduos e outros aportes. Consideram eficiência de recuperação e, conforme o sistema, a manutenção do estoque. A fórmula abaixo apenas ilustra o raciocínio.</p>
        <p class="formula">Dose do nutriente = (demanda − oferta) / recuperação</p>
        <p>Se a tabela já fornece dose calibrada de fertilizante, evite corrigir de novo pela recuperação. Modelos mecanísticos incluem detalhes como difusão, fluxo de massa e exploração pelas raízes.</p>
        <h3>Como apresentar o resultado</h3>
        <p>Declare a base, como kg/ha de K₂O, e separe produto por hectare de quantidade para a gleba. Em pomar, diferencie gramas por planta e quilogramas por hectare. Indique se a aplicação é de plantio, formação ou produção e se a dose é total ou por parcela.</p>`,
      exemplo: [
        'Do balanço à fonte comercial',
        'Uma cultura demanda 90 kg/ha e o sistema oferece 60. Com recuperação hipotética de 50%, o aporte calculado é (90 − 60) ÷ 0,50 = 60 kg/ha do nutriente. Se a fonte entrega 20% nessa mesma base, use 60 ÷ 0,20 = 300 kg de produto por hectare.',
      ],
      erros: [
        [
          'O valor extraído em mg/dm³ é a dose que precisa ser aplicada em kg/ha.',
          'Teor extraído é um índice calibrado. Mesmo a conversão para estoque em um volume de solo não informa diretamente a resposta ao adubo.',
        ],
        [
          'Se a fonte fornece N e P, basta contabilizar o nutriente usado para escolhê-la.',
          'Some todas as entradas. O N de MAP, por exemplo, pode reduzir o complemento de ureia.',
        ],
      ],
    },
    {
      id: 'foliar',
      nav: 'Diagnose visual e foliar',
      titulo: 'Quando a planta contradiz o laudo?',
      paginas: '49–65',
      chave:
        'A análise foliar integra a absorção real. Compare o mesmo tecido, posição e estádio com uma referência. Deficiência oculta e diluição podem enganar o diagnóstico visual.',
      texto: `
        <p>A limitação nutricional pode reduzir o crescimento antes de produzir sinais visíveis. É a <b>fome oculta</b>. Quando aparece clorose, parte do potencial de rendimento pode já ter sido perdida. Ainda cabe avaliar se a correção beneficia os tecidos novos e o restante do ciclo.</p>
        ${tabela(
          ['Observação', 'Hipótese a verificar'],
          [
            ['Folha velha com clorose geral', 'N, por remobilização.'],
            ['Folha velha com clorose internerval', 'Mg. Em folha nova, considere Fe e Mn.'],
            ['Margem basal necrosada', 'K, distinguindo salinidade ou lesão por aplicação.'],
            ['Meristema danificado', 'Ca ou B. Verifique também raízes, flores e frutos.'],
          ],
        )}
        <p>Siga o protocolo da espécie quanto a folha, posição, estádio e número de plantas. Mantenha separadas as amostras de áreas afetadas e sadias. Evite contaminação com poeira ou pulverizações e encaminhe conforme instruções de preparo do laboratório.</p>
        <p><b>Concentração</b> é quantidade dividida pela massa do tecido. Se a planta cresce rapidamente, a concentração pode cair apesar de maior absorção. A planta pequena pode apresentar o inverso. Confira teor, conteúdo total e desenvolvimento ao mesmo tempo.</p>`,
      exemplo: [
        'Diluição em números',
        'Uma planta com 100 g de matéria seca e 2 g de N tem 2% de N. Outra com 200 g e 3 g tem 1,5%. A segunda acumulou mais N, embora o teor seja menor. Não use só o percentual para inferir o que foi absorvido.',
      ],
      erros: [
        [
          'Sem sintoma visível não existe deficiência.',
          'A produção pode começar a cair antes dos sinais típicos. Use análise e acompanhamento em época útil.',
        ],
        [
          'Qualquer folha serve para comparar com o padrão da cultura.',
          'Idade, posição, variedade e fase fenológica alteram o teor. A referência exige amostra equivalente.',
        ],
      ],
    },
    {
      id: 'indices-folha',
      nav: 'DOP, DRIS e CND',
      titulo: 'Como interpretar índices nutricionais?',
      paginas: '61–76',
      chave:
        'Faixas e DOP comparam teores a referências. DRIS avalia relações entre nutrientes. CND trata a composição do tecido como um conjunto.',
      texto: `
        ${tabela(
          ['Método', 'Pergunta respondida'],
          [
            [
              'Nível crítico e suficiência',
              'O teor está abaixo de um limite ou dentro da faixa de referência?',
            ],
            [
              'Fertigrama',
              'Ao reunir os resultados em gráfico, quais nutrientes se afastam da faixa desejada?',
            ],
            ['DOP', 'Qual é o desvio percentual de cada teor em relação ao ótimo adotado?'],
            [
              'Kenworthy',
              'Como comparar o teor à norma levando em conta a variabilidade da população de referência?',
            ],
            [
              'DRIS',
              'Como as relações entre pares de nutrientes diferem das normas de lavouras de referência?',
            ],
            [
              'CND',
              'Como cada componente se relaciona à média geométrica da composição e ao padrão de referência?',
            ],
          ],
        )}
        <p class="formula">DOP = 100 × (teor observado / teor ótimo) − 100</p>
        <p>No DRIS, índices negativos apontam insuficiência relativa e positivos podem indicar excesso relativo. Compare a ordem das limitações e a intensidade do desequilíbrio. Na CND entram também os componentes restantes da matéria seca e as relações logarítmicas. Um índice sozinho não fornece a dose em kg/ha.</p>
        <p>Outros recursos incluem análises de frações solúveis e medidas indiretas como o clorofilômetro. Um indicador rápido precisa de referência e época de medição adequada.</p>`,
      exemplo: [
        'Leia o sinal do DOP',
        'Com padrão de 25 g/kg e resultado 20, DOP = 100 × 20/25 − 100 = −20%. Para 30, seria +20%. O primeiro está 20% abaixo do padrão. Isso não determina que a adubação deva subir 20%.',
      ],
      erros: [
        [
          'DRIS compara apenas a concentração absoluta de um nutriente com uma faixa.',
          'A característica central é usar relações entre nutrientes e uma população de referência.',
        ],
        [
          'Um índice negativo já informa a quantidade de fertilizante que falta.',
          'O desvio aponta uma hipótese de desequilíbrio. Para recomendar, combine análise, resposta e sistema de produção.',
        ],
      ],
    },
    {
      id: 'quiabo',
      nav: 'Laudo resolvido de quiabo',
      titulo: 'Como começar o exercício dos 14 hectares?',
      paginas: '37–48 · Lista Completa, p. 19',
      chave:
        'No exemplo do quiabo, os cátions estão em mmolc/dm³. Divida por 10 antes das contas em cmolc/dm³. Calcule por camada e só depois multiplique a dose comercial pela área.',
      texto: `
        <p>O modelo da página 19 traz 14 hectares em Barreiras e calcário dolomítico com PRNT de 75%. A análise de 0–20 cm apresenta pH 4,5, P de 5,5 mg/dm³ e argila de 150 g/kg, equivalente a 15%. O P não entra na soma de bases. Inclua Na na convenção usada neste exemplo.</p>
        ${tabela(
          ['Dados já convertidos em cmolc/dm³', '0–20 cm', '20–40 cm'],
          [
            ['Ca, Mg', '0,59 e 0,25', '0,468 e 0,08'],
            ['K, Na', '0,066 e 0,040', '0,025 e 0,070'],
            ['Al, H+Al', '1,05 e 4,27', '1,275 e 5,50'],
            ['SB', '0,946', '0,643'],
            ['t = SB + Al', '1,996', '1,918'],
            ['T = SB + (H+Al)', '5,216', '6,143'],
            ['V = 100 × SB / T', '18,14%', '10,47%'],
            ['m = 100 × Al / t', '52,61%', '66,48%'],
          ],
        )}
        <p>A superfície apresenta baixa saturação por bases. Em 20–40 cm, Ca = 0,468 e m ≈ 66,5% justificam investigar o ambiente radicular. Não some as duas camadas para calcular uma aplicação de superfície.</p>
        <h3>Como terminar a recomendação com a tabela de prova</h3>
        <p>Escolha a meta de V e as doses para quiabo no manual indicado. Verifique a classe de P pelo método e textura e converta o K se a tabela usar mg/dm³. Aqui, 0,066 × 391 ≈ 25,8 mg/dm³ de K. Confira Cu, Fe, Mn e Zn nas respectivas classes. Só indique os que a interpretação justificar.</p>
        <p>Para cada fonte, divida a dose pela fração garantida e multiplique por 14. Confira o S já fornecido pelos sulfatos e pelo superfosfato simples. Discuta incorporação do corretivo na implantação, P no plantio e parcelamento de N e K conforme o manual e o risco de lixiviação. A folha isolada não traz a tabela específica de adubação do quiabo nem as garantias de todos os produtos.</p>`,
      exemplo: [
        'Conta ilustrativa com V desejado de 60%',
        'Usando apenas a camada superficial e essa meta hipotética, NC = 0,60 × 5,216 − 0,946 = 2,1836 t/ha. A PRNT 75%, QC = 2,1836 ÷ 0,75 = 2,91 t/ha. Sem arredondar antes do final, o total para 14 ha é 40,76 t. Substitua 60% pela meta fornecida na prova.',
      ],
      erros: [
        [
          'O Ca superficial é 5,9 cmolc/dm³.',
          'O enunciado usa mmolc/dm³ na linha de cátions. O valor convertido é 0,59. Ignorar o fator dez multiplica a dose por dez.',
        ],
        [
          'Todos os fertilizantes disponíveis no enunciado precisam ser aplicados.',
          'Disponibilidade para compra não prova necessidade. A decisão depende da classe, da cultura e das demais fontes já contabilizadas.',
        ],
      ],
    },
  ],
  casos: [
    [
      'correlacao',
      'Diferencie correlação e calibração e descreva os experimentos.',
      'Na correlação, compare métodos em solos variados com resposta ou absorção pela cultura, mantendo outros fatores adequados. Na calibração, use ensaios com doses e solos representativos para estabelecer níveis críticos, classes e recomendações ligadas à resposta física e econômica.',
      'Lista XIII · 1',
    ],
    [
      'amostra',
      'Como amostrar uma cultura perene para recomendar corretivos e fertilizantes?',
      'Separe glebas por solo, idade, manejo e histórico. Em pomar estabelecido, represente a projeção da copa ou faixa adubada, distribua pontos e forme compostas separadas por profundidade. Identifique cada amostra. A entrelinha de manejo diferente deve ser tratada à parte.',
      'Lista XIII · 2',
    ],
    [
      'critico',
      'Qual é a relação entre nível crítico e lei do mínimo?',
      'O nível crítico separa probabilidades de resposta. Abaixo dele, aquele nutriente é candidato a limitante. Pela lei do mínimo, outro recurso ainda mais escasso pode impedir que a adubação isolada aumente a produção.',
      'Lista XIII · 3',
    ],
    [
      'quiabo',
      'Como preencher o laudo e chegar ao total de calcário para 14 ha?',
      'Divida as cargas em mmolc por 10. Na superfície, SB = 0,946, t = 1,996 e T = 5,216. V = 18,14% e m = 52,61%. Calcule NC = T × V desejado/100 − SB. Divida pela fração 0,75 do PRNT e multiplique por 14. A meta de V deve vir do manual adotado.',
      'Modelo de recomendação · p. 19',
    ],
    [
      'indices-folha',
      'DOP de −20% significa aplicar 20% a mais?',
      'Não. O teor observado corresponde a 80% da referência. Reavalie tecido, fase, crescimento e balanço com os demais elementos. A dose depende da oferta do solo e da resposta calibrada.',
      'Treino · Aula 13, pp. 67–69',
    ],
  ],
}
