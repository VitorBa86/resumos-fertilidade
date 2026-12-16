guia.nitrogenio = {
  nome: 'Nitrogênio',
  aula: '07',
  icone: 'molecula',
  autor: 'Heitor Cantarella',
  descricao:
    'Siga o nitrogênio da atmosfera até as raízes e aprenda a identificar o que muda com a palha, a chuva e o manejo da ureia.',
  alt: 'Raízes de uma planta de soja com nódulos rosados e vagens verdes.',
  foco: 'A Lista Completa pede explicações para situações de campo. Identifique a forma de N, a condição do solo, o processo e a consequência. A Avaliação Final também aborda os efeitos do excesso de N.',
  secoes: [
    {
      id: 'formas',
      nav: 'Formas e funções',
      titulo: 'Por que falta N se ele está no ar?',
      paginas: '1–7, 62–65',
      chave:
        'O maior estoque de N do solo é orgânico. A planta absorve principalmente NH₄⁺ e NO₃⁻. A deficiência costuma aparecer nas folhas velhas.',
      texto: `
        <p>O ar contém muito <mark>nitrogênio molecular (N₂)</mark>. Os dois átomos estão unidos por uma ligação tripla que a planta não consegue romper sozinha. Suas raízes obtêm N principalmente como <b>amônio (NH₄⁺)</b> e <b>nitrato (NO₃⁻)</b>.</p>
        ${fluxo(['folhas', 'Reserva', 'Resíduos e húmus guardam N orgânico.'], ['microbios', 'Transformação', 'Micróbios liberam e convertem N mineral.'], ['raiz', 'Absorção', 'Raízes captam amônio e nitrato.'])}
        <p>O N faz parte de aminoácidos e proteínas, de ácidos nucleicos e da clorofila. Quando ele falta, diminui a produção de clorofila e a folha amarelece. Como o nutriente é redistribuído para tecidos novos, o sintoma costuma começar nas <b>folhas mais velhas</b>.</p>
        ${tabela(
          ['Forma', 'Onde aparece', 'O que lembrar'],
          [
            [
              'N orgânico',
              'Proteínas, húmus e biomassa',
              'Grande reserva. Cerca de 95% do N do solo em muitos casos.',
            ],
            ['NH₄⁺ · amônio', 'Solução e cargas negativas', 'Cátion que pode ficar retido na CTC.'],
            ['NO₂⁻ · nitrito', 'Etapa intermediária', 'Costuma durar pouco em solo bem aerado.'],
            [
              'NO₃⁻ · nitrato',
              'Água no solo',
              'Ânion móvel, acompanha a água até as raízes ou abaixo delas.',
            ],
            ['NH₃ · amônia', 'Em equilíbrio com NH₄⁺', 'Forma sem carga que pode escapar como gás.'],
          ],
        )}
        <p>O nitrato absorvido é reduzido a nitrito pela nitrato redutase, que contém molibdênio, e depois a amônio pela nitrito redutase. O N entra em aminoácidos. Sem enxofre suficiente, falta matéria-prima para produzir os aminoácidos cisteína e metionina. Isso também limita a síntese de proteínas.</p>
        <p>O excesso de N pode estimular crescimento vegetativo exuberante, atrasar a maturação e favorecer o acamamento, quando os caules se dobram e a lavoura tomba.</p>`,
      exemplo: [
        'Milho amarelo ou milho arroxeado?',
        'Folhas inferiores amarelando em V a partir da ponta, junto à nervura central, sugerem falta de N no milho. Tons arroxeados em folhas mais antigas podem indicar P. Examine raízes, temperatura e histórico antes de fechar o diagnóstico.',
      ],
      erros: [
        [
          'A maior parte do N total do solo está pronta para absorção como nitrato.',
          'Grande parte está na MOS e depende da atividade microbiana. Estoque total e oferta imediata são medidas diferentes.',
        ],
        [
          'O excesso de N reduz o crescimento da parte aérea e por isso causa acamamento.',
          'A troca é “reduz”. Crescimento vegetativo excessivo pode aumentar a predisposição ao acamamento.',
        ],
      ],
    },
    {
      id: 'fixacao',
      nav: 'Fixação biológica',
      titulo: 'Como o N₂ entra no sistema',
      paginas: '1–4, 20–22, 41',
      chave:
        'A nitrogenase de microrganismos converte N₂ em amônia. Na soja, bactérias associadas às raízes formam nódulos e recebem carbono da planta.',
      texto: `
        <p>Na <b>fixação biológica de nitrogênio (FBN)</b>, microrganismos capazes de fixar N₂ usam energia e elétrons para convertê-lo em amônia. Em meio celular, grande parte fica como amônio e é assimilada em moléculas orgânicas.</p>
        ${linha('N₂ do ar', 'Nitrogenase', 'NH₃ / NH₄⁺', 'Aminoácidos')}
        <p>Em leguminosas como a soja, bactérias do gênero <i>Bradyrhizobium</i> podem viver em nódulos nas raízes. A planta fornece compostos de carbono. As bactérias fornecem N fixado. A inoculação introduz estirpes compatíveis com a cultura.</p>
        <ul><li><b>Energia.</b> Fixar N₂ custa ATP. Falta de P, seca ou pouco suprimento de carboidratos podem limitar a simbiose.</li><li><b>Oxigênio.</b> A nitrogenase é sensível ao O₂. A leghemoglobina mantém baixo o oxigênio livre nos nódulos e facilita seu fornecimento à respiração.</li><li><b>Micronutrientes.</b> A nitrogenase mais comum contém Fe e Mo. O cobalto participa do metabolismo dos rizóbios.</li></ul>
        <p>Também há fixadores de vida livre e associativos. O N entra ainda por deposições atmosféricas e por fertilizantes. Na fixação industrial, N₂ e hidrogênio originam amônia pelo processo Haber-Bosch, ponto de partida de várias fontes nitrogenadas.</p>`,
      exemplo: [
        'Soja bem nodulada',
        'Ao cortar um nódulo, a cor rosada interna sugere presença de leghemoglobina e atividade. Uma simbiose eficiente pode suprir grande parte da demanda de N da soja. A simples presença de nódulos não mede quanto N foi fixado.',
      ],
      erros: [
        [
          'A folha da soja fixa N₂ diretamente.',
          'Quem possui nitrogenase é o microrganismo. A leguminosa sustenta a associação.',
        ],
        [
          'Transformar nitrato em N₂ é fixação biológica.',
          'Esse é o sentido da desnitrificação. Na fixação, o N₂ é a entrada.',
        ],
      ],
    },
    {
      id: 'transformacoes',
      nav: 'Mineralização e nitrificação',
      titulo: 'Como o N muda de forma no solo',
      paginas: '7–16, 65',
      chave:
        'Amonificação libera NH₄⁺. Imobilização incorpora N mineral à biomassa. Nitrificação oxida NH₄⁺ até NO₃⁻ e produz H⁺.',
      texto: `
        <p>Comece pelo resíduo. Enzimas quebram proteínas em moléculas menores. A remoção dos grupos nitrogenados libera amônia, que em condições comuns do solo se converte sobretudo em amônio. Essa etapa é a <b>amonificação</b>, parte da mineralização do N orgânico.</p>
        <p>Ao crescer, microrganismos também consomem NH₄⁺ e NO₃⁻. Essa <b>imobilização</b> reduz o N mineral livre. O efeito líquido depende da relação entre carbono e nitrogênio do substrato.</p>
        ${tabela(
          ['Material', 'C/N de exemplo', 'Saldo inicial provável'],
          [
            ['Leguminosa jovem', '15', 'Liberação líquida de N mineral.'],
            ['Mistura de resíduos', '25', 'Imobilização e mineralização semelhantes.'],
            ['Palha de gramínea madura', '60', 'Imobilização líquida, se o C for acessível.'],
          ],
        )}
        <h3>Depois, com oxigênio, vem a nitrificação</h3>
        <ol><li><b>Nitritação.</b> Amônio é oxidado a nitrito. A aula usa <i>Nitrosomonas</i> como exemplo.</li><li><b>Nitratação.</b> Nitrito é oxidado a nitrato. Um exemplo clássico é <i>Nitrobacter</i>.</li></ol>
        <p class="formula">NH₄⁺ + 2 O₂ → NO₃⁻ + 2 H⁺ + H₂O</p>
        <p>O microrganismo obtém energia por oxidação. O solo ganha acidez e uma forma de N mais móvel. Temperatura favorável, umidade sem saturação e aeração aceleram a transformação. Alagamento restringe O₂ e reduz a nitrificação na camada inundada.</p>
        <p>Na rizosfera, a absorção predominante de NH₄⁺ tende a acidificar o meio e a de NO₃⁻ tende a alcalinizá-lo, pelo balanço de cargas da raiz. Esse efeito é distinto da produção microbiana de H⁺.</p>`,
      exemplo: [
        'Dois fluxos, um saldo',
        'Em uma semana, microrganismos mineralizam 18 kg de N/ha e imobilizam 25. O saldo é 18 − 25 = −7 kg de N mineral/ha. Sem outras entradas ou perdas, esses 7 kg estão na biomassa.',
      ],
      erros: [
        [
          'A nitrificação produz amônio a partir da matéria orgânica.',
          'Esse primeiro passo é amonificação. A nitrificação começa com o N amoniacal e termina em nitrato.',
        ],
        [
          'Com pouco oxigênio, a nitrificação acelera.',
          'A nitrificação clássica exige O₂. Pouco O₂ favorece outras vias, como a desnitrificação quando há nitrato.',
        ],
      ],
    },
    {
      id: 'perdas',
      nav: 'Perdas de nitrogênio',
      titulo: 'Para onde o nitrogênio foi?',
      paginas: '16–20, 22–40',
      chave:
        'Água descendo pode levar NO₃⁻. Pouco O₂ favorece a desnitrificação. Ureia exposta e pH elevado favorecem perda de NH₃.',
      texto: `
        <p>Para acertar a questão, procure duas pistas juntas. <b>Qual forma de N está presente e o que aconteceu com a água?</b> A chuva pode incorporar ureia, carregar nitrato para baixo ou deixar o solo sem oxigênio.</p>
        ${tabela(
          ['Processo', 'Pista no enunciado', 'Destino'],
          [
            [
              'Lixiviação',
              'Solo permeável, nitrato e água percolando abaixo das raízes.',
              'NO₃⁻ dissolvido vai para camadas profundas.',
            ],
            [
              'Desnitrificação',
              'Nitrato, pouco O₂ e carbono aproveitável por microrganismos.',
              'Formam-se gases como N₂O e N₂.',
            ],
            [
              'Volatilização',
              'Ureia na superfície, urease ativa e aumento local de pH.',
              'NH₃ escapa para o ar.',
            ],
            [
              'Exportação',
              'Grãos, forragem ou outros produtos retirados.',
              'O N contido na colheita sai do talhão.',
            ],
          ],
        )}
        <h3>Por que o nitrato acompanha a água?</h3>
        <p>A maior parte das superfícies de troca tem carga negativa. Elas atraem NH₄⁺ e retêm pouco NO₃⁻. Em alguns subsolos tropicais, cargas positivas podem reter ânions. O risco de lixiviação cresce se chover além da capacidade de armazenamento e as raízes ainda forem pequenas.</p>
        <h3>Por que há gás mesmo sem ureia?</h3>
        <p>Quando falta O₂, alguns microrganismos usam o nitrato como receptor de elétrons na respiração. A sequência de redução pode ser interrompida antes do final.</p>
        ${linha('NO₃⁻', 'NO₂⁻', 'NO', 'N₂O', 'N₂')}
        <p>O N₂O contribui para o efeito estufa e também pode surgir durante a nitrificação. Nitrato lixiviado pode atingir águas subterrâneas. Há ainda perdas por erosão, escoamento, queima de resíduos e emissão de amônia pelas folhas em certas condições.</p>`,
      exemplo: [
        'Chuva em dois solos',
        'Em areia drenada, água que passa rapidamente pelo perfil pode levar nitrato para longe das raízes. Em uma baixada saturada rica em carbono, com nitrato e pouco O₂, os microrganismos podem convertê-lo em gases. A mesma chuva criou riscos diferentes.',
      ],
      erros: [
        [
          'Se o solo está molhado, toda perda é lixiviação.',
          'A lixiviação exige fluxo para baixo. Solo saturado, parado e com pouco oxigênio sugere desnitrificação se houver NO₃⁻.',
        ],
        [
          'O NH₄⁺ escapa do solo na forma de gás amônio.',
          'A forma volátil é NH₃, a amônia sem carga. NH₄⁺ permanece como íon até mudar de forma.',
        ],
      ],
    },
    {
      id: 'ureia',
      nav: 'Ureia e volatilização',
      titulo: 'Quando a ureia perde eficiência',
      paginas: '30–38, 42–46, 51–56',
      chave:
        'A urease acelera a hidrólise da ureia. O pH sobe ao redor do grânulo e favorece NH₃. Incorporar com solo ou água suficiente reduz a exposição.',
      texto: `
        <p>A ureia contém N na forma <b>amídica</b>. Com umidade, a enzima urease acelera a hidrólise. Essa reação consome H⁺ e eleva temporariamente o pH na vizinhança do grânulo. Até um solo inicialmente ácido pode apresentar um pequeno ponto alcalino.</p>
        <p class="formula">NH₄⁺ ⇌ NH₃ + H⁺</p>
        <p>Com menos H⁺ livre, o equilíbrio favorece a forma NH₃. Na superfície ela pode se dispersar no ar. Em contato mais profundo com o solo, há mais chance de a amônia receber H⁺ e ficar retida como NH₄⁺.</p>
        <ul><li><b>Palhada.</b> Pode apresentar alta atividade de urease e separar o grânulo da fração mineral que reteria o amônio.</li><li><b>Calor, umidade e vento.</b> Umidade inicia a hidrólise. Calor e circulação de ar podem intensificar a perda. Em solo muito seco a reação fica lenta até que chegue água.</li><li><b>Chuva depois da aplicação.</b> Uma garoa pode ativar a hidrólise sem levar a ureia ao solo. Água suficiente para incorporar ajuda a protegê-la. Uma chuva forte com enxurrada traz outro risco.</li></ul>
        <p>O manejo inclui incorporar quando viável, sincronizar a aplicação com irrigação ou chuva que transporte o produto para dentro do solo, ou usar fonte adequada às condições. Um inibidor de urease, como NBPT, retarda a reação e amplia a janela para incorporação.</p>`,
      exemplo: [
        'Ureia e sulfato deram resultados iguais em uma fazenda e diferentes em outra',
        'Na primeira, uma irrigação incorporou a ureia logo depois da aplicação. Na segunda, ela ficou sobre palha úmida em dia quente e perdeu NH₃. A igual dose de N, o sulfato de amônio pode render mais na segunda área. Verifique também se a cultura respondeu ao enxofre do sulfato.',
      ],
      erros: [
        [
          'Se o solo é ácido, a ureia superficial não volatiliza.',
          'O pH junto ao grânulo pode subir mesmo quando a média do solo é ácida.',
        ],
        [
          'Qualquer garoa depois da aplicação evita perdas.',
          'Pouca água pode iniciar a reação sem incorporar a ureia. O destino da água e o momento da aplicação importam.',
        ],
      ],
    },
    {
      id: 'fontes',
      nav: 'Fontes e acidificação',
      titulo: 'Qual adubo acidifica mais?',
      paginas: '13–16, 41–56 · Quadros 8 e 9',
      chave:
        'Por kg de N, o sulfato de amônio tem maior potencial acidificante que a ureia. A hidrólise consome parte da acidez que a nitrificação depois produz.',
      texto: `
        <p>Separe dois momentos. Primeiro, a hidrólise da ureia consome H⁺ e eleva o pH local. Depois, o amônio é nitrificado, liberando dois H⁺ por NH₄⁺ oxidado. O balanço final pode ser acidificante mesmo com a elevação inicial.</p>
        ${tabela(
          ['Fonte', 'Teor de N na aula', 'Característica'],
          [
            ['Ureia', '45–46%', 'Amídica. Forma N amoniacal após hidrólise.'],
            ['Sulfato de amônio', '21%', 'Amoniacal. Também fornece cerca de 23% de S no Quadro 8.'],
            ['Nitrato de amônio', '33%', 'Parte amoniacal e parte nítrica.'],
            ['Nitrato de potássio', '13%', 'Nítrica. Fornece também K.'],
            ['Nitrato de cálcio', '15–16%', 'Nítrica. Fornece também Ca.'],
          ],
        )}
        <p>O sulfato de amônio já fornece NH₄⁺, sem a etapa alcalinizante da ureia. O Quadro 9 estima <b>5,35 kg de CaCO₃ equivalente por kg de N</b> para o sulfato contra <b>1,80</b> para a ureia. São índices de acidez potencial. A mudança real de pH depende do tamponamento, da absorção e das perdas de bases.</p>
        <h3>Três formas de controlar o tempo</h3>
        <ul><li><b>Inibidor de urease.</b> Atrasa a conversão da ureia e reduz o risco imediato de NH₃.</li><li><b>Inibidor de nitrificação.</b> Atrasa a passagem de amônio a nitrato, reduzindo a exposição do NO₃⁻ a perdas.</li><li><b>Liberação controlada.</b> Um revestimento regula a saída do nutriente. O efeito depende do produto e do ambiente.</li></ul>`,
      exemplo: [
        'Compare a mesma dose de N',
        'Para representar 90 kg de N, seriam 90 ÷ 0,45 = 200 kg de ureia a 45% ou 90 ÷ 0,21 ≈ 429 kg de sulfato a 21%. O equivalente de acidez seria 162 contra 481,5 kg de CaCO₃. É uma comparação de fontes, sem prescrever calagem.',
      ],
      erros: [
        [
          'A ureia já contém N amoniacal no grânulo.',
          'O N é amídico. O produto se comporta como fonte amoniacal depois da hidrólise.',
        ],
        [
          'A ureia acidifica mais por ter maior porcentagem de N.',
          'Compare por kg de N. A concentração muda a massa de produto necessária e não determina sozinha a acidez por unidade de nutriente.',
        ],
      ],
    },
    {
      id: 'arroz',
      nav: 'Arroz inundado e pH',
      titulo: 'Do arroz irrigado ao exemplo do limão',
      paginas: '16–20, 30–31, 39–40 · Lista VII',
      chave:
        'No arroz inundado, NO₃⁻ pode virar gases por desnitrificação. No exemplo do limão, a acidez favorece NH₄⁺ e reduz a fração de NH₃ volátil.',
      texto: `
        <h3>Por que o KNO₃ pode falhar?</h3>
        <p>O nitrato de potássio fornece K⁺ e NO₃⁻. Ao inundar o solo, a água desloca o ar, a difusão de O₂ fica lenta e os microrganismos consomem o que restou. Na camada reduzida, o nitrato passa a ser usado na respiração microbiana e pode sair como N₂O ou N₂.</p>
        <p>A superfície e a vizinhança de algumas raízes ainda podem conter oxigênio. Ali se forma nitrato por nitrificação. Se o nitrato se deslocar para baixo, encontra a camada sem O₂ e pode ser desnitrificado. Os dois processos ocorrem em locais próximos, sob condições diferentes.</p>
        <p>Para responder à lista, justifique a preferência por N amoniacal ou ureia bem posicionada e coordenada com a inundação. A camada reduzida conserva melhor o NH₄⁺. Ureia deixada sobre a lâmina d’água pode perder NH₃. O manejo exato depende do sistema de irrigação.</p>
        <h3>O que o limão tem a ver com a ureia?</h3>
        <p>A urina contém ureia. Após a hidrólise, a amônia pode gerar odor. A acidez do suco acrescenta H⁺ e favorece a reação <b>NH₃ + H⁺ → NH₄⁺</b>. Assim, diminui a proporção da forma volátil. A questão pede o princípio químico, sem demonstrar a eficácia prática de rodelas de limão.</p>`,
      exemplo: [
        'Como escolher o processo na discursiva',
        'Se a pista é “nitrato logo antes do alagamento”, explique a falta de oxigênio e a desnitrificação. Se for “ureia sobre água com pH elevado”, explique o equilíbrio entre amônio e amônia e a volatilização.',
      ],
      erros: [
        [
          'O KNO₃ não funcionou porque arroz é incapaz de absorver nitrato.',
          'O problema proposto é a persistência do nitrato naquele ambiente. O arroz pode absorvê-lo se estiver disponível.',
        ],
        [
          'O ácido do limão transforma amônio em amônia.',
          'Adicionar H⁺ favorece NH₄⁺. Elevar o pH é que aumenta a proporção de NH₃.',
        ],
      ],
    },
    {
      id: 'manejo',
      nav: 'Diagnóstico e manejo',
      titulo: 'Como estimar a oferta e ajustar a adubação',
      paginas: '57–73',
      chave:
        'Uma análise isolada de N mineral é passageira. Combine histórico, cultura anterior, produtividade, clima, análise da planta e recomendações regionais.',
      texto: `
        <p>A oferta muda durante o ciclo. Hoje pode haver pouco nitrato e amanhã a mineralização liberar N. Também pode ocorrer o inverso após chuva intensa. O teor de MOS indica uma reserva potencial, mas não revela sozinho a velocidade de liberação.</p>
        ${tabela(
          ['Informação', 'O que ajuda a prever', 'Limite'],
          [
            [
              'NH₄⁺ e NO₃⁻ no solo',
              'Estoque mineral na amostragem.',
              'Varia com época, profundidade e chuva.',
            ],
            [
              'Incubação para N mineralizável',
              'Capacidade de liberação em condições controladas.',
              'O campo pode ter outra umidade e temperatura.',
            ],
            [
              'Histórico, palha e MOS',
              'Crédito de leguminosas ou demanda microbiana após gramínea.',
              'O efeito depende da qualidade e quantidade de resíduos.',
            ],
            [
              'Análise foliar e clorofilômetro',
              'Estado nutricional durante o crescimento.',
              'Espécie, folha, estádio e outros estresses interferem.',
            ],
          ],
        )}
        <h3>Como montar a resposta de manejo</h3>
        <ol><li>Estime a demanda para uma produtividade realista e consulte ensaios e tabelas regionais. Diferencie <b>extração</b>, tudo que a planta acumulou, de <b>exportação</b>, o que saiu na colheita.</li><li>Desconte a oferta esperada do solo, das culturas anteriores, dos resíduos e da fixação. N de adubo orgânico pode ser liberado ao longo de mais de uma safra.</li><li>Escolha fonte, dose, época e localização conforme o risco. Em solo arenoso, distribuir aplicações ao longo da demanda pode reduzir o N exposto à lixiviação. Em rotação, o milho após a soja pode demandar menos adubo nitrogenado que o milho após uma gramínea.</li><li>Confira a resposta e fatores limitantes como falta de água ou S. Excesso de N pode aumentar perdas sem benefício proporcional.</li></ol>`,
      exemplo: [
        'Recuperação aparente do fertilizante',
        'Uma parcela adubada acumulou 125 kg de N/ha e a testemunha, 85. Foram aplicados 80 kg de N/ha. Recuperação aparente = (125 − 85) ÷ 80 × 100 = 50%. O restante pode estar no solo ou ter saído do sistema. Para distinguir a origem do N com mais precisão, estudos usam o isótopo ¹⁵N.',
      ],
      erros: [
        [
          'Uma análise de N total define sozinha a dose necessária.',
          'O estoque orgânico não informa quando haverá mineralização. A recomendação integra cultura, rendimento esperado, manejo e condições locais.',
        ],
        [
          'Todo N aplicado que não apareceu na planta foi perdido.',
          'Parte pode permanecer na biomassa e na matéria orgânica ou como N mineral residual. Recuperação pela cultura e perda ambiental não são complementos diretos.',
        ],
      ],
    },
  ],
  casos: [
    [
      'ureia',
      'Por que ureia e sulfato se equivalem numa fazenda, mas a ureia rende menos em outra?',
      'Compare doses iguais de N. Com incorporação rápida, ambas podem suprir a cultura. Na superfície úmida e quente, sobretudo sobre palha, a hidrólise eleva o pH local e aumenta a perda de NH₃. Verifique também se faltava S, que o sulfato fornece.',
      'Lista VII · 1',
    ],
    [
      'fontes',
      'Por que o amônio acidifica? E como manejar a ureia?',
      'A nitrificação gera dois H⁺ por NH₄⁺ oxidado. A ureia é amídica e sua hidrólise consome H⁺ antes da nitrificação. Por isso acidifica menos por kg de N que o sulfato. Incorporação ou água suficiente logo após a aplicação reduz a volatilização.',
      'Lista VII · 2 e Recomendação 2015.2, item 3 e Final 2015.1, item 4',
    ],
    [
      'arroz',
      'O arroz irrigado não respondeu ao KNO₃. Como explicar e ajustar?',
      'A inundação reduz O₂. O NO₃⁻ pode ser desnitrificado antes de chegar à raiz. Prefira, nesse cenário, fonte amoniacal ou ureia incorporada com manejo adequado da água. Mencione o risco de volatilização na superfície.',
      'Lista VII · 3',
    ],
    [
      'manejo',
      'Como avaliar a disponibilidade de nitrogênio?',
      'Meça N mineral no momento e na camada adequados, mas combine a medida com histórico, MOS, cultura anterior e potencial de mineralização. Use diagnóstico foliar ou de clorofila no estádio correto. Justifique por que uma medida isolada perde validade.',
      'Lista VII · 4',
    ],
    [
      'manejo',
      'Como planejar a adubação nitrogenada?',
      'Relacione exigência e rendimento esperado com a oferta do solo e dos resíduos. Escolha a fonte e posicione o adubo para reduzir perdas. Sincronize as doses com a absorção e considere parcelar onde há alto risco de lixiviação.',
      'Lista VII · 5',
    ],
    [
      'arroz',
      'Qual é a explicação química para as rodelas de limão em mictórios?',
      'A hidrólise da ureia pode produzir amônia volátil e odor. O ácido fornece H⁺, favorece NH₄⁺ e reduz a fração de NH₃. O conceito central é o equilíbrio ácido-base.',
      'Lista VII · 6',
    ],
  ],
}
