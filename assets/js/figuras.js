'use strict'

// Exemplo do capítulo de crescimento. O eixo de C vai de 0 a 21 e o de I, de 0 a 12.
function pontoCurva(c) {
  const i = (12 * (c - 1)) / (4 + c - 1)
  return { x: 35 + 15 * c, y: 198 - 13 * i, i }
}
function descreverPonto(c) {
  const i = pontoCurva(c).i
  const leitura =
    c === 1
      ? 'Em Cmin, o saldo é zero.'
      : c === 5
        ? 'Aqui, C − Cmin = Km. A taxa chega à metade do máximo.'
        : c < 5
          ? 'A oferta ainda mantém a taxa abaixo da metade do máximo.'
          : 'O ganho por unidade extra de concentração fica cada vez menor.'
  return `C = ${c} · I = ${i.toLocaleString('pt-BR', { maximumFractionDigits: 2 })}. ${leitura}`
}
function curvaAbsorcao() {
  const pontos = Array.from({ length: 201 }, (_, n) => {
    const { x, y } = pontoCurva(1 + n / 10)
    return x + ',' + y.toFixed(2)
  }).join(' ')
  return `<figure class="figura">
    <figcaption>Onde fica a metade do máximo?</figcaption>
    <p>Use Imáx = 12, Cmin = 1 e Km = 4. Mude a concentração externa e acompanhe o ponto na curva.</p>
    <svg class="curva" viewBox="0 0 374 251" role="img" aria-label="A taxa de absorção líquida sai de zero em C igual a 1, passa por 6 em C igual a 5 e se aproxima de 12.">
      <path d="M35 32V198H359" stroke="currentColor" fill="none"/>
      <path d="M35 42H357M35 120H110V198" fill="none" stroke="#778e76" stroke-dasharray="4 3"/>
      <g fill="currentColor" font-size="13">
        <text x="35" y="18">Taxa de absorção (I)</text><text x="15" y="47">12</text>
        <text x="314" y="35">Imáx</text><text x="19" y="124">6</text><text x="19" y="202">0</text>
        <text x="47" y="215">1</text><text x="106" y="215">5</text><text x="192" y="215">11</text><text x="342" y="215">21</text>
        <text x="33" y="237">Cmin</text><text x="236" y="237">Concentração (C)</text>
      </g>
      <polyline points="${pontos}" fill="none" stroke="#316346" stroke-width="3.5"/>
      <circle id="ponto" cx="110" cy="120" r="6" fill="#b96920" stroke="white" stroke-width="2"/>
    </svg>
    <label for="concentracao">Concentração externa (C)</label>
    <input type="range" min="1" max="21" value="5" id="concentracao">
    <output for="concentracao">${descreverPonto(5)}</output>
  </figure>`
}

function compararFluxos() {
  return `<figure class="figura" id="comparar-fluxos">
    <figcaption>Quanto do fluxo original chega à raiz?</figcaption>
    <p>Use 100% como referência. Marque as mudanças, mantendo constantes a área, o gradiente e a difusividade em água.</p>
    <label><input type="checkbox" id="compactar">A compactação reduz f de 0,8 para 0,4.</label>
    <label><input type="checkbox" id="tamponar">O fator capacidade dobra. ΔI/ΔQ cai à metade.</label>
    <label><input type="checkbox" id="secar">O teor de água θ cai de 0,30 para 0,15.</label>
    <progress value="100" max="100" aria-label="Fluxo em relação ao original"></progress>
    <output for="compactar tamponar secar">Fluxo inicial de 100%. Nenhum fator mudou.</output>
  </figure>`
}
function atualizarFigura(input) {
  const figura = input.closest('.figura')
  if (!figura) return
  const saida = figura.querySelector('output')
  if (input.id === 'concentracao') {
    const c = input.valueAsNumber
    const { x, y } = pontoCurva(c)
    figura.querySelector('circle').setAttribute('cx', x)
    figura.querySelector('circle').setAttribute('cy', y)
    saida.value = descreverPonto(c)
  } else if (figura.id === 'comparar-fluxos') {
    const n = figura.querySelectorAll('input:checked').length
    const fluxo = 100 * 0.5 ** n
    figura.querySelector('progress').value = fluxo
    saida.value = n
      ? '100%' +
        ' × 0,5'.repeat(n) +
        ' = ' +
        fluxo.toLocaleString('pt-BR') +
        '%. A redução foi de ' +
        (100 - fluxo).toLocaleString('pt-BR') +
        '%.'
      : saida.defaultValue
  }
}
