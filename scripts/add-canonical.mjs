// Post-build: every HTML page gets <link rel="canonical"> pointing to ONE host, so Google
// treats GitHub Pages, the Cloudflare mirror (byte-identical copy) and the Olifis/Olimat
// Pages mirrors as the same page instead of duplicates. Host chosen 8/12/2026: GitHub Pages
// (the reference build; Cloudflare mirrors it and the published links are the github.io ones).
//   CANONICAL_BASE=https://gborghi.github.io/<repo> node scripts/add-canonical.mjs [public]
// Pages that already declare a canonical (redirect stubs) are left alone. Idempotent.
import fs from "node:fs"
import path from "node:path"

const PUB = process.argv[2] || process.env.QUARTZ_OUT || "public"
const BASE = (process.env.CANONICAL_BASE || "").replace(/\/+$/, "")
if (!/^https:\/\//.test(BASE)) {
  console.error("add-canonical: CANONICAL_BASE mancante")
  process.exit(1)
}
let added = 0, kept = 0
function urlFor(rel) {
  let p = rel.split(path.sep).join("/")
  if (p === "index.html") p = ""
  else if (p.endsWith("/index.html")) p = p.slice(0, -"index.html".length)
  else p = p.replace(/\.html$/, "")
  return BASE + "/" + encodeURI(p.normalize("NFC")).replace(/#/g, "%23").replace(/\?/g, "%3F")
}
;(function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const f = path.join(d, e.name)
    if (e.isDirectory()) { walk(f); continue }
    if (!e.name.endsWith(".html") || e.name === "404.html") continue
    const s = fs.readFileSync(f, "utf8")
    if (/<link[^>]+rel=["']?canonical/i.test(s)) { kept++; continue }
    const tag = `<link rel="canonical" href="${urlFor(path.relative(PUB, f)).replace(/"/g, "%22")}">`
    const t = s.replace(/<head([^>]*)>/i, (m) => m + tag)
    if (t !== s) { fs.writeFileSync(f, t); added++ }
  }
})(PUB)
console.log(`[canonical] ${added} pagine con canonical -> ${BASE}/… (${kept} lo avevano già)`)
