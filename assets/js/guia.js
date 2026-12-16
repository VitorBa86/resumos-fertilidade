'use strict'
const $ = (id) => document.getElementById(id)
const temas = Object.keys(guia)
const destaques = ['organica', 'fosforo', 'nitrogenio']
const modos = {
  resumo: ['livro', 'Resumo completo', 'Resumo'],
  prova: ['prova', 'Como cai na prova', 'Na prova'],
  erros: ['aviso', 'Pegadinhas', 'Pegadinhas'],
  rapido: ['raio', 'Revisão rápida', 'Revisão'],
}
let tema, modo, cap, ativo, timer, quadros
const pad = (n) => String(n).padStart(2, '0')
const chave = 'raiz.estudos.v1'
let dados = { salvos: [], lidos: [] }
try {
  const salvo = JSON.parse(localStorage.getItem(chave))
  if (Array.isArray(salvo?.salvos) && Array.isArray(salvo?.lidos)) dados = salvo
} catch {}
function aviso(t) {
  $('aviso').textContent = t
  $('aviso').classList.add('visivel')
  clearTimeout(timer)
  timer = setTimeout(() => $('aviso').classList.remove('visivel'), 2300)
}
function texto(html) {
  const box = document.createElement('div')
  box.innerHTML = html
  return box.textContent
}
const normal = (s) =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
const indiceBusca = temas.flatMap((t) =>
  guia[t].secoes.map((s, i) => {
    const aula = guia[t]
    const pedacos = [
      aula.nome,
      s.nav,
      s.titulo,
      s.chave,
      texto(s.texto.replaceAll('>', '> ')),
      ...s.exemplo,
      ...s.erros.flat(),
    ]
    return { t, s, i, termos: normal(pedacos.join(' ')) }
  }),
)
const indiceQuestoes = temas.flatMap((t) =>
  guia[t].casos.map(([, pergunta, resposta, fonte], i) => ({
    t,
    i,
    pergunta,
    fonte,
    termos: normal([guia[t].nome, pergunta, resposta, fonte].join(' ')),
  })),
)
function salvoBtn(s) {
  return `<button class="guardar" data-guarda="${s.id}">${icon('salvo')}</button>`
}
function contarLidos(t) {
  return guia[t].secoes.filter((s) => dados.lidos.includes(t + '/' + s.id)).length
}
function atualizar() {
  const lidos = contarLidos(tema)
  document.querySelectorAll('[data-guarda]').forEach((b) => {
    const tem = dados.salvos.includes(tema + '/' + b.dataset.guarda)
    b.setAttribute('aria-pressed', tem)
    b.title = tem ? 'Remover dos salvos' : 'Salvar tópico'
    b.setAttribute('aria-label', b.title + ' · ' + cap.secoes.find((s) => s.id === b.dataset.guarda).nav)
  })
  document.querySelectorAll('[data-lido]').forEach((b) => {
    const feito = dados.lidos.includes(tema + '/' + b.dataset.lido)
    b.setAttribute('aria-pressed', feito)
    b.innerHTML = icon('ok') + (feito ? 'Lido' : 'Marcar como lido')
  })
  document.querySelectorAll('[data-indice]').forEach((a) => {
    a.classList.toggle('lido', dados.lidos.includes(tema + '/' + a.dataset.indice))
  })
  document.querySelectorAll('.progresso').forEach((p) => {
    p.innerHTML = `<div><span>Seu progresso</span><b>${lidos}/${cap.secoes.length}</b></div><progress value="${lidos}" max="${cap.secoes.length}" aria-label="Tópicos lidos"></progress>`
  })
  $('salvos').innerHTML =
    icon('salvo') + '<span>Salvos</span>' + (dados.salvos.length ? '<b>' + dados.salvos.length + '</b>' : '')
}
function alternar(tipo, id) {
  const arr = dados[tipo],
    valor = tema + '/' + id,
    pos = arr.indexOf(valor)
  if (pos === -1) arr.push(valor)
  else arr.splice(pos, 1)
  atualizar()
  try {
    localStorage.setItem(chave, JSON.stringify(dados))
  } catch {
    aviso('Armazenamento bloqueado. Progresso salvo só nesta aba.')
    return
  }
  if (tipo === 'salvos') aviso(pos === -1 ? 'Tópico salvo' : 'Tópico removido dos salvos')
}
function botaoCatalogo() {
  return `<button data-catalogo aria-haspopup="dialog" aria-controls="janela" aria-label="Todos os assuntos">${icon('lista')}<span><span>Todos os </span>assuntos</span></button>`
}
function catalogo() {
  const itens = temas.map((t) => {
    const aula = guia[t]
    return `<a href="#${t}" ${t === tema ? 'aria-current="page"' : ''}>
      <img src="assets/img/${t}.webp" width="72" height="54" alt="">
      <span><small>Aula ${aula.aula} · ${contarLidos(t)}/${aula.secoes.length} lidos</small>${aula.nome}</span></a>`
  })
  abrir(
    'Todos os assuntos',
    '<nav class="catalogo" aria-label="Capítulos por aula">' + itens.join('') + '</nav>',
  )
}
function indiceHTML() {
  const destino = modo === 'prova' ? 'resumo' : modo
  return `<h2>${icon('lista')} Neste resumo</h2><nav aria-label="Tópicos de ${cap.nome}">${cap.secoes
    .map(
      (s, i) =>
        `<a href="#${tema}/${destino}/${s.id}" data-indice="${s.id}"><span>${pad(i + 1)}</span>${s.nav}${icon('ok')}</a>`,
    )
    .join('')}</nav><div class="progresso"></div>${botaoCatalogo()}`
}
function titulo(s, i) {
  return `<div class="tit"><span class="numero">${pad(i + 1)}</span><h2>${s.titulo}</h2>${salvoBtn(s)}</div>`
}
function ver(s) {
  return `<a class="ver" href="#${tema}/resumo/${s.id}">Ver explicação ${icon('proximo')}</a>`
}
function armadilha([frase, resposta]) {
  return `<div class="armadilha"><p><span>${icon('x')} Frase errada</span> “${frase}”</p><p><span>${icon('ok')} Correção</span> ${resposta}</p></div>`
}
function fimTopico(s) {
  const fonte = cap.aula === '03' ? s.paginas : `Aula ${cap.aula} · PDF, pp. ${s.paginas}`
  return `<div class="fim"><small>${fonte}</small><button data-lido="${s.id}"></button></div>`
}
function completo(s, i) {
  return `<section id="${s.id}">${titulo(s, i)}${s.texto}
    <div class="exemplo"><span class="rotulo">${icon('exemplo')} Exemplo explicado</span>
    <h3>${s.exemplo[0]}</h3><p>${s.exemplo[1]}</p></div>
    <div class="atencao"><span class="rotulo">${icon('aviso')} Pegadinhas de prova</span>${s.erros.map(armadilha).join('')}</div>
    ${fimTopico(s)}</section>`
}
function compacto(s, i) {
  return `<section id="${s.id}" class="curto">${titulo({ ...s, titulo: s.nav }, i)}
    <p>${s.chave}</p>${modo === 'erros' ? s.erros.map(armadilha).join('') : ''}
    ${ver(s)}</section>`
}
function prova() {
  return `<div class="intro"><h2>Como cai na prova</h2><p>${cap.foco}</p>
    <p>Treine com ${cap.casos.length} questões comentadas. Tente responder em voz alta antes de abrir cada explicação.</p>
    <button id="expandir">Mostrar todas as respostas</button></div>
    ${cap.casos
      .map(([id, q, r, fonte], i) => {
        const s = cap.secoes.find((s) => s.id === id)
        return `<details id="questao-${i + 1}"><summary><span class="numero">${pad(i + 1)}</span><span><small class="origem">${fonte}</small>${q}</span>${icon('baixo')}</summary>
        <div class="resposta"><span class="rotulo">Resposta comentada</span><p>${r}</p>${ver(s)}</div></details>`
      })
      .join('')}`
}
function mostrar(t, m) {
  tema = t
  modo = m
  cap = guia[t]
  document.title = cap.nome + ' · ' + modos[m][1] + ' | Raiz'
  document.body.dataset.tema = t
  document.body.classList.toggle('ampliado', !destaques.includes(t))
  const palavras = cap.secoes
    .map((s) => texto(s.texto) + ' ' + s.exemplo.join(' ') + ' ' + s.erros.flat().join(' '))
    .join(' ')
    .trim()
    .split(/\s+/).length
  const minutos = Math.ceil(palavras / 190)
  const n = cap.secoes.reduce((acc, s) => acc + s.erros.length, 0)
  $('assuntos').innerHTML =
    botaoCatalogo() +
    destaques
      .map(
        (k) =>
          `<a href="#${k}" ${k === t ? 'aria-current="page"' : ''}>${icon(guia[k].icone)}${guia[k].nome}</a>`,
      )
      .join('')
  $('capa').innerHTML = `<div class="cabTexto">
    <div class="rotulo"><i></i> Fertilidade do solo <span> / </span> Aula ${cap.aula}</div>
    <h1>${cap.nome}</h1><p>${cap.descricao}</p>
    <div class="meta"><span>${icon('tempo')}${minutos} min de leitura</span><span>${icon('camadas')}${cap.secoes.length} tópicos</span><span>${icon('aviso')}${n} pegadinhas</span></div>
    </div><img class="arte" src="assets/img/${t}.webp" width="1536" height="1024" alt="${cap.alt}">`
  $('indice').innerHTML = indiceHTML()
  $('modos').innerHTML = Object.entries(modos)
    .map(
      ([k, [ico, l, curto]]) =>
        `<a href="#${t}/${k}" aria-label="${l}" ${k === m ? 'aria-current="page"' : ''}>${icon(ico)}<span>${l}</span><span class="pequeno">${curto}</span></a>`,
    )
    .join('')
  const proximo = temas[(temas.indexOf(t) + 1) % temas.length]
  const intro =
    m === 'rapido'
      ? '<div class="intro"><h2>Revisão rápida</h2><p>Leia o título de cada tópico e tente lembrar a ideia central. Se travar, abra a explicação.</p></div>'
      : m === 'erros'
        ? '<div class="intro"><h2>Pegadinhas de prova</h2><p>Compare cada frase errada com a correção. As frases foram reescritas para treinar as trocas de termos, valores e condições.</p></div>'
        : ''
  $('leitura').innerHTML =
    (m === 'prova' ? prova() : intro + cap.secoes.map(m === 'resumo' ? completo : compacto).join('')) +
    `<div class="passar"><a href="#${t}">${icon('subir')} Voltar ao início</a><a href="#${proximo}${m === 'resumo' ? '' : '/' + m}">Próximo assunto · ${guia[proximo].nome} ${icon('proximo')}</a></div>`
  quadros = [...document.querySelectorAll('#leitura section')]
  ativo = null
  atualizar()
}
function destacar() {
  $('inicio').hidden = window.scrollY < 750
  const limite = $('barra').offsetHeight + 55
  const proximo = quadros.findLast((el) => el.getBoundingClientRect().top <= limite)?.id || quadros[0]?.id
  if (ativo === proximo) return
  ativo = proximo
  document.querySelectorAll('#indice [data-indice]').forEach((a) => {
    if (a.dataset.indice === ativo) a.setAttribute('aria-current', 'location')
    else a.removeAttribute('aria-current')
  })
}
function rota() {
  if ($('janela').open) $('janela').close()
  const [slug, tab, id] = location.hash.slice(1).split('/')
  const t = temas.includes(slug) ? slug : 'organica',
    m = Object.hasOwn(modos, tab) ? tab : 'resumo'
  const trocouAssunto = tema && t !== tema
  if (t !== tema || m !== modo) mostrar(t, m)
  if (id && m === 'prova' && $(id)?.matches('#leitura details')) {
    $(id).open = true
    $(id).scrollIntoView()
  } else if (id && cap.secoes.some((s) => s.id === id) && $(id)) $(id).scrollIntoView()
  else if (tab && !trocouAssunto) document.querySelector('.corpo').scrollIntoView()
  else window.scrollTo(0, 0)
  destacar()
}
function abrir(titulo, conteudo) {
  $('tituloJanela').textContent = titulo
  $('painel').innerHTML = conteudo
  $('janela').showModal()
  $('painel').scrollTop = 0
}
function resultados(lista, vazio) {
  return lista.length
    ? lista
        .map(({ t, s, i, pergunta, fonte }) =>
          pergunta
            ? `<a class="resultado" href="#${t}/prova/questao-${i + 1}">
    <small>${guia[t].nome} · Questão ${pad(i + 1)}</small><b>${pergunta}</b><span>${fonte}</span></a>`
            : `<a class="resultado" href="#${t}/resumo/${s.id}">
    <small>${guia[t].nome} · ${pad(i + 1)}</small><b>${s.titulo}</b><span>${s.chave}</span></a>`,
        )
        .join('')
    : '<p class="vazio">' + vazio + '</p>'
}
function buscar() {
  abrir(
    'Buscar no guia',
    '<label class="caixaBusca">' +
      icon('busca') +
      '<input type="search" id="termo" aria-label="Termo de busca" placeholder="Busque por CTC, P-rem, ureia…" autocomplete="off"></label><div id="resultados" aria-live="polite"></div>',
  )
  const input = $('termo')
  input.oninput = () => {
    const q = normal(input.value)
    const pontuar = (x) =>
      5 * Number(normal(guia[x.t].nome) === q) +
      4 * Number(normal(x.pergunta || x.s.nav).includes(q)) +
      2 * Number(x.termos.includes(q)) +
      Number(normal(x.s?.chave || '').includes(q))
    const itens = q
      ? indiceBusca
          .concat(indiceQuestoes)
          .filter((x) =>
            q
              .split(' ')
              .every((p) =>
                p.length <= 3 ? (' ' + x.termos + ' ').includes(' ' + p + ' ') : x.termos.includes(p),
              ),
          )
          .sort((a, b) => pontuar(b) - pontuar(a))
      : indiceBusca.filter((x) => x.t === tema)
    $('resultados').innerHTML = resultados(
      itens,
      'Nenhum tópico encontrado. Tente uma palavra mais curta ou uma sigla.',
    )
  }
  input.oninput()
  input.onkeydown = (e) => {
    if (e.key === 'Enter') $('resultados').querySelector('a')?.click()
  }
  input.focus()
}
$('inicio').innerHTML = icon('subir')
$('inicio').onclick = () => {
  window.scrollTo(0, 0)
  document.querySelector('.marca').focus({ preventScroll: true })
}
$('buscar').innerHTML = icon('busca')
$('menu').innerHTML = icon('lista')
$('fechar').innerHTML = icon('x')
$('fechar').onclick = () => $('janela').close()
$('buscar').onclick = buscar
$('menu').onclick = () => {
  abrir('Índice do assunto', '<div class="indiceMovel">' + indiceHTML() + '</div>')
  atualizar()
}
$('salvos').onclick = () => {
  const lista = dados.salvos
    .slice()
    .reverse()
    .map((k) => indiceBusca.find((x) => x.t + '/' + x.s.id === k))
    .filter(Boolean)
  abrir(
    'Tópicos salvos',
    resultados(
      lista,
      'Use o marcador ao lado do título de um tópico para guardá-lo aqui. Os salvos ficam neste navegador.',
    ),
  )
}
$('abrirFontes').onclick = () => {
  abrir(
    'Fontes e critérios',
    `<div class="fontes"><h3>Capítulos da disciplina</h3>
  ${temas.map((k) => `<p><b>${guia[k].aula} · ${guia[k].nome}</b><br>${guia[k].autor}</p>`).join('')}
  <p>As páginas indicadas contam a primeira página de cada PDF como 1. A aula 05 foi dividida em calagem e gessagem.</p>
  <p>O arquivo da aula 03 não está na pasta. O capítulo de elementos essenciais segue a seção III da Lista Completa e as demais aulas, com apoio de <a href="https://ask.ifas.ufl.edu/publication/AG462/pdf" target="_blank" rel="noopener noreferrer">Plant Essential Nutrients and Their Role (UF/IFAS)</a>. A consulta ao link externo exige internet.</p>
  <h3>Como as questões foram tratadas</h3><p>“Como cai na prova” identifica a origem de cada pergunta. As seções I a XIII são da Lista Completa. Os enunciados foram resumidos e alguns itens foram divididos em partes para estudar o raciocínio. As pegadinhas combinam temas da Lista 3, da Final com correções e da Avaliação Final de 2023 com frases criadas para revisão.</p>
  <p>As explicações não são um gabarito oficial. Na Final, questão 6, tanto a incorporação de N e P quanto a relação E₄/E₆ menor dos ácidos húmicos têm apoio no capítulo. A questão 8 está incompleta no PDF. Por isso o guia discute conceitos e evita atribuir uma letra a esses itens.</p>
  <p>Confira a unidade de K da tabela de solos A e B antes de calcular sua participação na CTC. No laudo do quiabo, a meta de saturação por bases é hipotética. Os cálculos sem indicação de quadro são didáticos. As doses de campo dependem da cultura, da análise e da recomendação local.</p></div>`,
  )
}
$('imprimir').innerHTML = icon('imprimir') + ' Imprimir ou salvar PDF'
$('imprimir').onclick = () => window.print()
$('leitura').addEventListener('input', (e) => atualizarFigura(e.target))
$('janela').addEventListener('click', (e) => {
  if (e.target === $('janela')) {
    const r = e.target.getBoundingClientRect()
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
      e.target.close()
  }
})
document.addEventListener('click', (e) => {
  const botao = e.target.closest('button')
  if (e.target.closest('.skip')) {
    e.preventDefault()
    $('leitura').focus()
    document.querySelector('.corpo').scrollIntoView()
    return
  }
  if (botao?.hasAttribute('data-catalogo')) catalogo()
  if (botao?.dataset.guarda) alternar('salvos', botao.dataset.guarda)
  if (botao?.dataset.lido) alternar('lidos', botao.dataset.lido)
  if (botao?.id === 'expandir') {
    const todos = [...document.querySelectorAll('details')],
      abrir = todos.some((d) => !d.open)
    todos.forEach((d) => {
      d.open = abrir
    })
  }
  const a = e.target.closest('a[href^="#"]')
  if (a && !e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey && a.hash === location.hash) {
    e.preventDefault()
    rota()
  }
})
document.addEventListener(
  'toggle',
  (e) => {
    if (e.target.tagName === 'DETAILS' && $('expandir'))
      $('expandir').textContent = document.querySelector('details:not([open])')
        ? 'Mostrar todas as respostas'
        : 'Ocultar todas as respostas'
  },
  true,
)
document.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault()
    if ($('janela').open) $('janela').close()
    buscar()
  }
})
let impressao = []
window.addEventListener('beforeprint', () => {
  impressao = [...document.querySelectorAll('details:not([open])')]
  impressao.forEach((d) => (d.open = true))
})
window.addEventListener('afterprint', () => impressao.forEach((d) => (d.open = false)))
if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
window.addEventListener('hashchange', rota)
window.addEventListener('scroll', destacar, { passive: true })
window.addEventListener('resize', destacar)
rota()
document.fonts.ready.then(() => {
  if (location.hash.split('/').length === 3) rota()
})
