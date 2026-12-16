'use strict'
const guia = {}
const simbolos = {
  folha: '<path d="M20 3C15 6 9 3 5 8a7 7 0 0 0 10 10c5-4 5-10 5-15Z M3 21 15 9 M10 14v-4 M10 14h4"/>',
  cristal:
    '<path d="m4 16 1-7 5-6 5 6-2 9-5 2zM10 3 9 10 8 20 M5 9l4 1 6-1m0 3 4-4 2 6-4 6-5 1-1-2 M19 8l-2 6-3 6"/>',
  molecula:
    '<circle cx="6" cy="12" r="3.5"/><circle cx="16" cy="5" r="3"/><circle cx="17" cy="19" r="3"/><path d="m9 10 4.5-3.3M9 14l5.5 3.4"/>',
  busca: '<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',
  salvo: '<path d="M5.5 21V4a1.5 1.5 0 0 1 1.5-1.5h10A1.5 1.5 0 0 1 18.5 4v17L12 16.5Z"/>',
  tempo: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  livro: '<path d="M12 6Q8 3 2 4v15q6-1 10 2 4-3 10-2V4q-6-1-10 2v15"/>',
  lista: '<path d="M9 5h12M9 12h12M9 19h12M3 5h1M3 12h1M3 19h1"/>',
  aviso: '<path d="M10.5 4a1.7 1.7 0 0 1 3 0L22 19q.5 1.5-1.5 1.5h-17Q1.5 20.5 2 19ZM12 9v5m0 3v.1"/>',
  camadas: '<path d="m2 7 10-5 10 5-10 5ZM2 12l10 5 10-5M2 17l10 5 10-5"/>',
  prova:
    '<rect x="5" y="4" width="14" height="17" rx="2"/><rect x="9" y="2" width="6" height="4" rx="1" fill="#fff"/><path d="m9 13 2 2 4-5"/>',
  raio: '<path d="M13.8 2 4 14h7l-1 8 10-13h-7z"/>',
  proximo: '<path d="M3 12h18m-7-7 7 7-7 7"/>',
  baixo: '<path d="m6 9 6 6 6-6"/>',
  ok: '<path d="m4 12 5 5 11-11"/>',
  x: '<path d="m6 6 12 12M6 18 18 6"/>',
  exemplo: '<path d="M9 17c0-4-4-3-4-9a7 7 0 0 1 14 0c0 6-4 5-4 9zm1 4h4M12 17v-6m-2-2 2 2 2-2"/>',
  imprimir: '<path d="M6 8V3h12v5M6 17H3V8h18v9h-3M6 14h12v7H6zM17 11h1"/>',
  subir: '<path d="M12 21V3m-7 7 7-7 7 7"/>',
}
function icon(nome) {
  return `<svg class="ico" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${simbolos[nome]}</svg>`
}
function tabela(titulos, linhas) {
  return `<div class="tabela" tabindex="0" role="region" aria-label="Tabela sobre ${titulos[0]}"><table><thead><tr>${titulos.map((t) => '<th scope="col">' + t + '</th>').join('')}</tr></thead><tbody>${linhas
    .map(
      (l) =>
        '<tr><th scope="row">' +
        l[0] +
        '</th>' +
        l
          .slice(1)
          .map((t) => '<td>' + t + '</td>')
          .join('') +
        '</tr>',
    )
    .join('')}</tbody></table></div>`
}
function linha(...etapas) {
  return '<div class="linha">' + etapas.map((e) => '<b>' + e + '</b>').join(icon('proximo')) + '</div>'
}
function fluxo(...etapas) {
  return (
    '<div class="fluxo">' +
    etapas
      .map(
        ([img, t, d]) =>
          `<div><svg aria-hidden="true" viewBox="0 0 100 72"><use href="#${img}"/></svg><b>${t}</b><span>${d}</span></div>`,
      )
      .join(icon('proximo')) +
    '</div>'
  )
}
