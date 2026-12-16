// Rode com "node tests/conteudo.cjs". Usa apenas os módulos nativos do Node.
const fs = require('node:fs')
const path = require('node:path')
const vm = require('node:vm')
const assert = require('node:assert/strict')
const raiz = path.join(__dirname, '..')
const html = fs.readFileSync(path.join(raiz, 'index.html'), 'utf8')
const scripts = [...html.matchAll(/<script[^>]*src="([^"]+)"/g)].map((m) => m[1])
const contexto = vm.createContext({})
for (const src of scripts) {
  const script = new vm.Script(fs.readFileSync(path.join(raiz, src), 'utf8'), { filename: src })
  if (!src.endsWith('/guia.js')) script.runInContext(contexto)
}
const capitulos = vm.runInContext('guia', contexto)
for (const [id, cap] of Object.entries(capitulos)) {
  assert.ok(fs.existsSync(path.join(raiz, 'assets/img', id + '.webp')), id)
  const ids = new Set()
  let n = 0
  for (const s of cap.secoes) {
    assert.match(s.id, /^[a-z0-9-]+$/)
    assert.ok(!ids.has(s.id), s.id)
    ids.add(s.id)
    for (const k of ['nav', 'titulo', 'paginas', 'chave', 'texto'])
      assert.ok(s[k]?.trim(), id + '/' + s.id + ' ' + k)
    assert.ok(s.exemplo.length === 2 && s.exemplo.every(Boolean))
    assert.ok(s.erros.length)
    for (const e of s.erros) assert.ok(e.length === 2 && e.every(Boolean))
    n += s.erros.length
  }
  for (const [alvo, q, r] of cap.casos) assert.ok(ids.has(alvo) && q && r, alvo)
  console.log(cap.nome, ids.size, 'tópicos,', n, 'pegadinhas,', cap.casos.length, 'discursivas')
}
assert.ok(Object.keys(capitulos).length)
