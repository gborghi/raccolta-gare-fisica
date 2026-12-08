// Applies scripts/site-cleanup.json to content/ + staticgen/ (idempotent). Run by
// build-pages.sh BEFORE the Quartz build, so a regeneration from the vault (preprocess.mjs
// on the Mac) can never bring back what Giovanni decided not to publish:
//   - drop_prove: prova pages removed from the site (duplicates, test pages); their atoms
//     leave quesiti.json, quesiti_kw.json, atoms_fullindex.json and the concept lists cl/*.json
//   - drop_paths / drop_name_patterns / drop_dir_names: service files (temp PNG, raw txt, ...)
//   - rename_prove: broken slugs (mojibake "nãviel" -> "nivel"), hrefs rewritten everywhere
// Home numbers (quesiti / prove) are recomputed from the filtered data.
// The vault in Dropbox is never touched. Old URLs -> scripts/write-redirects.mjs.
import fs from "node:fs"
import path from "node:path"

const ROOT = process.env.RGF_BUILD || "."
const CONTENT = path.join(ROOT, "content")
const SG = path.join(ROOT, "staticgen")
const cfg = JSON.parse(fs.readFileSync(new URL("./site-cleanup.json", import.meta.url), "utf8"))
const nfc = (s) => s.normalize("NFC")
const drop = new Set(Object.keys(cfg.drop_prove || {}).map((s) => nfc("prove/" + s)))
const ren = Object.entries(cfg.rename_prove || {}).map(([a, b]) => [nfc(a), nfc(b)])
const namePats = (cfg.drop_name_patterns || []).map((p) => new RegExp(p, "i"))
const dirNames = new Set(cfg.drop_dir_names || [])
const stats = { files: 0, pages: 0, renamed: 0, atoms: 0, cl: 0 }

const rm = (p) => {
  if (fs.existsSync(p)) {
    const n = fs.statSync(p).isDirectory() ? countFiles(p) : 1
    fs.rmSync(p, { recursive: true, force: true })
    stats.files += n
  }
}
function countFiles(d) {
  let n = 0
  for (const e of fs.readdirSync(d, { withFileTypes: true }))
    n += e.isDirectory() ? countFiles(path.join(d, e.name)) : 1
  return n
}
// find a content file by NFC-normalized relative path (vault names may be NFD on macOS)
function findReal(dir, name) {
  if (!fs.existsSync(dir)) return null
  const want = nfc(name)
  for (const e of fs.readdirSync(dir)) if (nfc(e) === want) return path.join(dir, e)
  return null
}

// 1. service files and folders
for (const rel of cfg.drop_paths || []) {
  const parts = rel.split("/")
  const real = findReal(path.join(CONTENT, ...parts.slice(0, -1)), parts.at(-1))
  if (real) rm(real)
}
;(function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name)
    if (e.isDirectory()) {
      if (dirNames.has(e.name)) rm(p)
      else walk(p)
    } else if (namePats.some((re) => re.test(e.name))) rm(p)
  }
})(CONTENT)

// 2. dropped prova pages
for (const slug of drop) {
  const real = findReal(path.join(CONTENT, "prove"), slug.slice("prove/".length) + ".md")
  if (real) { fs.rmSync(real); stats.pages++ }
}

// 3. renamed slugs: content file names + every reference in content/ and staticgen/
for (const [a, b] of ren) {
  const real = findReal(path.join(CONTENT, "prove"), a + ".md")
  if (real) { fs.renameSync(real, path.join(CONTENT, "prove", b + ".md")); stats.renamed++ }
}
const rewrite = (s) => {
  let t = nfc(s)
  for (const [a, b] of ren) {
    t = t.split(`prove/${a}#`).join(`prove/${b}#`)
    t = t.split(`prove/${a}"`).join(`prove/${b}"`)
    t = t.split(`data-prova="${a}"`).join(`data-prova="${b}"`)
  }
  return t
}
function rewriteTree(d, exts) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name)
    if (e.isDirectory()) rewriteTree(p, exts)
    else if (exts.includes(path.extname(e.name))) {
      const s = fs.readFileSync(p, "utf8")
      if (!/[ãã]viel/.test(s)) continue
      const t = rewrite(s)
      if (t !== s) fs.writeFileSync(p, t)
    }
  }
}
rewriteTree(CONTENT, [".md"])
if (fs.existsSync(SG)) rewriteTree(SG, [".json"])

