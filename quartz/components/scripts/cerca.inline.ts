// Faceted multi-tag search for the /cerca page (physics corpus). Loads
// quesiti.json and combines tags across facets (gara, paese, tipo, anno,
// livello, difficoltà, area, argomento, metodo, abilità) with an AND/OR
// (TUTTI/QUALSIASI) toggle, rendering matches into a sortable table.

import { compLabel } from "./compLabel"
import { makeRowMatcher, loadSynonyms, markResultCount, type RowMatcher, type RowFields } from "./searchBoolean"

interface Q {
  href: string
  flag: string
  flag_name: string
  competition: string
  comp_code: string
  quesito: number | string
  summary: string
  answer: string
  topics: string[]
  methods: string[]
  skills: string[]
  objects: string[]
  cluster: string[]
  level: string
  difficolta: string
  tipo_gara: string
  year: number | string
  country: string
  etichetta?: string   // prova label (vault `etichetta:`), display + text search only, never a facet
}

interface Facet {
  key: keyof Q
  label: string
  multi?: boolean
  strip?: string
}

const FACETS: Facet[] = [
  { key: "comp_code", label: "Gara" },
  { key: "country", label: "Paese" },
  { key: "tipo_gara", label: "Tipo" },
  { key: "year", label: "Anno" },
  { key: "level", label: "Livello" },
  { key: "difficolta", label: "Difficoltà" },
  { key: "cluster", label: "Area", multi: true },
  { key: "topics", label: "Argomento", multi: true },
  { key: "methods", label: "Metodo", multi: true, strip: " (metodo)" },
  { key: "skills", label: "Abilità", multi: true, strip: " (competenza)" },
  { key: "objects", label: "Oggetto", multi: true, strip: " (object)" },
]

// SPA (Task 6.4, Part C): the currently-active applyHashTag() closure, so the
// module-scope "nav"/"hashchange" listeners can re-run it against whichever
// #cerca root is live right now (init() re-assigns this each full run; a
// same-page hash-only navigation reuses the existing closure/root instead of
// re-running init(), since init() early-returns once root.dataset.rendered).
let applyHashTagRef: (() => void) | null = null

const PER_PAGE_OPTS = [25, 50, 100, 250, 0] // 0 = Tutti
const RES_LS_KEY = "rgf-cerca-perpage"
function getResPerPage(): number {
  const raw = localStorage.getItem(RES_LS_KEY)
  if (raw == null) return 50
  const v = Number(raw)
  return PER_PAGE_OPTS.includes(v) ? v : 50
}

