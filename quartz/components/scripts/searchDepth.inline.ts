// Tiered depth search — shards search-t{0..3}.json. (Ported from raccolta-gare-mate to
// raccolta-gare-fisica: same shards, same selector, same boolean syntax.) Desktop users pick any
// combination of tiers (checkboxes); phones only see tiers that fit in memory
// (t3 «Completo» is excluded). Only the selected shards are fetched, then merged
// without duplicate slugs. Boolean syntax lives in searchDepth.ts and must not
// be bypassed: no toLowerCase() on the raw query before parseBooleanQuery.
import FlexSearch from "flexsearch"
import {
  Doc,
  Entry,
  parseBooleanQuery,
  queryTerms,
  docMatchesBool,
  intersectIds,
  unionIds,
  fieldsMatchQuery,
  TIER_INFO,
  STORAGE_KEY_TIERS,
  defaultTiers,
  normalizeTiers,
  parseStoredTiers,
  mergeDesiredTiers,
  tiersForStop,
  clampTierStop,
  cumulativeBytes,
  MOBILE_MAX_TIER,
  HEAVY_BYTES,
  mergeSelectedEntries,
  formatBytes,
  type BoolOp,
} from "./searchDepth"
import {
  planQuery,
  positiveTerms,
  makeRowMatcher,
  loadSynonyms,
  type RowFields,
} from "./searchBoolean"

const CANDIDATE_LIMIT = 20000
const BUILD_CHUNK = 400
const RESULTS_PER_PAGE = 20

type TierManifest = { mobileMax: number; tiers: { id: number; bytes: number; entries: number }[] }

const entryCache = new Map<number, Entry[]>()
let manifest: TierManifest | null = null
let store = new Map<string, Doc>()
let index: any = null
let desiredTiers: number[] = readDesired()
let loadedKey = ""
let ensureChain: Promise<void> = Promise.resolve()
let ensureGen = 0

function readDesired(): number[] {
  try {
    return parseStoredTiers(localStorage.getItem(STORAGE_KEY_TIERS), isMobile())
  } catch {
    return defaultTiers(isMobile())
  }
}

function yieldToUI(): Promise<void> {
  return new Promise((r) => setTimeout(r, 0))
}

function basePath(): string {
  return document.body.dataset.basepath ?? ""
}

function isMobile(): boolean {
  return matchMedia("(max-width: 800px)").matches || matchMedia("(pointer: coarse)").matches
}

function effectiveTiers(src: number[] = desiredTiers): number[] {
  return normalizeTiers(src, isMobile())
}

function selectionKey(tiers: number[]): string {
  return tiers.join(",")
}

function newIndex(): any {
  return new (FlexSearch as any).Document({
    document: { id: "id", index: ["title", "content", "tags"], store: false },
    tokenize: "forward",
  })
}

async function fetchJson(file: string): Promise<any> {
  try {
    const r = await fetch(`${basePath()}/static/${file}`)
    return r.ok ? await r.json() : null
  } catch {
    return null
  }
}

async function loadManifest(): Promise<TierManifest | null> {
  if (manifest) return manifest
  const j = await fetchJson("search-tiers.json")
  if (j && Array.isArray(j.tiers)) manifest = j as TierManifest
  return manifest
}

async function fetchTierEntries(tier: number): Promise<Entry[]> {
  if (entryCache.has(tier)) return entryCache.get(tier)!
  const file = `search-t${tier}.json`
  const j = await fetchJson(file)
  const out: Entry[] = []
  const take = async (obj: any) => {
    if (!obj) return
    if (Array.isArray(obj.buckets)) {
      for (const b of obj.buckets) await take(await fetchJson(b))
      return
    }
    out.push(...((obj.entries ?? []) as Entry[]))
  }
  await take(j)
  entryCache.set(tier, out)
  return out
}

async function buildIndex(docs: Doc[]): Promise<any> {
  const idx = newIndex()
  let i = 0
  for (const d of docs) {
    idx.add({ id: d.id, title: d.title, content: d.content, tags: (d.tags || []).join(" ") })
    if (++i % BUILD_CHUNK === 0) await yieldToUI()
  }
  return idx
}

