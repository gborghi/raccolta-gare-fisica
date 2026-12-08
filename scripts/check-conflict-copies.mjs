// Gate: the published site must never contain Dropbox conflict copies
// ("… (desktop-xyz's conflicted copy 2026-11-27)", "… (copia in conflitto di …)").
// Scans file NAMES and the TEXT of html/json/xml/md/txt files under the given dir
// (default public/). Exits 1 with a clear message if it finds any.
//   node scripts/check-conflict-copies.mjs [dir]           -> fail on any hit
//   CONFLICT_GATE=warn node scripts/check-conflict-copies.mjs [dir]  -> only warn
// Case that created it: raccolta-gare-mate 59ca6b4 (7/12/2026) published 97 duplicates.
import fs from "node:fs"
import path from "node:path"

const ROOT = process.argv[2] || "public"
const RE = /conflicted copy|copia in conflitto/i
const TEXT = new Set([".html", ".json", ".xml", ".md", ".txt", ".js"])
const names = []
const texts = new Map() // file -> sample
const COPY_RE = /[^\s"'<>#()]*\s*\([^()"<>]*?(?:conflicted copy|copia in conflitto)[^()"<>]*\)/gi
const copies = new Set() // distinct "file :: copy" pairs
function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    if (e.name === ".git" || e.name === "node_modules") continue
    const p = path.join(d, e.name)
    if (RE.test(e.name)) names.push(path.relative(ROOT, p))
    if (e.isDirectory()) walk(p)
    else if (TEXT.has(path.extname(e.name).toLowerCase())) {
      const s = fs.readFileSync(p, "utf8")
      const m = RE.exec(s)
      if (m) {
        const i = Math.max(0, m.index - 60)
        texts.set(path.relative(ROOT, p), s.slice(i, m.index + 40).replace(/\s+/g, " "))
        const rel = path.relative(ROOT, p).replace(/\.(html|md)$/, "")
        for (const c of s.match(COPY_RE) || []) copies.add(`${rel} :: ${c.trim()}`)
      }
    }
  }
}
if (!fs.existsSync(ROOT)) {
  console.error(`check-conflict-copies: ${ROOT} non esiste`)
  process.exit(1)
}
walk(ROOT)
const n = Math.max(names.length + copies.size, names.length + texts.size)
if (!n) {
  console.log(`check-conflict-copies: nessuna copia in conflitto di Dropbox in ${ROOT}/`)
  process.exit(0)
}
const warn = process.env.CONFLICT_GATE === "warn"
const lines = [
  `Trovate ${n} copie in conflitto di Dropbox nell'output del sito (${ROOT}/): ` +
    `${names.length} nomi di file, ${texts.size} file che le citano nel testo` +
    (copies.size ? ` (${copies.size} quesiti/ancore distinti).` : "."),
  ...names.slice(0, 30).map((f) => `  file: ${f}`),
  ...[...texts].slice(0, 30).map(([f, s]) => `  testo: ${f}: …${s}…`),
  "Togli le copie «conflicted copy» dal vault (o lascia che le scarti preprocess.mjs) e rigenera content/.",
]
if (warn) {
  console.log(`::warning::${lines[0]}`)
  console.log(lines.join("\n"))
  process.exit(0)
}
console.error(`::error::${lines[0]}`)
console.error(lines.join("\n"))
process.exit(1)