function esc(s: unknown): string {
  return String(s).replace(/[&<>"]/g, (c) =>
    c === "&" ? "&amp;" : c === "<" ? "&lt;" : c === ">" ? "&gt;" : "&quot;",
  )
}
function pretty(strip: string | undefined, v: string): string {
  let s = strip ? v.replace(strip, "") : v
  return s.charAt(0).toUpperCase() + s.slice(1)
}

async function init() {
  const root = document.getElementById("cerca")
  if (!root || root.dataset.rendered) return
  root.dataset.rendered = "1"

  const slug = document.body.dataset.slug || ""
  // absolute site root from the runtime base path (renderPage BASEPATH_RUNTIME, kept across
  // SPA navigations): a slug-depth "../" prefix breaks when the SPA fires "nav" with the
  // previous page's slug/URL depth (e.g. home -> /prove/ fetched /prove/static/...)
  const bp = document.body.dataset.basepath
  const prefix = bp !== undefined ? bp + "/" : "../".repeat((slug.match(/\//g) || []).length)
  let data: Q[]
  try {
    data = await (await fetch(prefix + "static/quesiti.json")).json()
  } catch {
    root.textContent = "Impossibile caricare i dati."
    return
  }
  // SPA (Task 6.4, Part C): vault tag slug -> facet token, so a tag click
  // (or graph tag-node click) lands pre-filtered on /cerca#tag=<slug>
  // instead of the bare unfiltered page. Tolerate failure -- degrades to
  // the pre-existing bare-/cerca behavior.
  let tagmap: Record<string, string> = {}
  try {
    tagmap = await (await fetch(prefix + "static/tagmap.json")).json()
  } catch {
    tagmap = {}
  }

  const selected = new Set<string>()
  // "GROUP" = OR within a facet group, AND across different facet groups
  //           (two years keep both; adding a topic intersects). Faceted-search default.
  // "OR"    = pure union: match ANY selected tag (OR within AND across).
  // (There is deliberately no pure-AND mode: requiring two values of the same
  //  single-value facet, e.g. year 2016 AND year 2017, can never match.)
  let mode: "GROUP" | "OR" = "GROUP"

  const facetValues: { facet: Facet; values: [string, number][] }[] = FACETS.map((facet) => {
    const counts = new Map<string, number>()
    for (const q of data) {
      const raw = q[facet.key] as unknown
      const vals = facet.multi ? (raw as string[]) || [] : raw === "" || raw == null ? [] : [String(raw)]
      for (const v of vals) counts.set(v, (counts.get(v) || 0) + 1)
    }
    let values = [...counts.entries()]
    if (facet.key === "year") values.sort((a, b) => Number(b[0]) - Number(a[0]))
    else if (facet.key === "difficolta") values.sort((a, b) => a[0].localeCompare(b[0]))
    else values.sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    return { facet, values }
  })

  // comp_code values cut to 6 chars in the vault ("Svizze") get their full name on the
  // chips; the token keeps the raw code (tagmap / hash links stay valid).
  const compNames = new Map<string, string>()
  for (const q of data) {
    if (!compNames.has(q.comp_code)) compNames.set(q.comp_code, compLabel(q.comp_code, q.country))
  }
  const chipLabel = (f: Facet, val: string): string =>
    pretty(f.strip, f.key === "comp_code" ? compNames.get(val) || val : val)

  function matches(q: Q): boolean {
    if (selected.size === 0) return false
    const test = (token: string) => {
      const [key, val] = token.split("::")
      const facet = FACETS.find((f) => f.key === key)!
      if (facet.multi) return ((q[facet.key] as unknown as string[]) || []).includes(val)
      return String(q[facet.key]) === val
    }
    const tokens = [...selected]
    // OR: pure union — a quesito matches if it carries ANY selected tag.
    if (mode === "OR") return tokens.some(test)
    // GROUP: OR within each facet group, AND across groups.
    const byGroup = new Map<string, string[]>()
    for (const token of tokens) {
      const key = token.split("::")[0]
      const arr = byGroup.get(key)
      if (arr) arr.push(token)
      else byGroup.set(key, [token])
    }
    for (const group of byGroup.values()) {
      if (!group.some(test)) return false
    }
    return true
  }

  const controls = document.createElement("div")
  controls.className = "cerca-controls"
  const facetsBox = document.createElement("div")
  facetsBox.className = "cerca-facets"
  const selectedBar = document.createElement("div")
  selectedBar.className = "cerca-selected"

  let textQuery = ""
  let textRaw = "" // query the current results were filtered with (data-search-query)
  // AND/OR/NOT, "frase", campo:valore (any quesiti.json field), synonyms
  let textMatcher: RowMatcher | null = null
  // "content" (default): the text filter also searches the full text of every quesito
  // (all languages, tags) from the tiered search shards, with the tiers picked in the
  // checkbox selector below; "table": only the table columns, as before.
  let searchMode: "table" | "content" = "content"
  let resPerPage = getResPerPage()
  let resPage = 0

  // text-search + per-page controls (shown once tags are selected) — same UX as
  // the per-page lists on concept pages (reuses .paged-* styles).
  const searchBar = document.createElement("div")
  searchBar.className = "cerca-searchbar"
  const textSearch = document.createElement("input")
  textSearch.type = "search"
  textSearch.className = "paged-search"
  textSearch.placeholder = "Cerca tra i risultati…"
  textSearch.setAttribute("aria-label", "Cerca tra i risultati")
  textSearch.title = 'Operatori: AND, OR, NOT, -parola, "frase", ( ), campo:valore (es. nazione:Japan, anno:2019). Sinonimi in più lingue inclusi.'
  void loadSynonyms(prefix).then((ok) => {
    if (ok && textSearch.value.trim()) {
      textMatcher = makeRowMatcher(textSearch.value)
      render()
    }
  })
  const ctrlRow = document.createElement("div")
  ctrlRow.className = "paged-controls"
  const countEl = document.createElement("span")
  countEl.className = "paged-count"
  const perSel = document.createElement("select")
  perSel.className = "paged-perpage"
  for (const n of PER_PAGE_OPTS) {
    const o = document.createElement("option")
    o.value = String(n)
    o.textContent = n === 0 ? "Tutti" : String(n)
    if (n === resPerPage) o.selected = true
    perSel.appendChild(o)
  }
  const perLbl = document.createElement("label")
  perLbl.className = "paged-perpage-label"
  perLbl.append("mostra ", perSel, " per pagina")
  ctrlRow.append(countEl, perLbl)
  const modeBtn = document.createElement("button")
  modeBtn.type = "button"
  modeBtn.className = "cerca-modebtn"
  const syncModeBtn = () => {
    modeBtn.textContent = searchMode === "content" ? "Ricerca: testo completo" : "Ricerca: titolo/gara"
    modeBtn.setAttribute("aria-pressed", String(searchMode === "content"))
    textSearch.placeholder =
      searchMode === "content" ? "Cerca nel testo completo dei quesiti…" : "Cerca tra i risultati…"
  }
  syncModeBtn()
  const depth = () => (window as any).__searchDepth as Window["__mateSearch"] | undefined
  modeBtn.addEventListener("click", () => {
    searchMode = searchMode === "table" ? "content" : "table"
    syncModeBtn()
    resPage = 0
    if (searchMode === "content" && textSearch.value.trim()) void depth()?.ensureTiers().then(() => render())
    render()
  })
  const tierBox = document.createElement("fieldset")
  tierBox.className = "sd-tiers cerca-tiers"
  const dApi = depth()
  if (dApi?.mountTierSelector) void dApi.mountTierSelector(tierBox)
  document.addEventListener("searchdepth-loaded", () => {
    if (textSearch.isConnected && textRaw && searchMode === "content") render()
  })
  searchBar.append(textSearch, modeBtn, tierBox, ctrlRow)
  const resultsBox = document.createElement("div")
  resultsBox.className = "cerca-results"
  const pager = document.createElement("nav")
  pager.className = "paged-pager"
  root.replaceChildren(controls, facetsBox, selectedBar, searchBar, resultsBox, pager)

  let debounce: ReturnType<typeof setTimeout>
  textSearch.addEventListener("input", () => {
    clearTimeout(debounce)
    debounce = setTimeout(() => {
      textQuery = textSearch.value.trim().toLowerCase()
      textRaw = textSearch.value.trim()
      textMatcher = makeRowMatcher(textSearch.value)
      resPage = 0
      render()
      if (textRaw && searchMode === "content") void depth()?.ensureTiers().then(() => render())
    }, 120)
  })
  perSel.addEventListener("change", () => {
    resPerPage = Number(perSel.value)
    localStorage.setItem(RES_LS_KEY, String(resPerPage))
    resPage = 0
    render()
  })

  const toggle = document.createElement("button")
  toggle.className = "cerca-toggle"
  function syncToggle() {
    toggle.textContent =
      mode === "GROUP"
        ? "Corrispondenza: AND tra categorie · OR nella stessa"
        : "Corrispondenza: QUALSIASI tag (OR)"
  }
  toggle.addEventListener("click", () => {
    mode = mode === "GROUP" ? "OR" : "GROUP"
    syncToggle()
    render()
  })
  syncToggle()
  controls.appendChild(toggle)

  for (const { facet, values } of facetValues) {
    if (!values.length) continue
    const sec = document.createElement("details")
    sec.className = "cerca-facet"
    const sum = document.createElement("summary")
    sum.textContent = `${facet.label} (${values.length})`
    sec.appendChild(sum)
    const chips = document.createElement("div")
    chips.className = "cerca-chips"
    for (const [val, count] of values) {
      const token = `${facet.key}::${val}`
      const chip = document.createElement("button")
      chip.className = "cerca-chip"
      chip.dataset.token = token
      chip.innerHTML = `${esc(chipLabel(facet, val))} <span class="cerca-n">${count}</span>`
      chip.addEventListener("click", () => {
        if (selected.has(token)) selected.delete(token)
        else selected.add(token)
        render()
      })
      chips.appendChild(chip)
    }
    sec.appendChild(chips)
    facetsBox.appendChild(sec)
  }

  let sortKey: keyof Q = "competition"
  let sortDir = 1

  function matchedRows(): Q[] {
    let rows = data.filter(matches)
    const tm = textMatcher
    if (textQuery && tm) {
      const d = searchMode === "content" ? depth() : undefined
      rows = rows.filter((r) => {
        let hay =
          String(r.summary || "") + " " + String(r.competition || "") + " " + String(r.etichetta || "") + " " + String(r.comp_code || "") + " " + String(r.quesito || "")
        if (d) hay += " " + d.contentFor(r.href)
        return tm(hay, r as unknown as RowFields)
      })
    }
    rows.sort((a, b) => {
      let av: any = a[sortKey], bv: any = b[sortKey]
      if (sortKey === "quesito" || sortKey === "year") { av = Number(av); bv = Number(bv) }
      if (av < bv) return -sortDir
      if (av > bv) return sortDir
      if (a.competition !== b.competition) return a.competition < b.competition ? -1 : 1
      return Number(a.quesito) - Number(b.quesito)
    })
    return rows
  }

  function renderResults() {
    if (selected.size === 0) {
      searchBar.style.display = "none"
      pager.innerHTML = ""
      resultsBox.innerHTML = `<p class="cerca-hint">Seleziona dei tag qui sopra per vedere i quesiti.</p>`
      markResultCount(countEl, null, "")
      return
    }
    searchBar.style.display = ""
    const rows = matchedRows()
    const total = rows.length
    const pc = resPerPage === 0 ? 1 : Math.max(1, Math.ceil(total / resPerPage))
    if (resPage >= pc) resPage = pc - 1
    const start = resPerPage === 0 ? 0 : resPage * resPerPage
    const shown = resPerPage === 0 ? rows : rows.slice(start, start + resPerPage)
    countEl.textContent =
      total === 0 ? "0 quesiti"
        : pc > 1 ? `${total} quesiti — ${start + 1}–${start + shown.length} (pag. ${resPage + 1}/${pc})`
        : `${total} quesiti`
    markResultCount(countEl, total, textRaw)
    if (total === 0) {
      resultsBox.innerHTML = `<p class="paged-empty">Nessun risultato.</p>`
      pager.innerHTML = ""
      return
    }
    // Same 6-column layout as the concept-page paged-table (Stato / Gara /
    // Livello / Anno / N° / Descrizione) so every table on the site is uniform.
    const cols: [keyof Q, string, string][] = [
      ["country", "Stato", "paged-c-flag"],
      ["competition", "Gara", "paged-c-gara"],
      ["level", "Livello", "paged-c-liv"],
      ["year", "Anno", "paged-c-year"],
      ["quesito", "N°", "paged-c-prob"],
      ["summary", "Descrizione", "paged-c-desc"],
    ]
    const arrow = (k: keyof Q) => (sortKey === k ? (sortDir > 0 ? " ▲" : " ▼") : "")
    const head = cols
      .map(([k, l, cls]) => `<th data-k="${k}" class="paged-sort ${cls}">${l}${arrow(k)}</th>`)
      .join("")
    const body = shown
      .map((r) => {
        const flag = r.flag
          ? `<td class="paged-c-flag"><img class="paged-flagimg" src="https://flagcdn.com/${r.flag}.svg" alt="${esc(r.flag_name)}" title="${esc(r.flag_name)}" width="22" height="16" loading="lazy"></td>`
          : `<td class="paged-c-flag"><span class="paged-flag-globe" title="${esc(r.flag_name || "Internazionale")}">\u{1f30d}</span></td>`
        return (
          `<tr>${flag}` +
          `<td class="paged-c-gara"><a href="${prefix}${esc(r.href)}">${esc(r.competition) || "(gara)"}${r.etichetta ? ` <span class="paged-eti">· ${esc(r.etichetta)}</span>` : ""}</a></td>` +
          `<td class="paged-c-liv">${r.level ? esc(r.level) : ""}</td>` +
          `<td class="paged-c-year">${r.year ? esc(r.year) : ""}</td>` +
          `<td class="paged-c-prob">${esc(r.quesito)}</td>` +
          `<td class="paged-c-desc">${r.summary ? esc(r.summary) : ""}</td></tr>`
        )
      })
      .join("")
    resultsBox.innerHTML =
      `<table class="qtable-table paged-table"><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table>`
    resultsBox.querySelectorAll<HTMLElement>("th.paged-sort").forEach((th) =>
      th.addEventListener("click", () => {
        const k = th.dataset.k as keyof Q
        if (sortKey === k) sortDir *= -1
        else { sortKey = k; sortDir = 1 }
        resPage = 0
        render()
      }),
    )
    renderResPager(pc)
  }

  function renderResPager(pc: number) {
    if (pc <= 1) { pager.innerHTML = ""; return }
    const btn = (label: string, target: number, disabled: boolean, cur = false) =>
      `<button class="paged-btn${cur ? " current" : ""}" data-p="${target}" ${disabled ? "disabled" : ""}>${label}</button>`
    const nums: string[] = []
    const win = 2
    const lo = Math.max(0, resPage - win)
    const hi = Math.min(pc - 1, resPage + win)
    if (lo > 0) { nums.push(btn("1", 0, false)); if (lo > 1) nums.push(`<span class="paged-ellip">…</span>`) }
    for (let i = lo; i <= hi; i++) nums.push(btn(String(i + 1), i, false, i === resPage))
    if (hi < pc - 1) { if (hi < pc - 2) nums.push(`<span class="paged-ellip">…</span>`); nums.push(btn(String(pc), pc - 1, false)) }
    pager.innerHTML = btn("‹ Prec", resPage - 1, resPage === 0) + nums.join("") + btn("Succ ›", resPage + 1, resPage >= pc - 1)
    pager.querySelectorAll<HTMLButtonElement>("button[data-p]").forEach((b) =>
      b.addEventListener("click", () => {
        resPage = Number(b.dataset.p)
        renderResults()
        searchBar.scrollIntoView({ block: "start", behavior: "smooth" })
      }),
    )
  }

  function renderSelected() {
    if (selected.size === 0) {
      selectedBar.innerHTML = ""
      return
    }
    selectedBar.innerHTML =
      `<span class="cerca-sel-label">Tag attivi:</span> ` +
      [...selected]
        .map((token) => {
          const [key, val] = token.split("::")
          const f = FACETS.find((x) => x.key === key)!
          return `<button class="cerca-chip active" data-token="${esc(token)}">${esc(f.label)}: ${esc(chipLabel(f, val))} ✕</button>`
        })
        .join("") +
      ` <button class="cerca-clear">Azzera</button>`
    selectedBar.querySelectorAll<HTMLElement>(".cerca-chip.active").forEach((b) =>
      b.addEventListener("click", () => {
        selected.delete(b.dataset.token!)
        render()
      }),
    )
    selectedBar.querySelector(".cerca-clear")?.addEventListener("click", () => {
      selected.clear()
      render()
    })
  }

  function syncChipStates() {
    facetsBox.querySelectorAll<HTMLElement>(".cerca-chip").forEach((c) => {
      c.classList.toggle("active", selected.has(c.dataset.token!))
    })
  }

  function render() {
    syncChipStates()
    renderSelected()
    renderResults()
  }

  render()

  // SPA (Task 6.4, Part C): pre-select a tag carried in the URL as
  // #tag=<encodeURIComponent(vault-tag-slug)> -- fired by a tag click
  // (patch-tag-links-fork.mjs) or a graph tag-node click. Handles both a
  // cold direct load of /cerca#tag=... (called here, right after the first
  // render) and a same-page hash-only navigation that never re-runs init()
  // (wired to "hashchange"/"nav" below via applyHashTagRef). Idempotent: a
  // token already in `selected` is a no-op, so re-invoking never double-adds
  // or re-renders needlessly.
  function applyHashTag() {
    const m = location.hash.match(/^#tag=(.+)$/)
    if (!m) return
    let slug: string
    try {
      slug = decodeURIComponent(m[1])
    } catch {
      return
    }
    // tagmap keys are force-lowercased (preprocess buildTagMap) to match Quartz's
    // lowercased tag hrefs; look up lowercased defensively in case any emitter
    // ever passes a mixed-case slug (falls back to bare /cerca on a real miss).
    const token = tagmap[slug] ?? tagmap[slug.toLowerCase()]
    if (!token) return
    const key = token.split("::")[0]
    if (!FACETS.some((f) => f.key === key)) return // guard: token's facet key must be real
    if (selected.has(token)) return
    selected.add(token)
    render()
  }
  applyHashTagRef = applyHashTag
  applyHashTag()
}

document.addEventListener("nav", async () => {
  await init()
  applyHashTagRef?.()
})
window.addEventListener("hashchange", () => applyHashTagRef?.())
init()
