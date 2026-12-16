guia['micronutrientes'] = {
  nome: 'Micronutrientes',
  aula: '11',
  icone: 'folha',
  autor: 'Cleide Aparecida de Abreu e colaboradores',
  descricao:
    'Aprenda a separar sintomas parecidos, prever o efeito do pH e escolher entre uma resposta rápida nas folhas e a correção da oferta no solo.',
  alt: 'Ramo de citros com fruto e folhas contrastantes, uma delas com clorose internerval.',
  foco: 'As provas misturam três decisões. Identifique o elemento, explique a forma química que controla sua oferta e justifique a via de aplicação. A lista contrasta a urgência de correção com a baixa solubilidade das fritas.',
  secoes: [
    {
      id: 'formas-micro',
      nav: 'Formas e funções',
      titulo: 'O que muda quando a necessidade é pequena?',
      paginas: '1–6, 36–37 · Aula 13, pp. 52–53',
      chave:
        'B, Cl, Cu, Fe, Mn, Mo, Ni e Zn são essenciais. Uma dose pequena pode corrigir a deficiência, mas o excesso pode intoxicar. Identifique o elemento antes de escolher a fonte.',
      texto: `
        <p>O prefixo <mark>micro</mark> se refere à quantidade exigida. Um micronutriente pode ser necessário para que uma enzima funcione. Mesmo com NPK suficiente, a falta desse componente restringe o metabolismo.</p>
        ${tabela(
          ['Elemento e forma relevante', 'Papel fisiológico', 'Pista de campo'],
          [
            [
              'B · ácido bórico em pH agrícola usual',
              'Parede celular e crescimento do tubo polínico.',
              'Brotação deformada, folhas quebradiças e flores abortadas.',
            ],
            [
              'Zn²⁺',
              'Cofator de enzimas como anidrase carbônica e participação no metabolismo de auxinas.',
              'Entrenós curtos e folhas pequenas.',
            ],
            [
              'Fe · formas ferrosas ou complexadas',
              'Transporte de elétrons e formação de clorofila.',
              'Clorose internerval em folhas jovens, até branqueamento.',
            ],
            [
              'Mn²⁺',
              'Ativação enzimática e quebra de água no fotossistema II.',
              'Clorose internerval com pontuações que podem necrosar.',
            ],
            [
              'Cu²⁺ e complexos',
              'Proteínas de transporte de elétrons e enzimas da lignificação.',
              'Ramos fracos e seca de extremidades.',
            ],
            [
              'MoO₄²⁻',
              'Nitrato redutase e participação na nitrogenase microbiana.',
              'Deficiência pode imitar falta de N.',
            ],
            [
              'Cl⁻',
              'Regulação osmótica e fotossistema II.',
              'Deficiência rara. Excesso pode queimar bordas.',
            ],
            [
              'Ni²⁺',
              'Ativação da urease, que permite aproveitar a ureia.',
              'Acúmulo de ureia e lesão de pontas em culturas sensíveis.',
            ],
          ],
        )}
        <p>Nas gramíneas, compostos liberados pelas raízes podem complexar Fe³⁺ e favorecer sua aquisição. Outras plantas acidificam a rizosfera e reduzem Fe³⁺ para captar Fe²⁺. A forma total no solo não revela sozinha o acesso pela raiz.</p>`,
      exemplo: [
        'A questão dos entrenós',
        'Se a distância entre os nós encurtou, suspeite de Zn. Cite uma função enzimática e relacione a regulação de auxinas ao alongamento. Diferencie do B, em que o enunciado costuma enfatizar fragilidade das folhas novas e falha floral.',
      ],
      erros: [
        [
          'B faz parte da clorofila.',
          'O átomo central é Mg e a molécula contém N. B está ligado à estrutura da parede e à reprodução.',
        ],
        [
          'A nitrogenase é uma enzima da folha de soja.',
          'A fixação depende de microrganismos. Na planta, a enzima clássica dependente de Mo é a nitrato redutase.',
        ],
      ],
    },
    {
      id: 'ligacao',
      nav: 'Troca, complexos e óxidos',
      titulo: 'Por que o teor total pode enganar?',
      paginas: '2–13',
      chave:
        'Esfera externa corresponde à troca eletrostática. Na esfera interna há ligação direta. O Cu tem forte afinidade pela matéria orgânica, enquanto óxidos também retêm vários metais.',
      texto: `
        <p>Um mesmo elemento pode aparecer na solução, nas cargas trocáveis, ligado à matéria orgânica, adsorvido em óxidos, precipitado ou na estrutura de minerais. Só uma parcela mantém troca rápida com a solução.</p>
        ${tabela(
          ['Mecanismo', 'Como reconhecer'],
          [
            [
              'Troca não específica',
              'Atração entre cargas opostas. O íon pode manter sua camada de hidratação. É a associação de esfera externa.',
            ],
            [
              'Adsorção específica',
              'Ligação direta com grupos da superfície, frequentemente por troca de ligantes. É a esfera interna.',
            ],
            [
              'Complexação',
              'Um ligante orgânico ou inorgânico se liga ao metal. Um quelato prende o mesmo metal em mais de um ponto.',
            ],
            [
              'Precipitação',
              'Forma-se uma fase sólida pouco solúvel. Para voltar à solução ela precisa se dissolver.',
            ],
          ],
        )}
        <p>No recorte da aula sobre formação de complexos orgânicos, a tendência entre os três metais é <b>Cu > Zn > Mn</b>. A ordem se refere à comparação indicada. Um ligante solúvel pode manter metal em solução. Um composto orgânico sólido pode retê-lo fortemente e reduzir a atividade livre.</p>`,
      exemplo: [
        'Cu em área rica em húmus',
        'Há muito Cu total, mas o tecido da planta apresenta pouco. Investigue ligações orgânicas fortes, pH, raízes e o método de extração. A ligação a compostos orgânicos pode reduzir a fração livre sem alterar o total medido por digestão.',
      ],
      erros: [
        [
          'Troca iônica eletrostática é adsorção específica de esfera interna.',
          'As classificações foram invertidas. A troca eletrostática é de esfera externa e a ligação direta caracteriza a interna.',
        ],
        [
          'Zn é sempre o mais complexado pela matéria orgânica.',
          'No trio cobrado, o Cu tem a maior afinidade. Não aplique uma sequência de um mecanismo a todas as formas do solo.',
        ],
      ],
    },
    {
      id: 'ph-micro',
      nav: 'pH, aeração e água',
      titulo: 'O que acontece depois da calagem?',
      paginas: '9–16',
      chave:
        'A elevação do pH tende a reduzir Fe, Mn, Cu e Zn em solução e favorecer Mo. Em solo inundado, a redução de Fe e Mn pode elevar as formas solúveis.',
      texto: `
        <p>O pH muda a carga das superfícies e o equilíbrio de dissolução de minerais. Ao elevar o pH de solo ácido, muitos cátions metálicos passam da solução para sítios de retenção mais forte ou precipitados. O molibdato, um ânion, pode ser menos adsorvido quando diminuem as cargas positivas.</p>
        <h3>De onde vêm as mil vezes da Lista 3?</h3>
        <p>No modelo simplificado de equilíbrio com hidróxido férrico, o produto de solubilidade envolve a atividade de Fe³⁺ e o cubo da atividade de OH⁻. Se o pH sobe uma unidade, OH⁻ aumenta dez vezes. A atividade de Fe³⁺ em equilíbrio cai por um fator de 10³. Isso não prevê queda de mil vezes no Fe total ou no teor foliar.</p>
        ${tabela(
          ['Condição', 'Mecanismo a considerar'],
          [
            [
              'Solo inundado',
              'A redução de Fe³⁺ e óxidos de Mn aumenta Fe²⁺ e Mn²⁺. Há risco de toxidez de Fe, caso clássico do arroz inundado.',
            ],
            ['Solo muito ácido', 'Mn pode atingir níveis tóxicos mesmo sem inundação. Confira também Al.'],
            ['Solo arenoso sob chuva', 'B pode se deslocar com a água. Pouca MOS diminui a reserva.'],
            [
              'Seca ou solo frio',
              'Caem transporte e crescimento radicular. Pode surgir deficiência mesmo com estoque razoável.',
            ],
            [
              'Fosfatagem intensa',
              'Pode acentuar deficiência de Zn em sistemas suscetíveis. Verifique diluição pelo crescimento e interações na planta.',
            ],
          ],
        )}`,
      exemplo: [
        'Clorose em folhas novas após excesso de calcário',
        'Confira pH e padrão das nervuras. Fe torna-se uma hipótese, sobretudo se a folha jovem clareou entre nervuras. Diferencie Mn e Zn e investigue raízes. O aumento de pH também pode melhorar Mo no mesmo talhão.',
      ],
      erros: [
        [
          'A calagem sempre reduz a disponibilidade do Mo.',
          'O sentido usual para molibdato é aumento de disponibilidade quando o pH sobe.',
        ],
        [
          'Toxidez de Mn exige obrigatoriamente alagamento.',
          'A acidez já pode favorecer alta atividade de Mn²⁺. Alagamento é uma pista especialmente importante para Fe.',
        ],
      ],
    },
    {
      id: 'teste-micro',
      nav: 'Diagnose e extratores',
      titulo: 'Como confirmar uma suspeita de micronutriente?',
      paginas: '15–37',
      chave:
        'Combine histórico, desenho das lesões e amostras comparáveis de solo e tecido. A referência precisa corresponder ao extrator, à cultura, à folha e à época.',
      texto: `
        <p>Divida a área em unidades comparáveis. Amostre plantas afetadas e sadias separadamente, sem misturar idade, cultivar ou posição de coleta. Verifique aplicações foliares anteriores, poeira e contato com ferramentas que possam contaminar a amostra.</p>
        ${tabela(
          ['Método', 'Princípio e uso'],
          [
            ['Água quente', 'Procedimento tradicional para B. A condição de extração afeta o valor medido.'],
            [
              'Soluções salinas',
              'Deslocam parte dos íons ligados por troca e recuperam formas mais solúveis.',
            ],
            [
              'DTPA',
              'O quelante complexa metais como Zn, Cu, Mn e Fe. A solução mantém condições controladas de pH.',
            ],
            [
              'Mehlich-1 e outros ácidos',
              'Mobilizam frações solúveis em ácido. Compare com as classes próprias daquele método.',
            ],
            [
              'Oxidantes ou redutores',
              'Atacam formas específicas. A extração pode não representar a absorção nas condições reais de aeração.',
            ],
          ],
        )}
        <p>Um resultado de solo baixo aponta risco. O teor foliar ajuda a verificar se o elemento chegou à planta. A resposta de uma faixa experimental bem comparada testa se aquele nutriente era limitante. Para B, a proximidade entre deficiência e excesso torna o diagnóstico particularmente importante.</p>`,
      exemplo: [
        'O laboratório trocou de método',
        'Antes o Zn vinha por Mehlich-1 e agora por DTPA. Um número menor no segundo laudo não demonstra empobrecimento. Compare a classe calibrada de cada método ou reanalise amostras equivalentes pelo mesmo procedimento.',
      ],
      erros: [
        [
          'Concentração foliar alta sempre indica boa nutrição.',
          'Resíduos de pulverização e poeira podem contaminar o material. Crescimento muito reduzido também pode concentrar nutrientes.',
        ],
        [
          'Folhas novas e antigas podem ser misturadas para obter uma média.',
          'A mobilidade altera a distribuição por idade. Aplique a referência ao tecido para o qual ela foi construída.',
        ],
      ],
    },
    {
      id: 'estrategias',
      nav: 'Prescrição e restituição',
      titulo: 'É preciso aplicar todos os anos?',
      paginas: '37–55, 72–78',
      chave:
        'Segurança antecipa risco, prescrição trata uma deficiência identificada e restituição repõe exportações. O efeito residual orienta a frequência de reaplicação.',
      texto: `
        ${tabela(
          ['Estratégia', 'Informação utilizada', 'Limitação'],
          [
            [
              'Segurança',
              'Histórico regional e risco esperado. Pode envolver vários micros sem diagnóstico individual.',
              'Pode aplicar o que já está suficiente.',
            ],
            [
              'Prescrição',
              'Solo, folhas, histórico e resposta esperada para indicar elemento e dose.',
              'Depende de boa amostragem e referência.',
            ],
            [
              'Restituição',
              'Estimativa da quantidade retirada na colheita.',
              'Pode manter uma reserva insuficiente se a deficiência inicial não for corrigida.',
            ],
          ],
        )}
        <p>O raciocínio valorizado na lista combina <b>prescrição e restituição</b>. Primeiro identifique e corrija a oferta insuficiente. Depois considere a saída real e monitore o estoque. A permanência do efeito de uma aplicação por safras seguintes é chamada de efeito residual.</p>
        <p>Considere também entradas de Cu por defensivos, Zn por resíduos e B pela água. Um histórico longo de aplicações pode mudar uma suspeita de deficiência para risco de excesso.</p>`,
      exemplo: [
        'Quanto saiu na colheita?',
        'Se a produção remove 20 g de Zn por tonelada e saem 6 t/ha, são 120 g de Zn/ha exportados. O cálculo não fornece sozinho a dose de correção. Faltam oferta atual, efeito residual e eficiência da fonte.',
      ],
      erros: [
        [
          'A estratégia de segurança parte obrigatoriamente da análise individual.',
          'Quem parte do diagnóstico específico é a prescrição. Segurança considera o risco provável da região ou cultura.',
        ],
        [
          'Um micronutriente com longo efeito residual precisa ser reaplicado anualmente.',
          'A persistência pode ampliar o intervalo. Decida com monitoramento, exportação e resposta.',
        ],
      ],
    },
    {
      id: 'vias',
      nav: 'Fontes e vias de aplicação',
      titulo: 'Como corrigir depressa sem esquecer a próxima brotação?',
      paginas: '55–73',
      chave:
        'Fritas podem liberar lentamente. Fontes solúveis e aplicação foliar podem agir mais rápido. Baixa mobilidade no floema limita o alcance da correção nas folhas tratadas.',
      texto: `
        ${tabela(
          ['Fonte', 'Como se comporta'],
          [
            [
              'Sais solúveis',
              'Sulfatos, boratos ou molibdatos variam em teor e solubilidade. Podem servir a respostas rápidas conforme o elemento.',
            ],
            [
              'Óxidos',
              'A dissolução varia com granulometria, pH e material. Teor total alto não garante resposta rápida.',
            ],
            [
              'Quelatos',
              'Ligantes protegem parte do metal de reações de imobilização. A estabilidade depende do metal, do pH e do ligante.',
            ],
            [
              'Fritas',
              'Materiais silicatados ou fosfatados fundidos. A liberação pode ser lenta e depende da composição e finura.',
            ],
          ],
        )}
        <p><b>Via solo</b> pode construir efeito residual. Doses pequenas exigem distribuição uniforme. Incorporar o micronutriente ao grânulo ou revesti-lo pode reduzir a segregação de pó na mistura. Na fertirrigação, verifique solubilidade, água e compatibilidade.</p>
        <p><b>Via foliar</b> pode contornar temporariamente a retenção no solo. Verifique cobertura, estágio, produto e risco de queima. Um elemento pouco redistribuído pode beneficiar mais a folha tratada que o novo broto. <b>Sementes</b> e <b>raízes de mudas</b> permitem aporte localizado em sistemas específicos, com limite de dose e compatibilidade com inoculantes.</p>`,
      exemplo: [
        'Videira precisando de resposta rápida',
        'Confirme qual elemento falta. Se o caso permitir, uma fonte solúvel apropriada à via foliar pode corrigir o tecido alcançado mais depressa que uma frita. Reavalie a nova brotação e investigue pH e umidade para tratar a causa da deficiência.',
      ],
      erros: [
        [
          'Fritas são sempre a fonte de efeito mais rápido.',
          'Solubilidade limitada é justamente a objeção esperada quando a questão exige rapidez.',
        ],
        [
          'Uma pulverização de B necessariamente alimenta todas as folhas futuras.',
          'A redistribuição de B varia com a espécie e pode ser baixa. Avalie tecidos novos e a oferta pelas raízes.',
        ],
      ],
    },
  ],
  casos: [
    [
      'vias',
      'A deficiência exige correção rápida. É coerente escolher fritas?',
      'A liberação de um silicato fundido pode ser lenta. Confirme o elemento, considere fonte solúvel e via foliar quando indicada e trate a causa no solo. Relacione a escolha ao prazo da resposta.',
      'Lista XI · 1',
    ],
    [
      'vias',
      'E se o produtor optar por aplicação foliar na videira?',
      'Pode dar resposta rápida no tecido atingido, mas depende da absorção, redistribuição, cobertura e tolerância da folha. Evite presumir efeito duradouro. Acompanhe brotações e ajuste a oferta radicular.',
      'Lista XI · 2',
    ],
    [
      'ph-micro',
      'O que controla a disponibilidade dos micronutrientes?',
      'Relacione pH e carga, matéria orgânica e complexação, óxidos e retenção, água e transporte, condições de redução e forma química. Exemplifique com queda de Zn e possível aumento de Mo após calagem.',
      'Lista XI · 3',
    ],
    [
      'formas-micro',
      'O sintoma descrito é encurtamento dos entrenós. Cite duas funções.',
      'A hipótese clássica é Zn. Explique sua participação no metabolismo das auxinas, ligado ao alongamento, e como cofator de enzimas como a anidrase carbônica. Confirme com tecido e histórico de manejo.',
      'Final 2015.2 · 1',
    ],
    [
      'estrategias',
      'Como o efeito residual altera a recomendação?',
      'Se a aplicação continua suprindo a cultura, a reaplicação anual pode ser dispensável e causar acúmulo. Combine análise, resposta da cultura e estimativa de exportação para definir dose e frequência.',
      'Treino baseado na Avaliação Final de 2023',
    ],
  ],
}