async function ensureTiers(want?: number[]): Promise<void> {
  if (want) desiredTiers = mergeDesiredTiers(want, desiredTiers, isMobile())
  const myGen = ++ensureGen
  const job = ensureChain.then(async () => {
    if (myGen !== ensureGen) return
    const effective = effectiveTiers()
    const key = selectionKey(effective)
    if (key === loadedKey && index) {
      document.dispatchEvent(
        new CustomEvent("searchdepth-loaded", { detail: { tiers: effective } }),
      )
      return
    }
    const parts: { id: number; entries: Entry[] }[] = []
    for (const id of effective) {
      parts.push({ id, entries: await fetchTierEntries(id) })
    }
    if (myGen !== ensureGen) return
    const docs = mergeSelectedEntries(parts)
    const nextIndex = await buildIndex(docs)
    if (myGen !== ensureGen) return
    store = new Map(docs.map((d) => [d.id, d]))
    index = nextIndex
    loadedKey = key
    document.dispatchEvent(
      new CustomEvent("searchdepth-loaded", { detail: { tiers: effective } }),
    )
  })
  ensureChain = job.catch((err) => {
    console.error("search tiers", err)
    tiersLoading = false
    refreshSelectors()
  })
  await job
}

function persistDesired(): void {
  try {
    localStorage.setItem(STORAGE_KEY_TIERS, JSON.stringify(desiredTiers))
  } catch {}
}

async function setTiers(ids: number[]): Promise<void> {
  const effective = normalizeTiers(ids, isMobile())
  desiredTiers = mergeDesiredTiers(effective, desiredTiers, isMobile())
  persistDesired()
  await ensureTiers(effective)
}

function countOcc(hay: string, needle: string): number {
  if (!needle) return 0
  let n = 0
  let i = hay.indexOf(needle)
  while (i !== -1) {
    n++
    i = hay.indexOf(needle, i + needle.length)
  }
  return n
}

function scoreDoc(d: Doc, tokens: string[]): number {
  const title = (d.title || "").toLowerCase()
  const content = (d.content || "").toLowerCase()
  const tags = (d.tags || []).join(" ").toLowerCase()
  let score = 0
  let matched = false
  for (const tk of tokens) {
    const tHits = countOcc(title, tk)
    const cHits = countOcc(content, tk)
    const gHits = countOcc(tags, tk)
    if (tHits) {
      score += 100 + tHits * 10
      matched = true
    }
    if (gHits) {
      score += 40 + gHits * 5
      matched = true
    }
    if (cHits) {
      score += cHits * 10
      matched = true
    }
  }
  return matched ? score : -1
}

function idsForTerm(term: string): string[] {
  const seen = new Set<string>()
  const out: string[] = []
  if (!index) return out
  for (const group of index.search(term, { limit: CANDIDATE_LIMIT, enrich: false }) as any[]) {
    for (const id of group.result ?? group) {
      if (!seen.has(id)) {
        seen.add(id)
        out.push(id)
      }
    }
  }
  return out
}


