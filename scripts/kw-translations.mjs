// Post-build (after the search master data/search-full-index.json exists): the per-quesito
// keyword list public/static/quesiti_kw.json (free text of /cerca and of the concept lists)
// only had words of the ORIGINAL language. Here each quesito also gets its most distinctive
// terms from the master, which is built on EVERY language block of the quesito (original +
// IT/EN translations): so «pendolo» or «circuito» also find a quesito written in English,
// and «pendulum» one written in Italian. Hidden answers are never in the master.
// Only terms not already present are added, at most KW_EXTRA (default 15) per quesito.
import fs from "node:fs"
import path from "node:path"

const PUB = process.env.QUARTZ_OUT || "public"
const KW = path.join(PUB, "static", "quesiti_kw.json")
const MASTER = path.join("data", "search-full-index.json")
const EXTRA = Number(process.env.KW_EXTRA || 15)
if (!fs.existsSync(KW) || !fs.existsSync(MASTER)) {
  console.log("[kw-translations] quesiti_kw.json o master assente: salto")
  process.exit(0)
}
const kw = JSON.parse(fs.readFileSync(KW, "utf8"))
const master = JSON.parse(fs.readFileSync(MASTER, "utf8"))
// master atom keys are "<folder>/<stem lowercased>#qNN"; kw keys keep the site's casing
const byLower = new Map()
for (const [k, d] of Object.entries(master)) if (k.includes("#")) byLower.set(k.normalize("NFC").toLowerCase(), d)
const before = Buffer.byteLength(JSON.stringify(kw))
let touched = 0, added = 0
for (const href of Object.keys(kw)) {
  const d = byLower.get(href.normalize("NFC").toLowerCase())
  if (!d || !Array.isArray(d.terms)) continue
  const have = new Set(String(kw[href] || "").toLowerCase().split(/\s+/))
  const extra = []
  for (const [t] of d.terms) {
    if (extra.length >= EXTRA) break
    const w = String(t).toLowerCase()
    if (w.length < 3 || /^\d+$/.test(w) || have.has(w)) continue
    have.add(w)
    extra.push(w)
  }
  if (extra.length) {
    kw[href] = (kw[href] ? kw[href] + " " : "") + extra.join(" ")
    touched++
    added += extra.length
  }
}
const out = JSON.stringify(kw)
fs.writeFileSync(KW, out)
console.log(
  `[kw-translations] ${touched} quesiti, +${added} parole (anche dalle traduzioni); ` +
    `quesiti_kw.json ${(before / 1e6).toFixed(2)} -> ${(Buffer.byteLength(out) / 1e6).toFixed(2)} MB`,
)
