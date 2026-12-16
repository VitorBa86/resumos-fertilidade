# Raiz · Fertilidade do solo

Guia de leitura em português para revisar a disciplina. Abra `index.html` no navegador. A página funciona offline, sem instalação, banco de dados, servidor ou etapa de compilação.

| Assunto | Tópicos com exemplos | Pegadinhas | Discursivas comentadas |
| --- | ---: | ---: | ---: |
| Matéria orgânica | 8 | 16 | 6 |
| Fósforo | 8 | 16 | 11 |
| Nitrogênio | 8 | 16 | 6 |

## Como estudar

- **Resumo completo** explica os processos, compara conceitos em tabelas e traz um exemplo resolvido por tópico.
- **Como cai na prova** retoma as questões da Lista Completa na ordem original. Tente responder antes de revelar a explicação.
- **Pegadinhas** coloca lado a lado uma afirmação incorreta e sua correção.
- **Revisão rápida** reúne o essencial e leva ao texto completo de cada tópico.

Use a lupa ou Ctrl/⌘ + K para buscar nos três assuntos. O marcador ao lado do título guarda um tópico. O progresso depende do botão “Marcar como lido”. Os dois ficam no armazenamento local do navegador, quando permitido. O arquivo aberto diretamente e a versão publicada podem ter históricos diferentes.

Os links incluem assunto, modo e tópico. Por exemplo, `index.html#fosforo/resumo/prem` abre a seção de P-rem. Para imprimir, escolha assunto e modo e use a opção no rodapé. Na impressão das discursivas as respostas são expandidas.

## Estrutura

- `index.html` contém a estrutura da página e os desenhos dos fluxos.
- `assets/css/guia.css` define a apresentação para computador, celular e impressão.
- `assets/js/base.js` define os símbolos e as funções que montam tabelas e fluxos.
- `assets/js/organica.js`, `fosforo.js` e `nitrogenio.js` contêm os textos de cada capítulo.
- `assets/js/guia.js` controla navegação, busca, leitura e impressão.
- `assets/img/` contém as ilustrações de abertura geradas para este guia, o símbolo e as curvas de fundo.
- `assets/fonts/` inclui DM Sans e Source Serif 4 distribuídas pelo Fontsource, com as licenças SIL OFL.
- `tests/conteudo.cjs` verifica a estrutura de cada capítulo, a sintaxe dos scripts e os vínculos entre questões e tópicos. Opcionalmente rode `node tests/conteudo.cjs` com Node.js 18 ou superior.

## Acrescentar um assunto

1. Duplique um dos capítulos em `assets/js/` e troque a chave de `guia`, o nome, o número da aula, o autor, o ícone, as referências e o conteúdo. Use texto e HTML revisados. Cada identificador de seção deve ser exclusivo no capítulo e permanecer estável para preservar os links e marcadores.
2. Salve a imagem em `assets/img/` com a mesma chave e extensão `.webp`. Escreva a descrição em `alt`.
3. Carregue o arquivo no HTML após `base.js` e antes de `guia.js`. Confira a identificação da lista em `prova()`, a largura da navegação em telas pequenas e as fontes no rodapé.
4. Execute o teste e abra cada modo no navegador. Confira também um link direto e a busca com e sem acentos.

## Git e GitHub Pages

Use apenas esta pasta como raiz do novo repositório. Ela é independente do simulado. Se ainda não houver repositório, abra o terminal dentro de `resumos-fertilidade` e rode

```sh
git init -b main
git add .gitignore README.md index.html assets tests
git status --short
git commit -m "Adiciona guia Raiz com três capítulos de fertilidade do solo"
```

Após criar um repositório vazio no GitHub, substitua `SEU-USUARIO` no endereço abaixo.

```sh
git remote add origin https://github.com/SEU-USUARIO/resumos-fertilidade.git
git push -u origin main
```

No GitHub Pages, selecione a publicação a partir da branch `main` e a pasta `/ (root)`. Os links dos arquivos são relativos para funcionar também em subdiretórios.

## Referências de estudo

O material sintetiza os capítulos de matéria orgânica de Ivo Ribeiro da Silva e Eduardo de Sá Mendonça, nitrogênio de Heitor Cantarella e fósforo de Roberto Ferreira Novais e colaboradores. As páginas indicadas na tela seguem a contagem dos PDFs das aulas 06, 07 e 08. As fontes do curso incluem também a aula 04, a Lista Completa, a Lista 3, a Final com correções e a Avaliação Final de 2023.

As discursivas são paráfrases com respostas explicadas. As pegadinhas combinam ideias das avaliações e exemplos didáticos. Consulte “Fontes e critérios” para ver as ressalvas sobre a Final. Os PDFs e as fotos da disciplina ficam fora do repositório.