// ---- Ricerca avanzata (NOT, -parola, campo:valore, sinonimi) ----------------------
// The physics site already had these (searchBoolean.ts, shared with /cerca and the page
// lists). The tiered modal keeps them: a query that uses NOT / -word / campo:valore is
// evaluated by makeRowMatcher over every loaded document (text of the selected tiers +
// tags + the quesito metadata row from quesiti.json), so «nazione:Japan NOT attrito»
// behaves the same in the modal, in /cerca and in the concept lists.
const RICH_RE = /(^|[\s(])(NOT(\s|$)|-[^\s-])|(^|[\s(])[\p{L}_]{2,}:[^\s:]/u
function needsRich(q: string): boolean {
  return RICH_RE.test(q) && !/[&|]/.test(q)
}

let rowFields: Map<string, RowFields> | null = null
let rowFieldsLoading: Promise<void> | null = null
function loadRowFields(): Promise<void> {
  if (rowFields) return Promise.resolve()
  if (!rowFieldsLoading) {
    rowFieldsLoading = fetchJson("quesiti.json")
      .then((rows: any) => {
        const m = new Map<string, RowFields>()
        for (const r of Array.isArray(rows) ? rows : []) if (r && r.href) m.set(r.href, r as RowFields)
        rowFields = m
        document.dispatchEvent(new CustomEvent("searchdepth-loaded", { detail: { fields: true } }))
      })
      .catch(() => {
        rowFields = new Map()
      })
    void loadSynonyms(`${basePath()}/`).then(() => {})
  }
  return rowFieldsLoading
}

function searchRich(q: string): Doc[] {
  const plan = planQuery(q.trim())
  const matcher = makeRowMatcher(q)
  if (!matcher) return []
  void loadRowFields()
  const pos =
    plan.mode === "boolean"
      ? positiveTerms(plan.ast)
          .map((w) => w.toLowerCase())
          .filter((w) => w.length > 1)
      : []
  const out: { d: Doc; s: number }[] = []
  for (const d of store.values()) {
    const hay = `${d.title || ""} ${d.content || ""} ${(d.tags || []).join(" ")}`
    if (!matcher(hay, rowFields?.get(d.slug))) continue
    const low = hay.toLowerCase()
    let score = 0
    for (const w of pos) score += (d.title || "").toLowerCase().includes(w) ? 100 : low.includes(w) ? 10 : 0
    out.push({ d, s: score })
    if (out.length > CANDIDATE_LIMIT) break
  }
  out.sort((a, b) => b.s - a.s)
  return out.map((x) => x.d)
}

function search(q: string, defaultOp: BoolOp = "or"): Doc[] {
  if (index && needsRich(q)) return searchRich(q)
  const parsed = parseBooleanQuery(q, defaultOp)
  if (!index || !parsed.clauses.length) return []
  const tokens = queryTerms(parsed)
  const clausePools = parsed.clauses.map((cl) => intersectIds(cl.terms.map((t) => idsForTerm(t.v))))
  const pool = unionIds(clausePools)
  const ranked = pool
    .map((id) => store.get(id))
    .filter(Boolean)
    .map((d) => ({ d: d as Doc, s: scoreDoc(d as Doc, tokens) }))
    .filter((x) => x.s >= 0 && docMatchesBool(x.d, parsed))
    .sort((a, b) => b.s - a.s)
  return ranked.map((x) => x.d)
}

function hitHref(d: Doc): string {
  return `${basePath()}/${d.slug}`.replace(/([^:])\/\/+/g, "$1/")
}
function esc(s: string): string {
  return s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!)
}

function bytesFor(id: number): number {
  return manifest?.tiers.find((t) => t.id === id)?.bytes ?? 0
}

// ---- Depth SLIDER (cumulative: Rapido → +Standard → +Quesiti → +Completo) ---------------
// One element tree per host (the modal and the /cerca page each mount one). It is built once
// and then only repainted, so a repaint (searchdepth-loaded) never replaces the thumb the
// user is dragging. The slider always spans the 4 stops; on a phone it stops at t2 (t3 is
// too heavy) and says so. Choice persists in localStorage via setTiers().
function currentStop(): number {
  const eff = effectiveTiers()
  return eff.length ? eff[eff.length - 1] : 0
}

let tiersLoading = false

function describeStop(stop: number): string {
  const info = TIER_INFO[stop]
  const bytes = manifest ? cumulativeBytes(manifest.tiers, stop) : 0
  return `${info.name}${bytes ? ` · ${formatBytes(bytes)}` : ""} — ${info.label}`
}

function stopNote(stop: number, mobile: boolean): string {
  const full = bytesFor(3) ? ` (${formatBytes(bytesFor(3))})` : ""
  if (mobile) {
    const bytes = manifest ? cumulativeBytes(manifest.tiers, stop) : 0
    const heavy = bytes >= HEAVY_BYTES
    const warn = heavy
      ? `Attenzione: questo livello scarica ${formatBytes(bytes)} e su telefono può essere lento. `
      : ""
    return `${warn}«Completo»${full} non è disponibile sul telefono: troppo pesante.`
  }
  if (stop === 3) return `Completo${full}: il primo caricamento può richiedere qualche secondo.`
  return ""
}

function paintSelector(host: HTMLElement, shownStop?: number): void {
  const slider = host.querySelector<HTMLInputElement>(".sd-slider")
  if (!slider) return
  const mobile = isMobile()
  const stop = shownStop ?? currentStop()
  if (host.dataset.dragging !== "1" && shownStop === undefined) slider.value = String(stop)
  slider.setAttribute("aria-valuetext", TIER_INFO[stop].name)
  host.querySelectorAll<HTMLButtonElement>(".sd-mark").forEach((m) => {
    const id = Number(m.dataset.stop)
    const off = mobile && id > MOBILE_MAX_TIER
    m.classList.toggle("sd-mark-active", id === stop)
    m.classList.toggle("sd-mark-off", off)
    m.setAttribute("aria-disabled", off ? "true" : "false")
    m.setAttribute("aria-pressed", id === stop ? "true" : "false")
  })
  const label = host.querySelector<HTMLElement>(".sd-slider-label")
  if (label) label.textContent = describeStop(stop)
  const note = host.querySelector<HTMLElement>(".sd-tier-note")
  if (note) {
    const t = stopNote(stop, mobile)
    note.textContent = t
    note.hidden = !t
  }
  const spin = host.querySelector<HTMLElement>(".sd-spin")
  if (spin) spin.hidden = !tiersLoading
  host.classList.toggle("sd-tiers-loading", tiersLoading)
}

function commitStop(stop: number): void {
  const want = clampTierStop(stop, isMobile())
  if (want === currentStop() && index && loadedKey === selectionKey(effectiveTiers())) {
    desiredTiers = mergeDesiredTiers(tiersForStop(want), desiredTiers, isMobile())
    persistDesired()
    refreshSelectors()
    return
  }
  tiersLoading = true
  void setTiers(tiersForStop(want))
  refreshSelectors()
}

function renderTierSelector(host: HTMLElement): void {
  if (!host.querySelector(".sd-slider")) {
    host.classList.add("sd-tiers")
    host.innerHTML = `
      <legend class="sd-tiers-legend">Precisione della ricerca</legend>
      <div class="sd-slider-wrap">
        <input class="sd-slider" type="range" min="0" max="${TIER_INFO.length - 1}" step="1" value="${currentStop()}" aria-label="Precisione della ricerca" />
        <span class="sd-spin" hidden aria-hidden="true"></span>
      </div>
      <div class="sd-slider-marks" role="group" aria-label="Livelli di ricerca">${TIER_INFO.map(
        (i) => `<button type="button" class="sd-mark" data-stop="${i.id}">${esc(i.name)}</button>`,
      ).join("")}</div>
      <p class="sd-slider-label"></p>
      <p class="sd-tier-note" hidden></p>`
    const slider = host.querySelector<HTMLInputElement>(".sd-slider")!
    const clampShown = () => {
      let s = Number(slider.value)
      if (isMobile() && s > MOBILE_MAX_TIER) {
        s = MOBILE_MAX_TIER
        slider.value = String(s)
      }
      return s
    }
    const drag = (on: boolean) => () => {
      host.dataset.dragging = on ? "1" : "0"
    }
    slider.addEventListener("pointerdown", drag(true))
    slider.addEventListener("touchstart", drag(true), { passive: true })
    slider.addEventListener("pointerup", drag(false))
    slider.addEventListener("pointercancel", drag(false))
    slider.addEventListener("touchend", drag(false))
    slider.addEventListener("input", () => paintSelector(host, clampShown()))
    slider.addEventListener("change", () => {
      host.dataset.dragging = "0"
      commitStop(clampShown())
    })
    host.querySelectorAll<HTMLButtonElement>(".sd-mark").forEach((m) => {
      m.addEventListener("click", () => {
        const id = Number(m.dataset.stop)
        if (isMobile() && id > MOBILE_MAX_TIER) {
          slider.value = String(MOBILE_MAX_TIER)
          paintSelector(host, MOBILE_MAX_TIER)
          return
        }
        slider.value = String(id)
        commitStop(id)
      })
    })
  }
  paintSelector(host)
}

const selectorHosts = new Set<HTMLElement>()

async function mountTierSelector(host: HTMLElement): Promise<void> {
  selectorHosts.add(host)
  renderTierSelector(host)
  await loadManifest()
  renderTierSelector(host)
}

function refreshSelectors(): void {
  for (const host of selectorHosts) {
    if (host.isConnected) renderTierSelector(host)
  }
}

document.addEventListener("searchdepth-loaded", (e) => {
  if (!(e as CustomEvent).detail?.fields) tiersLoading = false
  refreshSelectors()
})

function ensureUI(): void {
  if (document.querySelector(".sd-button")) return

  const btn = document.createElement("button")
  // Also `.search-button`: the masthead magnifying glass (navbar.inline.ts) clicks
  // that class. Keep the button in the DOM but visually hidden so it does not
  // appear in the collapsible left sidebar (Atlas e551f64).
  btn.className = "sd-button search-button"
  btn.type = "button"
  btn.setAttribute("aria-label", "Cerca nel testo")
  btn.tabIndex = -1
  btn.dataset.persist = ""
  document.body.appendChild(btn)

  const modal = document.createElement("div")
  modal.className = "sd-modal"
  modal.dataset.persist = ""
  modal.innerHTML = `
    <div class="sd-inner" role="dialog" aria-modal="true" aria-label="Cerca">
      <input class="sd-input" type="text" placeholder="Cerca…  &quot;frase&quot;  &amp;  |  ( )" aria-label="Cerca" autocomplete="off" />
      <fieldset class="sd-tiers"></fieldset>
      <div class="sd-bool" role="group" aria-label="Tutte le parole o una qualsiasi">
        <button type="button" class="sd-bool-btn active" data-op="or">OR</button>
        <button type="button" class="sd-bool-btn" data-op="and">AND</button>
      </div>
      <p class="sd-help">AND &amp; &amp;&amp; · OR | || · NOT o -parola · "frase esatta" · campo:valore (nazione:Japan, anno:2019). and/or minuscoli sono parole.</p>
      <p class="sd-status" role="status" aria-live="polite"></p>
      <div class="sd-results-container"></div>
      <div class="sd-pagination"></div>
    </div>`
  document.body.appendChild(modal)

  const input = modal.querySelector(".sd-input") as HTMLInputElement
  const resultsContainer = modal.querySelector(".sd-results-container") as HTMLElement
  const paginationContainer = modal.querySelector(".sd-pagination") as HTMLElement
  const tiersHost = modal.querySelector(".sd-tiers") as HTMLElement
  const statusEl = modal.querySelector(".sd-status") as HTMLElement
  void mountTierSelector(tiersHost)

  let defaultOp: BoolOp = "or"
  const boolBtns = modal.querySelectorAll(".sd-bool-btn") as NodeListOf<HTMLButtonElement>
  const paintBool = () => {
    const parsed = parseBooleanQuery(input.value, defaultOp)
    const shown: BoolOp = parsed.explicit ? (parsed.clauses.length > 1 ? "or" : "and") : defaultOp
    boolBtns.forEach((b) => b.classList.toggle("active", b.dataset.op === shown))
  }
  boolBtns.forEach((b) => {
    b.addEventListener("click", () => {
      defaultOp = (b.dataset.op as BoolOp) || "or"
      paintBool()
      currentPage = 0
      render()
    })
  })

  let currentPage = 0
  let currentHits: Doc[] = []

  const render = () => {
    currentHits = search(input.value, defaultOp)
    const totalPages = Math.max(1, Math.ceil(currentHits.length / RESULTS_PER_PAGE))
    const start = currentPage * RESULTS_PER_PAGE
    const pageHits = currentHits.slice(start, start + RESULTS_PER_PAGE)
    resultsContainer.innerHTML = `<ul class="sd-results" role="listbox">${pageHits
      .map((d) => {
        const kind = d.slug.includes("#") ? "quesito" : "pagina"
        return `<li role="option"><a class="sd-hit" href="${esc(hitHref(d))}"><span class="sd-hit-title">${esc(
          d.title || d.slug,
        )}</span><span class="sd-hit-author">${esc(kind)}</span></a></li>`
      })
      .join("")}</ul>`
    paginationContainer.innerHTML = `
      <div class="sd-pagination">
        <span class="sd-pagination-count">${currentHits.length ? `${Math.min(start + 1, currentHits.length)}–${Math.min(start + RESULTS_PER_PAGE, currentHits.length)} di ${currentHits.length}` : "0"}</span>
        <div>
          <button class="sd-pag-prev" ${currentPage === 0 ? "disabled" : ""}>Prec</button>
          <button class="sd-pag-next" ${currentPage >= totalPages - 1 ? "disabled" : ""}>Succ</button>
        </div>
      </div>`
  }

  paginationContainer.addEventListener("click", (e) => {
    const target = e.target as HTMLElement
    if (target.matches(".sd-pag-prev") && currentPage > 0) {
      currentPage--
      render()
    } else if (target.matches(".sd-pag-next") && currentPage < Math.ceil(currentHits.length / RESULTS_PER_PAGE) - 1) {
      currentPage++
      render()
    }
  })

  let t: number | undefined
  input.addEventListener("input", () => {
    clearTimeout(t)
    currentPage = 0
    paintBool()
    t = window.setTimeout(render, 90)
  })
  document.addEventListener("searchdepth-loaded", () => {
    currentPage = 0
    if (modal.classList.contains("active")) render()
  })

  const open = () => {
    ;(window as any).__rgmSearchPending = false
    modal.classList.add("active")
    document.documentElement.style.overflow = "hidden"
    currentPage = 0
    input.focus()
    // Paint the modal first: downloading + indexing the tiers is heavy on a phone.
    statusEl.textContent = "Carico l’indice di ricerca…"
    requestAnimationFrame(() => {
      setTimeout(() => {
        void ensureTiers()
          .then(() => {
            statusEl.textContent = ""
            render()
          })
          .catch(() => {
            statusEl.textContent = "Indice di ricerca non disponibile."
          })
      }, 30)
    })
  }
  const close = () => {
    modal.classList.remove("active")
    document.documentElement.style.overflow = ""
  }
  btn.addEventListener("click", open)
  // A lens tap that arrived before this UI existed (Navbar inline script) is honoured now.
  if ((window as any).__rgmSearchPending) open()
  modal.addEventListener("click", (e) => {
    if (e.target === modal) close()
  })
  resultsContainer.addEventListener("click", close)
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") close()
    if ((e.ctrlKey || e.metaKey) && (e.key === "k" || e.key === "K")) {
      e.preventDefault()
      if (modal.classList.contains("active")) close()
      else open()
      return
    }
    if (
      e.key === "/" &&
      !modal.classList.contains("active") &&
      (document.activeElement === document.body || document.activeElement === null)
    ) {
      e.preventDefault()
      open()
    }
  })
}

