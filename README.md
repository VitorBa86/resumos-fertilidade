# Raiz · Fertilidade do solo

Guia de estudo em português com 14 assuntos, 93 tópicos com exemplos explicados, 186 pegadinhas corrigidas e 96 questões comentadas. Abra `index.html` no navegador. A leitura, a busca e as figuras interativas funcionam offline, sem instalação ou compilação.

## Como estudar

Abra **Todos os assuntos** para ver os capítulos na ordem da disciplina e seu progresso em cada um. A página inicial continua em matéria orgânica. Os três atalhos no computador levam a matéria orgânica, fósforo e nitrogênio.

- **Resumo completo** explica os mecanismos, compara conceitos e resolve um exemplo por tópico.
- **Como cai na prova** traz os enunciados em paráfrase, a origem de cada pergunta e o raciocínio da resposta. Tente responder antes de abrir. O botão “Ver explicação” leva ao tópico correspondente.
- **Pegadinhas** coloca lado a lado uma afirmação incorreta e sua correção.
- **Revisão rápida** reúne a ideia central de cada tópico e permite voltar ao texto completo.

O botão “Próximo assunto” mantém o modo de estudo. Use a lupa ou Ctrl/⌘ + K para procurar tópicos e questões nos 14 capítulos, com ou sem acento. Os marcadores e os tópicos lidos ficam no armazenamento local do navegador quando permitido. Abrir o arquivo localmente e acessar o site publicado pode gerar históricos separados.

| Aula | Assunto | Tópicos | Pegadinhas | Questões |
| --- | --- | ---: | ---: | ---: |
| 01 | [Fertilidade e produtividade](index.html#fertilidade) | 6 | 12 | 7 |
| 02 | [Crescimento vegetal](index.html#crescimento) | 6 | 12 | 5 |
| 03 | [Elementos essenciais](index.html#elementos) | 5 | 10 | 11 |
| 04 | [Relação solo-planta](index.html#solo-planta) | 8 | 16 | 9 |
| 05 | [Acidez e calagem](index.html#acidez) | 7 | 14 | 11 |
| 05 | [Gessagem](index.html#gessagem) | 5 | 10 | 4 |
| 06 | [Matéria orgânica](index.html#organica) | 8 | 16 | 7 |
| 07 | [Nitrogênio](index.html#nitrogenio) | 8 | 16 | 6 |
| 08 | [Fósforo](index.html#fosforo) | 8 | 16 | 11 |
| 09 | [Potássio](index.html#potassio) | 6 | 12 | 4 |
| 10 | [Enxofre](index.html#enxofre) | 6 | 12 | 6 |
| 11 | [Micronutrientes](index.html#micronutrientes) | 6 | 12 | 5 |
| 12 | [Fertilizantes](index.html#fertilizantes) | 6 | 12 | 5 |
| 13 | [Avaliação da fertilidade](index.html#avaliacao) | 8 | 16 | 5 |

### Para treinar a leitura de gráficos e os cálculos

- Mude a concentração externa na [curva de absorção](index.html#crescimento/resumo/cinetica). Tente localizar Cmin e o ponto de meia altura.
- Desenhe [Q e I](index.html#solo-planta/resumo/reservas) e estime o efeito da compactação, do tamponamento e da água no [fluxo difusivo](index.html#solo-planta/resumo/fick).
- Refaça o [cálculo de calagem](index.html#acidez/resumo/dose), o [balanço da mistura 10–10–10](index.html#fertilizantes/resumo/mistura) e o [laudo do quiabo](index.html#avaliacao/resumo/quiabo).
- Para imprimir ou salvar em PDF, escolha o assunto e o modo de estudo. Use o botão no rodapé. Na impressão das questões, as respostas são expandidas automaticamente.

## Fontes e limites

O guia sintetiza os PDFs das aulas 01, 02 e 04 a 13. Os números de página contam a capa de cada arquivo como página 1. A aula 05 foi separada em dois capítulos. As perguntas e pegadinhas usam a Lista Completa, a Lista 3, as provas nela reproduzidas, a Final com correções e a Avaliação Final de 2023, além de exercícios de treino. As respostas são explicações de estudo. Veja “Fontes e critérios” no rodapé para consultar os autores e as ressalvas sobre as questões da Final.

- O PDF da aula 03 não estava na pasta. O capítulo segue a seção III da Lista Completa e as demais aulas, com apoio de [Plant Essential Nutrients and Their Role, UF/IFAS](https://ask.ifas.ufl.edu/publication/AG462/pdf). O acesso ao artigo externo exige internet.
- Na seção IX, a unidade impressa para K parece incompatível com a CTC. A comparação dos solos A e B usa as informações legíveis e a dose fornecida no enunciado.
- No modelo de prova do quiabo, a página não inclui a tabela de recomendação da cultura. A meta de V de 60% ilustra o cálculo. As decisões de campo dependem do laudo e da recomendação regional para a cultura.

## Estrutura e manutenção

- `index.html` contém a estrutura, os desenhos dos fluxos e a ordem dos capítulos.
- `assets/css/guia.css` define os estilos para computador, celular e impressão.
- `assets/js/base.js` reúne funções para ícones, tabelas e fluxos. `figuras.js` implementa a curva e a comparação de fluxos. `guia.js` controla navegação, busca, progresso e impressão.
- Os demais arquivos de `assets/js/` contêm um capítulo cada, com a mesma chave usada na imagem de abertura em `assets/img/`.
- `assets/fonts/` inclui DM Sans e Source Serif 4 distribuídas pelo Fontsource, com as licenças SIL OFL.
- `tests/conteudo.cjs` verifica a sintaxe dos scripts, os capítulos carregados, as imagens, os campos de estudo, as origens das questões e seus vínculos com os tópicos.

Para adicionar um assunto, duplique um capítulo, troque a chave de `guia`, os metadados e o conteúdo. Mantenha identificadores de tópico estáveis para preservar os links e os marcadores. Cada questão é uma lista com o identificador do tópico, a pergunta, a resposta e a origem, nessa ordem. Salve a imagem de abertura em WebP e carregue o novo script em `index.html` na ordem desejada, entre `figuras.js` e `guia.js`.

## Git e publicação

Esta pasta é a raiz do repositório independente do Raiz. Os PDFs, as fotos e o simulado ficam fora dele. Para validar antes de publicar, use Node.js 18 ou superior na raiz do projeto.

```sh
node tests/conteudo.cjs
git diff --check
git status --short
```

Para o GitHub Pages, use a branch `main` e a pasta `/ (root)`. Os caminhos dos recursos são relativos e funcionam em subdiretórios. O site em si dispensa Node.js e dependências externas.
