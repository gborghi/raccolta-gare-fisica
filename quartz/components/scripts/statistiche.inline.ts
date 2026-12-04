// Carica /static/statistiche.js solo sulla pagina /statistiche, e di nuovo dopo
// una navigazione SPA. Il file è same-origin: la CSP non ammette altro.
function bootStatistiche() {
  const root = document.getElementById("statistiche")
  if (!root) return
  const w = window as unknown as { __statRender?: () => void }
  if (w.__statRender) {
    w.__statRender()
    return
  }
  if (root.dataset.loading) return
  root.dataset.loading = "1"
  const bp = document.body.dataset.basepath
  const slug = document.body.dataset.slug || ""
  const prefix = bp !== undefined ? bp + "/" : "../".repeat((slug.match(/\//g) || []).length)
  const s = document.createElement("script")
  s.src = prefix + "static/statistiche.js?v=4c122472e8"
  s.onload = () => {
    delete root.dataset.loading
  }
  document.body.appendChild(s)
}

document.addEventListener("nav", bootStatistiche)
bootStatistiche()