// 3b. alias stems (duplicate index note -> real container) and "_qNN" atom ids -> "qNN"
const alias = Object.entries(cfg.alias_prove || {}).map(([a, b]) => [nfc(a), nfc(b)])
const prefixFix = (cfg.atom_prefix_fix || []).map(nfc)
const fixRefs = (s) => {
  let t = s
  for (const [a, b] of alias) t = t.split(`prove/${a}#`).join(`prove/${b}#`)
  for (const st of prefixFix) t = t.split(`prove/${st}#_q`).join(`prove/${st}#q`)
  return t
}
function fixTree(d, exts) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name)
    if (e.isDirectory()) fixTree(p, exts)
    else if (exts.includes(path.extname(e.name))) {
      const s = fs.readFileSync(p, "utf8")
      if (![...alias.map(([a]) => a), ...prefixFix].some((k) => s.includes(k))) continue
      const t = fixRefs(s)
      if (t !== s) fs.writeFileSync(p, t)
    }
  }
}
if (alias.length || prefixFix.length) {
  fixTree(CONTENT, [".md"])
  if (fs.existsSync(SG)) fixTree(SG, [".json"])
  for (const st of prefixFix) {
    const real = findReal(path.join(CONTENT, "prove"), st + ".md")
    if (!real) continue
    const s = fs.readFileSync(real, "utf8")
    const t = s.replace(/(\b(?:id|data-atom)=")_q(\d)/g, "$1q$2").replace(/(href="#)_q(\d)/g, "$1q$2")
    if (t !== s) fs.writeFileSync(real, t)
  }
}

// 4. staticgen indices without the dropped prove
const stemOf = (h) => nfc(String(h).split("#")[0])
const gone = (h) => drop.has(stemOf(h))
const rw = (f, fn) => {
  const p = path.join(SG, f)
  if (!fs.existsSync(p)) return
  const s = fs.readFileSync(p, "utf8")
  const out = JSON.stringify(fn(JSON.parse(s)))
  if (out !== s) fs.writeFileSync(p, out)
}
let nQuesiti = null
rw("quesiti.json", (q) => {
  const k = q.filter((x) => !gone(x.href))
  stats.atoms += q.length - k.length
  nQuesiti = k.length
  return k
})
rw("quesiti_kw.json", (m) => Object.fromEntries(Object.entries(m).filter(([h]) => !gone(h))))
rw("atoms_fullindex.json", (m) => {
  if (m.atoms) m.atoms = Object.fromEntries(Object.entries(m.atoms).filter(([h]) => !gone(h)))
  for (const v of Object.values(m.atoms || {}))
    if (prefixFix.includes(nfc(String(v.slug || "").replace(/^prove\//, ""))) && /^_q/.test(v.frag || "")) v.frag = v.frag.slice(1)
  return m
})
const CL = path.join(SG, "cl")
if (fs.existsSync(CL))
  for (const f of fs.readdirSync(CL)) {
    if (!f.endsWith(".json")) continue
    rw(path.join("cl", f), (items) => {
      if (!Array.isArray(items)) return items
      const k = items.filter((x) => !gone(x.h ?? x.href ?? ""))
      stats.cl += items.length - k.length
      return k
    })
  }

// 5. home numbers from the data
const home = path.join(CONTENT, "index.md")
if (nQuesiti != null && fs.existsSync(home)) {
  const proveDir = path.join(CONTENT, "prove")
  const stems = new Set(JSON.parse(fs.readFileSync(path.join(SG, "quesiti.json"), "utf8")).map((x) => stemOf(x.href)))
  // prove atomizzate = container pages (atom-reader) still on the site
  let nProve = 0
  for (const f of fs.readdirSync(proveDir))
    if (f.endsWith(".md") && fs.readFileSync(path.join(proveDir, f), "utf8").includes('class="atom-reader"')) nProve++
  let s = fs.readFileSync(home, "utf8")
  const t = s
    .replace(/(<div class="home-stat-n">)\d+(<\/div><div class="home-stat-l">quesiti classificati)/, `$1${nQuesiti}$2`)
    .replace(/(<div class="home-stat-n">)\d+(<\/div><div class="home-stat-l">prove atomizzate)/, `$1${nProve}$2`)
    .replace(/Filtra i \d+ quesiti/g, `Filtra i ${nQuesiti} quesiti`)
    .replace(/Sfoglia le \d+ prove/g, `Sfoglia le ${nProve} prove`)
  if (t !== s) fs.writeFileSync(home, t)
  console.log(`[site-cleanup] home: ${nQuesiti} quesiti, ${nProve} prove (${stems.size} con quesiti in indice)`)
}
console.log(
  `[site-cleanup] tolti ${stats.files} file di servizio, ${stats.pages} pagine prova, ${stats.atoms} quesiti dagli indici, ` +
    `${stats.cl} voci dalle liste concetti; ${stats.renamed} slug corretti`,
)