function contentFor(id: string): string {
  const d = store.get(id)
  return d ? `${d.title || ""} ${d.content || ""} ${(d.tags || []).join(" ")}` : ""
}

declare global {
  interface Window {
    __searchDepth?: Window["__mateSearch"]
    __mateSearch?: {
      search: (q: string, defaultOp?: BoolOp) => Doc[]
      ensure: (stop?: number) => Promise<void>
      ensureTiers: (tiers?: number[]) => Promise<void>
      setTiers: (tiers: number[]) => Promise<void>
      getTiers: () => number[]
      mountTierSelector: (host: HTMLElement) => Promise<void>
      fieldsMatchQuery: typeof fieldsMatchQuery
      contentFor: (id: string) => string
    }
  }
}

window.__searchDepth = window.__mateSearch = {
  search,
  // Backward compatible: ensure(2) → tiers 0..2; ensure() → current selection.
  ensure: (stop?: number) =>
    ensureTiers(typeof stop === "number" ? defaultTiers(false).concat(stop >= 3 ? [3] : []).filter((id) => id <= stop) : undefined),
  ensureTiers: (tiers?: number[]) => ensureTiers(tiers),
  setTiers,
  getTiers: () => effectiveTiers(),
  mountTierSelector,
  fieldsMatchQuery,
  contentFor,
}

function init(): void {
  ensureUI()
  if (!document.querySelector(".sd-button")) ensureUI()
}

document.addEventListener("nav", init)
// Build the UI as soon as the script runs (not only on the first "nav"), so the masthead
// lens has something to open as early as possible.
if (document.body) init()
