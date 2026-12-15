// Preprocess the physics "Knowledge Graph" Obsidian vault into Quartz content.
// - copies notes (.md) into ./content (frontmatter re-emitted cleanly)
// - copies non-md assets (figure PNGs in _attachments/) so embeds resolve
// - strips links to local PDFs (competition PDFs are not published)
// - emits ./quartz/static/quesiti.json (the 'tipo: quesito' subset) for /cerca
import { promises as fs } from "node:fs"
import { readdirSync, readFileSync, existsSync } from "node:fs"
import { nfc, nfcIndex } from "./scripts/vault-paths.mjs"
import { lookupStem as lookupStemRaw } from "./scripts/concept-lookup.mjs"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { execFile } from "node:child_process"
import matter from "gray-matter"
import { stripLocalPdfLinks } from "./scripts/pdf-links.mjs"
import { fixOptionBold, fixBoldSpacing, fixInlineTag } from "./scripts/bold-labels.mjs"
import { addSibling, mergeSiblings, newSiblingStats } from "./scripts/siblings.mjs"
import { nationInfo } from "./scripts/nation.mjs"
import { fixCompTitle, fixCompCode, splitSourceName, headLabel, fillYear, deriveYear, sourceLabel, addLabel, insertLabel, solLabel, solFolderHead, alignCompWord } from "./scripts/comp-label.mjs"

const NUL = String.fromCharCode(0)

// Lenient flat-frontmatter parser (some values carry stray quotes/NUL/apostrophes
// that break strict YAML). Re-emitted as clean YAML by matter.stringify on write.
function parseFrontmatter(raw) {
  raw = raw.split(NUL).join("")
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/)
  if (!m) return { data: {}, content: raw }
  const data = {}
  const lines = m[1].split(/\r?\n/)
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]
    const kv = line.match(/^(\w[\w.-]*):\s?(.*)$/)
    if (!kv) continue
    const key = kv[1]
    let v = kv[2].trim()
    if (v === "") {
      // possible YAML block list: subsequent "  - item" lines
      const items = []
      let j = i + 1
      while (j < lines.length && /^\s*-\s+/.test(lines[j])) {
        items.push(lines[j].replace(/^\s*-\s+/, "").trim().replace(/^["']|["']$/g, ""))
        j++
      }
      if (items.length) { data[key] = items; i = j - 1; continue }
      data[key] = ""
    } else if (v.startsWith("[") && v.endsWith("]")) {
      data[key] = v.slice(1, -1).split(",").map((x) => x.trim().replace(/^["']|["']$/g, "")).filter(Boolean)
    } else {
      if ((v.startsWith('"') && v.endsWith('"') && v.length > 1) ||
          (v.startsWith("'") && v.endsWith("'") && v.length > 1)) v = v.slice(1, -1)
      data[key] = v
    }
  }
  return { data, content: m[2] }
}

const VAULT =
  process.env.PREPROCESS_VAULT ||
  path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "raccolte gare di Fisica", "Knowledge Graph")
const ROOT = path.dirname(fileURLToPath(import.meta.url))
// Build artifacts live INSIDE the site repo (in Dropbox, sibling of the vault —
// mirrors OlimpiadiMatematica/garaMate-pages). content/, staticgen/ and public/
// are heavy + 100%-regenerable, so they're marked Dropbox-ignored (NTFS ADS
// `com.dropbox.ignored`) to stop Dropbox syncing/locking 20k+ files each build.
const BUILD = process.env.RGF_BUILD || ROOT
const CONTENT = path.join(BUILD, "content")
// Generated static JSON (per-concept lists, quesiti index, keyword index) ALSO live
// outside Dropbox: preprocess rm+recreates `cl/` each run and Dropbox locks it
// (EBUSY rmdir). The deploy copies STATIC_GEN/* into public/static AFTER quartz build
// (these JSONs are fetched client-side at runtime, not needed during the build).
const STATIC_GEN = path.join(BUILD, "staticgen")
const STATIC_JSON = path.join(STATIC_GEN, "quesiti.json")
const CL_DIR = path.join(STATIC_GEN, "cl")   // per-concept paginated-list JSON
const KW_JSON = path.join(STATIC_GEN, "quesiti_kw.json") // hidden full-text keyword index (href -> keywords)
const TAGMAP_JSON = path.join(STATIC_GEN, "tagmap.json") // SPA (Task 6.4): vault tag slug -> cerca facet token

// --- Hidden full-text keyword index --------------------------------------------
// For each atom we extract the meaningful words of its statement so the concept-
// table search can offer a "search full content" mode without shipping whole
// notes. Stopwords (it/en/pt/fr) + domain boilerplate removed; deduped, space-
// joined keyword string per atom href. Lazy-loaded client-side, never shown.
const STOPWORDS = new Set((
  "ad ai al alla alle allo agli anche ancora avere aveva avevano che chi ci coi col come con cosa cui da dai dal dalla dalle dallo degli dei del della delle dello di dove due ecco ed era erano essere fa fare fino fra gli ha hai hanno ho il in io la le lei li lo loro ma me mentre mi mia mie miei mio ne negli nei nel nella nelle nello no noi non nostra nostre nostri nostro o od ogni ognuno oppure per perche perché piu più po poi puo può qual quale quali quando quanta quante quanti quanto quasi quel quella quelle quelli quello questa queste questi questo qui se sei senza si sia siamo siete solo sono sopra sotto sta stata state stati stato su sua sue sui sul sulla sulle sullo suo suoi tra tre tu tua tue tuo tuoi tutta tutte tutti tutto un una uno vi voi " +
  "a об an and are as at be been but by can did do does each for from had has have he her here him his how i if in into is it its no not of on one or our so that the their them then there these they this to too two up was we were what when where which who will with you your " +
  "as os um uma para com que dos das nao não por mais como ou se da de do em no na os un une le la les des du dans et est il elle pour qui que pas sur au aux ce " +
  "apri pdf fonte sorgente risposta topic argomento area abilita abilità metodo metodi skill competenze quesito problema gara testo soluzione soluzioni objects pag pagina prove prova figura figure"
).split(/\s+/).filter(Boolean))

function keywords(content) {
  // keep only the statement: drop the metadata footer (Topic/Metodi/Competenze/Objects/Fonte/Risposta/Soluzione…)
  const body = content.split(/\n\*\*(?:Topic|Metodi|Competenze|Objects|Fonte|Risposta|Soluzione)/)[0]
  const cleaned = body
    .replace(/<!--fig:start-->[\s\S]*?<!--fig:end-->/g, " ")
    .replace(/\[\[[^\]]*\]\]/g, " ")           // wikilinks
    .replace(/\[[^\]]*\]\([^)]*\)/g, " ")       // md links
    .replace(/[`*_>#|]/g, " ")                  // md syntax
    .toLowerCase()
    .replace(/[^a-zà-ÿ\s]/g, " ")               // letters only (drop digits/punct/symbols)
  const seen = new Set()
  for (const w of cleaned.split(/\s+/)) {
    if (w.length < 3 || STOPWORDS.has(w)) continue
    seen.add(w)
  }
  return [...seen].join(" ")
}

// Sibling of keywords() for the SPA full tf-idf index (Task 4.1): same body-slice
// (drop the metadata footer), same cleaning, same STOPWORDS -- but returns a
// Map<term, count> instead of a deduped string, since tf-idf needs term frequency.
function keywordCounts(content) {
  const body = content.split(/\n\*\*(?:Topic|Metodi|Competenze|Objects|Fonte|Risposta|Soluzione)/)[0]
  const cleaned = body
    .replace(/<!--fig:start-->[\s\S]*?<!--fig:end-->/g, " ")
    .replace(/\[\[[^\]]*\]\]/g, " ")           // wikilinks
    .replace(/\[[^\]]*\]\([^)]*\)/g, " ")       // md links
    .replace(/[`*_>#|]/g, " ")                  // md syntax
    .toLowerCase()
    .replace(/[^a-zà-ÿ\s]/g, " ")               // letters only (drop digits/punct/symbols)
  const counts = new Map()
  for (const w of cleaned.split(/\s+/)) {
    if (w.length < 3 || STOPWORDS.has(w)) continue
    counts.set(w, (counts.get(w) || 0) + 1)
  }
  return counts
}
const SKIP_DIRS = new Set(["tmp_imgs"])
// stray root notes that pollute the Explorer sidebar with broken/empty entries
// (the faceted /cerca search covers navigation). Skipped at publish time.
const IGNORE_NOTES = new Set(["T3-Answersheet-it (4 files merged)", "_Home"])
const CONCEPT_DIRS = ["Topics", "Methods", "Skills", "Clusters", "Objects"]

// country -> flag emoji; IPhO/EuPhO/International -> globe
const FLAGS = {
  Italia: "🇮🇹", India: "🇮🇳", Brasile: "🇧🇷", Brasil: "🇧🇷", Spagna: "🇪🇸", Spain: "🇪🇸",
  Russia: "🇷🇺", Argentina: "🇦🇷", UK: "🇬🇧", Germania: "🇩🇪", Germany: "🇩🇪", Deutschland: "🇩🇪",
  USA: "🇺🇸", Canada: "🇨🇦", Svizzera: "🇨🇭", Australia: "🇦🇺", Kazakhstan: "🇰🇿", Colombia: "🇨🇴",
  Indonesia: "🇮🇩", Portogallo: "🇵🇹", Giappone: "🇯🇵",
}
function flagFor(country, comp, pdf) {
  const p = (pdf || "").toLowerCase()
  if (/\/ipho\/|\/eupho\//.test(p) || comp === "IPhO" || comp === "EuPhO" || /^intern/i.test(country || ""))
    return "🌍"
  return FLAGS[country] || "🌍"
}

// country -> { iso, name } for the flag column: see scripts/nation.mjs (nationInfo).

// Wikilinks are rewritten to prove/<stem> before the list is extracted, but the
// flag maps are keyed by the file basename. Look up both, or every row is a globe.
// lookupStem/slugIndex: scripts/concept-lookup.mjs (also resolves post-transform prove/<slug>#<atom> targets)

function sluggify(s) {
  // v5: OFM resolves wikilinks to LOWERCASE hrefs while pages emit at their file
  // path — lowercase here so emitted filenames + every computed href agree (the
  // site's `__QNN` uppercase atoms would otherwise 404 all internal links/graph).
  return nfc(s).split("/").map((seg) =>
    seg.replace(/\s/g, "-").replace(/&/g, "-and-").replace(/%/g, "-percent").replace(/\?/g, "").replace(/#/g, "").toLowerCase()
  ).join("/").replace(/\/$/, "")
}
const lookupStem = (map, target, h) => lookupStemRaw(map, target, h, sluggify)
const topDirOf = (rel) => rel.split(path.sep)[0].toLowerCase()
const knownCodes = new Set()   // every comp_code in the vault (alignCompWord)
function slugFromRel(rel) {
  return sluggify(rel.replace(/\.md$/, "").split(path.sep).join("/"))
}

// HTML-attribute escape (SPA: atom-split marker attrs -- title/tags come from
// vault frontmatter, which is ASCII-only per project convention, but escape
// defensively so a stray & " < > never breaks the marker's HTML).
function esc(s) {
  return String(s ?? "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
}

// Pull wikilink targets from a "**Label:** [[A]], [[B (metodo)|alias]]" meta line.
function metaLinks(content, label) {
  const re = new RegExp("^\\*\\*" + label + ":\\*\\*(.*)$", "m")
  const m = content.match(re)
  if (!m) return []
  return [...m[1].matchAll(/\[\[([^\]|#]+?)(?:#[^\]|]*)?(?:\|[^\]]*)?\]\]/g)].map((x) => x[1].trim())
}

// SPA (Task 5.1): per-atom outbound graph links, so the collapsed atom (a
// fragment section, not its own page) still contributes edges to the knowledge
// graph like it did as a standalone page. Scans an atom's POST-transform() body
// (so atom-target wikilinks are already rewritten to "prove/<stem>#<atomid>"
// fragment form -- see transform() above) for every remaining [[wikilink]]:
// concept/topic/method/skill/objects meta-line targets AND any sibling-atom
// fragment links, resolving concept targets through the same noteFolder lookup
// extractConceptList() uses. PDF/figure embeds are skipped (not graph nodes).
// Deduped, capped at MAX_ATOM_LINKS -- this is graph topology ONLY, never fed
// into keywordCounts()/tf-idf terms (which run on a separately-cleaned body that
// already strips all [[...]] wikilinks wholesale).
const MAX_ATOM_LINKS = 20
const LINK_WIKILINK_RE = /\[\[([^\]|#]+)(#[^\]|]*)?(?:\|[^\]]*)?\]\]/g
function atomLinks(body, noteFolder) {
  const out = []
  const seen = new Set()
  for (const m of body.matchAll(LINK_WIKILINK_RE)) {
    const target = m[1].trim()
    if (!target) continue
    let id
    if (target.startsWith("prove/") && m[2]) {
      // already-rewritten sibling-atom link: "prove/<stem>" + "#<atomid>"
      id = target + m[2]
    } else {
      if (/\.(pdf|png|jpe?g|gif|svg|webp)$/i.test(target)) continue  // asset embed, not a graph node
      const tslug = sluggify(target)
      const dir = noteFolder.get(tslug)
      if (dir == null) continue   // unresolved target -- skip (no dangling graph nodes)
      id = dir ? dir + "/" + tslug : tslug
    }
    if (seen.has(id)) continue
    seen.add(id)
    out.push(id)
    if (out.length >= MAX_ATOM_LINKS) break
  }
  return out
}

function summarize(content) {
  let body = content
    .replace(/^#\s+.*$/m, "")                          // drop first H1
    .replace(/<!--fig:start-->[\s\S]*?<!--fig:end-->/g, "")
  for (let line of body.split(/\r?\n/)) {
    line = line.trim()
    if (!line) continue
    if (/^(#{1,6}\s|>\s|!\[\[|\*\*(Topic|Metodi|Competenze|Fonte|Risposta|Soluzione):|<!--|\||---)/.test(line)) continue
    if (/^!\[\[/.test(line)) continue
    // strip a leading "1." / "Q1" / "(a)" enumerator and bold markers
    line = line.replace(/^\s*(?:Q?\d+[.)]|\([a-z]\))\s*/i, "").replace(/\*\*/g, "")
    line = line.replace(/\s+/g, " ").trim()
    if (line.length >= 8) return line.slice(0, 160).trim()
  }
  return ""
}

// GitHub-slugger-ish heading anchor (matches Quartz's heading ids closely enough):
// lowercase, drop punctuation except spaces/hyphens, spaces -> '-' (no collapsing).
function anchorSlug(s) {
  return s.toLowerCase().replace(/[^\w\s-]/g, "").replace(/\s/g, "-")
}

// Extract the bullet-list of a concept note into structured items and replace it
// with a lightweight placeholder div. Returns { newContent, items } or null.
// Concept lists are big (a Skill can have 6000+) — moving them to JSON + client
// pagination keeps the page HTML tiny and fast to load.
function extractConceptList(content, stemFlag, noteFolder, stemCountry, stemLevel, stemYear, stemComp, outOfCorpus, provaLabelOf) {
  const lines = content.split(/\r?\n/)
  const firstBullet = lines.findIndex((l) => /^- \[\[/.test(l))
  if (firstBullet < 0) return null
  // keep through the nearest preceding "## " heading (the section title)
  let head = firstBullet
  for (let k = firstBullet - 1; k >= 0; k--) {
    if (lines[k].startsWith("## ")) { head = k; break }
    if (lines[k].startsWith("# ")) { head = k + 1; break }
  }
  const items = []
  let dropped = 0   // fuori_corpus rows left out (the note's own "**N** problemi" counts them)
  // alias may itself contain a single "]" ("[CAP-HS 2017 National Prize Exam] · Problema
  // 15"): with a plain [^\]]* those rows were dropped, so the table had fewer rows than
  // the note's own count (Hydrostatic Equilibrium: 1130 in the note, 1121 in the table)
  const RE = /^- \[\[([^\]|#]+)(#[^\]|]*)?(?:\|((?:[^\]]|\](?!\]))*))?\]\]\s*(?:[—-]\s*(.*))?$/
  for (let k = head; k < lines.length; k++) {
    const m = lines[k].match(RE)
    if (!m) continue
    const target = m[1].trim()
    const anchor = m[2] ? "#" + anchorSlug(m[2].slice(1)) : ""
    // Resolve the link target to its real folder (Prove atoms, but also Topics/
    // Methods/Skills/Clusters notes listed at the top of cluster pages). Falling
    // back to Prove/ keeps old behavior if a target isn't in the note index.
    const tslug = sluggify(target)
    const dir = (noteFolder && noteFolder.get(tslug))
    // extractConceptList runs on POST-transform() content, so atom wikilinks are
    // already rewritten to `[[prove/<stem>#<atomId>]]` -- target=`prove/<stem>`,
    // tslug already carries the "prove/" segment. Prepending "prove/" again (the
    // dir==null branch) doubles it to "prove/prove/<stem>#..." and 404s. If tslug
    // already starts with "prove/", it IS the container path -- use as-is.
    const hbase = tslug.startsWith("prove/")
      ? tslug
      : dir != null ? (dir ? dir + "/" + tslug : tslug) : "prove/" + tslug
    // SPA: atom targets (<stem>__<atomId>) no longer have their own page -- rewrite
    // to the fragment section prove/<stem>#<atomId> on the container reader page.
    // Computed locally (not from atomFrag) because extractConceptList runs during
    // the main file loop, before the container pass builds proveAtoms' fragments.
    let h = hbase + anchor
    const am = tslug.match(/^(.*)__([a-z0-9]+)$/i)
    // Any pre-existing "anchor" (#subheading) on an atom-target link is intentionally
    // dropped here: the fragment is repurposed to select the atom itself, so a second
    // "#" is impossible. The atomRouter renders the whole atom (subheading content
    // included), so landing on prove/<stem>#<atomId> still surfaces the target text.
    // am[1] is sluggify(target) minus the __atomId; the target often already
    // carries a "prove/" path segment (e.g. "prove/injso2017-question__q05"),
    // so take only its LAST segment as the container stem -- else the href
    // doubles to "prove/prove/<stem>#..." and 404s. Container pages emit at
    // prove/<stem-basename>, matching atomFrag's `prove/${stem}#${atomId}`.
    if (am && (dir === "prove" || dir == null)) h = `prove/${am[1].split("/").pop()}#${am[2]}`
    // prova rows: same title rule as the prova pages (full competition name, missing
    // year/level omitted: "Russia na · Problema 1" -> "Russia · Problema 1")
    // notes marked `fuori_corpus: true` (chemistry/biology/informatics papers, the
    // Hindi duplicate of INAO2024) keep their own page but not their cluster/topic
    // assignments: no row in any concept list (whole prova, or that single atom)
    if (outOfCorpus && (outOfCorpus.set.has(h.split("#")[0]) || outOfCorpus.set.has(h))) { outOfCorpus.rows++; dropped++; continue }
    let label = (m[3] || target).trim()
    if (h.startsWith("prove/")) {
      const comp = lookupStem(stemComp, target, h) || {}
      label = fixCompTitle(alignCompWord(fillYear(label, comp.fy), comp.code, comp.country, comp.h1w, knownCodes), comp.code, comp.country, comp.fy)
      // the prova's label (etichetta, or the clean source label) right after the head:
      // "OII 2014 Nazionale Teorica · Foglio risposte · Problema 1"
      if (provaLabelOf) label = provaLabelOf(h, label)
    }
    items.push({
      h,
      l: label,
      s: (m[4] || "").trim(),
      f: lookupStem(stemFlag, target, h),   // ISO-2 for flagcdn; "" -> globe
      c: lookupStem(stemCountry, target, h),
      lv: lookupStem(stemLevel, target, h),
      y: lookupStem(stemYear, target, h),
    })
  }
  if (!items.length) return null
  let kept = lines.slice(0, head + 1).join("\n").replace(/\n+$/, "")
  if (dropped) kept = kept.replace(/\*\*(\d+)\*\*(\s*(?:problemi|quesiti)\b)/, (all, n, rest) => `**${Math.max(0, Number(n) - dropped)}**${rest}`)
  const newContent = kept + "\n\n<div class=\"paged-list\" data-src=\"__SRC__\" data-count=\"" + items.length + "\"></div>\n"
  return { newContent, items }
}

// SPA (Spec 2 -- TikZ pilot): build-time TikZ reproductions. scripts/render-tikz.mjs
// renders tikz/<basename>.tex -> tikz-svg/<basename>.svg BEFORE this runs. Keyed by
// the LOWERCASED figure basename (vault uses mixed case like 1liv23T_p5_f8; the site
// path is lowercased). When an atom body embeds a figure that has a sidecar SVG, the
// embed is replaced by the inline SVG (crisp/scalable, no PNG request); the original
// PNG is untouched (still in the vault + olifis-assets, shown for every non-sidecar figure).
const SVG_FIGS = new Map()
try {
  const svgDir = path.join(process.env.RGF_BUILD || ROOT, "tikz-svg")
  if (existsSync(svgDir)) {
    for (const f of readdirSync(svgDir).filter((x) => x.endsWith(".svg"))) {
      // strip the XML prolog / DOCTYPE so the SVG inlines cleanly into markdown-passed HTML
      const svg = readFileSync(path.join(svgDir, f), "utf8").replace(/<\?xml[^>]*\?>\s*/i, "").replace(/<!DOCTYPE[^>]*>\s*/i, "").trim()
      SVG_FIGS.set(f.replace(/\.svg$/, "").toLowerCase(), svg)
    }
  }
} catch { /* no tikz-svg -- all figures stay PNG */ }

// Replace `![[_attachments/<dir>/<name>.png]]` embeds with the inline TikZ SVG when a
// sidecar reproduction exists for <name> (lowercased). No-op when SVG_FIGS is empty.
function injectFigSvg(content) {
  if (!SVG_FIGS.size) return content
  // Match both `![[_attachments/<dir>/<name>.png]]` and the bare `![[<name>.png]]`
  // Obsidian embed form (some atoms use one, some the other; case varies e.g.
  // SJPO_2010_...). Capture the basename, lowercase it for the sidecar lookup.
  return content.replace(/!\[\[(?:[^\]]*\/)?([^\]/]+?)\.png\]\]/gi, (full, name) => {
    const svg = SVG_FIGS.get(name.toLowerCase())
    return svg ? `\n\n<figure class="tikz-fig">\n${svg}\n</figure>\n\n` : full
  })
}

const BOLD_STATS = { fixed: 0 }
function transform(content) {
  // `**A ** text` (space before the closing **) renders as raw asterisks: close the
  // bold on short option labels A–E only (scripts/bold-labels.mjs).
  content = fixOptionBold(content, BOLD_STATS)
  // any other bold with inner edge spaces / stray markers (scripts/bold-labels.mjs)
  content = fixBoldSpacing(content, BOLD_STATS)
  // one-line $$ … \tag{n} $$ is inline math for remark-math -> make it a display block
  content = fixInlineTag(content, BOLD_STATS)
  // strip local-vault PDF links (kept as plain text label); external http(s) PDF links
  // survive -- see scripts/pdf-links.mjs (negative lookahead (?!<?https?:) in both regexes)
  content = stripLocalPdfLinks(content)
  // turn **Fonte/Risposta/Soluzione** PDF wikilinks into plain text (no public PDFs)
  content = content.replace(/\[\[[^\]]*\.pdf(?:#[^\]|]*)?(?:\|([^\]]*))?\]\]/gi, (full, alias) => alias || "")
  content = content.replace(/ ·\s*$/gm, "")
  // SPA: atom-target wikilinks ([[<stem>__<atomId>...]]) no longer resolve to
  // their own page -- repoint to the fragment section prove/<stem>#<atomId> on
  // the container reader page. Applied globally here (transform() runs for every
  // page's body) so cross-references from soluzioni pages and concept-page prose
  // are covered too, not just links inside prove atom bodies. "__" in a wikilink
  // basename is reserved for the frozen atom-naming convention, so this never
  // matches concept/topic/method/skill wikilinks (which don't contain "__").
  // _h below (any pre-existing "#subheading" on the atom-target link) is captured
  // but intentionally dropped: the fragment now selects the atom itself, so a
  // second "#" is impossible. The atomRouter renders the whole atom (subheading
  // content included), so landing on the atom section still surfaces that text.
  content = content.replace(
    /\[\[([^\]|#]+?)__([a-z0-9]+)((?:#[^\]|]*)?)(\|[^\]]*)?\]\]/gi,
    (full, st, aid, _h, alias) => `[[prove/${sluggify(st)}#${aid.toLowerCase()}${alias || ""}]]`
  )
  content = injectFigSvg(content)
  return content
}

// Bilingual: mergeSiblings() / addSibling() live in scripts/siblings.mjs (skip rules:
// no lang, duplicate lang -> newest mtime, lang === native lang; each with a WARN).

// Dropbox conflict copies ("… (desktop-xyz's conflicted copy 2026-11-27).md", in Italian
// "… (copia in conflitto di …).md") are never content: skip them everywhere, so a sync
// conflict in the vault can't publish duplicate quesiti (case: 7/12/2026, 97 duplicates).
const CONFLICT_RE = /conflicted copy|copia in conflitto/i
let conflictSkipped = 0

async function walk(dir, base = dir, out = []) {
  for (const ent of await fs.readdir(dir, { withFileTypes: true })) {
    if (CONFLICT_RE.test(ent.name)) { conflictSkipped++; continue }
    if (ent.isDirectory()) {
      if (SKIP_DIRS.has(ent.name)) continue
      await walk(path.join(dir, ent.name), base, out)
    } else {
      out.push(path.relative(base, path.join(dir, ent.name)))
    }
  }
  return out
}

function tagVal(tags, prefix) {
  const t = (tags || []).find((x) => typeof x === "string" && x.startsWith(prefix))
  return t ? t.slice(prefix.length) : ""
}

// SPA (Task 6.4, Part B): vault tag slug -> cerca facet token map.
// The frontmatter tag slug (what on-page tag chips render as tags/<slug>) is
// the vault's OWN slug and can NOT be re-derived by re-slugifying the facet's
// display value client-side (verified: topic/oscillations-e-waves vs display
// "Oscillations & Waves"; livello/1-livello vs value "1° Livello"). So the
// map is built here, by co-occurrence, once per atom, from data already
// computed for the quesiti.json push.
//
// Prefix -> facet mapping (verified corpus facts -- the vault's frontmatter
// tag prefixes are EXACTLY: kg, graph, object, topic, paese, nazione, comp,
// cluster, argomento, difficolta, tipo-gara, livello, anno, multidisciplina):
//   topic/, object/     MULTI   -- zip with topics/objects display array by index
//   paese/, nazione/    SCALAR  -- country
//   comp/               SCALAR  -- comp_code
//   cluster/, argomento/ SCALAR -- cluster
//   livello/            SCALAR  -- level
//   anno/               SCALAR  -- year
//   difficolta/         DIRECT  -- suffix IS the value
//   tipo-gara/          DIRECT  -- suffix IS the value
//   kg/, graph/, multidisciplina/, any other -- OMIT (no facet)
// methods/skills have NO frontmatter tag prefix in this vault (they live only
// in **Metodi:**/**Competenze:** lines), so they need no slug mapping.
const TAGMAP_MULTI = { "topic/": "topics", "object/": "objects" }
const TAGMAP_SCALAR = {
  "paese/": "country", "nazione/": "country", "comp/": "comp_code",
  "cluster/": "cluster", "argomento/": "cluster", "livello/": "level", "anno/": "year",
}
const TAGMAP_DIRECT = { "difficolta/": "difficolta", "tipo-gara/": "tipo_gara" }
const TAGMAP_KNOWN_PREFIXES = [
  ...Object.keys(TAGMAP_MULTI), ...Object.keys(TAGMAP_SCALAR), ...Object.keys(TAGMAP_DIRECT),
  "kg/", "graph/", "multidisciplina/",
]

// Accumulates per-slug candidate-token VOTES (slug -> Map<token,count>) for one
// atom's tags, using the same facet values just computed for the quesiti.json
// push. Voting (not last-write-wins) makes the map robust to the small fraction
// of atoms whose MULTI zip mispairs: the correct token, appearing in the
// majority of atoms carrying the slug, wins in finalizeTagMap().
// `facets` = { topics, objects, country, comp_code, cluster, level, year }
// (topics/objects are the metaLinks() display arrays; the rest are the
// scalar strings, already stringified/defaulted as pushed into quesiti).
// `counters` = { skippedMulti, collisions, unmapped } accumulated across atoms.
function buildTagMap(tagVotes, tags, facets, counters) {
  const set = (slugRaw, token) => {
    // Key by the LOWERCASED slug: Quartz renders tag hrefs lowercased (a
    // frontmatter tag `paese/Canada` links to `.../cerca#tag=paese%2Fcanada`),
    // so cerca.inline.ts looks up the lowercased slug. Keying the map on the raw
    // mixed-case frontmatter tag would miss on the ~84 mixed-case tags
    // (country/comp/cluster values like Canada, Meccanica) -> no pre-select.
    const slug = slugRaw.toLowerCase()
    let votes = tagVotes[slug]
    if (!votes) { votes = tagVotes[slug] = new Map() }
    else if (!votes.has(token)) counters.collisions++   // slug saw a 2nd distinct candidate
    votes.set(token, (votes.get(token) || 0) + 1)
  }

  for (const [prefix, facetKey] of Object.entries(TAGMAP_MULTI)) {
    const matchTags = tags.filter((t) => typeof t === "string" && t.startsWith(prefix))
    if (!matchTags.length) continue
    const display = facets[facetKey] || []
    if (matchTags.length !== display.length) { counters.skippedMulti++; continue }  // zip guard: never guess pairing
    for (let i = 0; i < matchTags.length; i++) set(matchTags[i], `${facetKey}::${display[i]}`)
  }

  for (const [prefix, facetKey] of Object.entries(TAGMAP_SCALAR)) {
    const t = tags.find((x) => typeof x === "string" && x.startsWith(prefix))
    if (!t) continue
    const val = facets[facetKey]
    if (val === undefined || val === null || val === "") continue  // scalar-empty guard
    set(t, `${facetKey}::${val}`)
  }

  for (const [prefix, facetKey] of Object.entries(TAGMAP_DIRECT)) {
    const t = tags.find((x) => typeof x === "string" && x.startsWith(prefix))
    if (!t) continue
    const suffix = t.slice(prefix.length)
    if (!suffix) continue
    set(t, `${facetKey}::${suffix}`)
  }

  for (const t of tags) {
    if (typeof t !== "string" || !t.includes("/")) continue
    if (!TAGMAP_KNOWN_PREFIXES.some((p) => t.startsWith(p))) counters.unmapped++
  }
}

// Mark a dir Dropbox-ignored via its NTFS alternate-data-stream (same as
// `Set-Content -Stream com.dropbox.ignored`). content/ + staticgen/ are rm+recreated
// each run, so the flag must be re-written in-code or Dropbox re-syncs 20k+ files.
async function dropboxIgnore(dir) {
  try { await fs.writeFile(dir + ":com.dropbox.ignored", "1") } catch { /* non-NTFS / no perms */ }
}

async function main() {
  await fs.rm(CONTENT, { recursive: true, force: true })
  await fs.mkdir(CONTENT, { recursive: true })
  await dropboxIgnore(CONTENT)
  await fs.rm(CL_DIR, { recursive: true, force: true })
  await fs.mkdir(CL_DIR, { recursive: true })
  await dropboxIgnore(STATIC_GEN)
  // concept decorative icons: { note basename -> svg filename } in quartz/static/concept-icons/
  let ICON_MANIFEST = {}
  try {
    ICON_MANIFEST = JSON.parse(await fs.readFile(path.join(ROOT, "quartz", "static", "concept-icons", "manifest.json"), "utf8"))
  } catch { /* no icons yet */ }
  // NFC everywhere (keys, stems, output names); VAULT_REAL maps back to the on-disk name.
  const { rels: files, real: VAULT_REAL } = nfcIndex(await walk(VAULT))
  if (conflictSkipped) console.warn(`WARN: skipped ${conflictSkipped} Dropbox conflicted copies in the vault`)
  const vaultPath = (rel) => path.join(VAULT, VAULT_REAL.get(rel) ?? rel)
  // pre-pass: stem (basename w/o .md) -> flag, so concept-list items (which link by
  // stem) can show the right flag without re-reading the target note.
  const stemFlag = {}      // stem -> ISO-2 code for flagcdn ("" = globe)
  const stemCountry = {}   // stem -> English country name (tooltip on the flag column)
  const stemLevel = {}     // stem -> competition level (from `livello/<x>` tag, fallback frontmatter level)
  const stemYear = {}      // stem -> competition year (frontmatter `year`)
  const stemComp = {}      // stem -> { code, country } (frontmatter comp_code/country) for cl labels
  const outOfCorpus = { set: new Set(), rows: 0 }
  // `etichetta:` (optional, vault 08/10 round 4): a clean human label for a prova that
  // the competition + year + level alone don't tell apart ("Foglio risposte", "Prova 1 ·
  // La goccia", "Griglia di valutazione"). Read from the parent prova note; its quesiti
  // inherit it unless they carry their own. Never a facet (not in level/filters).
  const provaEti = new Map()   // stem-slug -> etichetta of the parent prova note
  const atomEti = new Map()    // "prove/<stem-slug>#<atomid>" -> the atom's own etichetta   // prove/<slug>[#<atom>] of `fuori_corpus: true` notes
  const provaHead = new Map() // prova stem-slug -> { head, source, meta } (see retitle)
  const derivedYear = {}      // stem -> year derived from the source path when the vault says `year: na`
  // Bilingual: default-stem -> Map(lang -> {lang, body, mtime, rel}) hidden `secondary` translation siblings
  // (emitted by graphify-out/emit_siblings.py). Merged into their default quesito
  // page below; never emitted as their own page / indexed / graphed.
  const siblings = new Map()
  const sibStats = newSiblingStats()
  // Foreign provas often lack a livello tag AND an explicit `level`. Deduce the
  // competition level/round from the source pdf path + filename (folders encode
  // the round: UK/round1, Argentina/pruebas-nacionales, Russia/izho.kz, etc.) so
  // the Livello column is NEVER empty. Vocab stays in the existing set
  // (internazionale / nazionale / qualifica / locale / allenamento).
  const deriveLevel = (pdf, stem, cc) => {
    const p = ((pdf || "") + " " + (stem || "")).toLowerCase()
    cc = (cc || "").toLowerCase()
    if (/izho|zhautykov|ibero|nordic-baltic|nbpho/.test(p)) return "internazionale"
    const mg = p.match(/rund[e]?\s*([1-4])/)
    if (mg) return mg[1] === "1" || mg[1] === "2" ? "qualifica" : "nazionale"
    if (/germania\/ipho|\/ipho_/.test(p)) return "internazionale"
    if (/round1|\/r1[\/_]|_r1_|round_1/.test(p)) return "qualifica"
    if (/round2|\/r2[\/_]|_r2_|round_2/.test(p)) return "nazionale"
    if (/pruebas-nacional/.test(p)) return "nazionale"
    if (/pruebas-local/.test(p)) return "locale"
    if (/preparatori|actividades/.test(p)) return "allenamento"
    if (/\/rsf/.test(p)) return "nazionale"
    if (/locali|saragozza|samanca|cordoba|cantabria|jaen|leon|oaf|cuest|prueba|primera|segunda/.test(p)) return "locale"
    if (/f-?ma|fnet_ma|f=ma|webassign|exam1|quarter|qtr/.test(p)) return "qualifica"
    if (/semi|usapho|\bpoe\b|olympiad_\d{4}/.test(p)) return "nazionale"
    if (/fase\s*_?1|fase1|_n1/.test(p)) return "qualifica"
    if (/obf|brasil|fase/.test(p) || cc === "obf" || cc === "brasil") return "nazionale"
    if (/svizzera/.test(p)) return "nazionale"
    if (/canada/.test(p) || cc === "cap") return "nazionale"
    if (/nqe/.test(p)) return "qualifica"
    if (/asoe|australia/.test(p)) return "nazionale"
    if (/rupho|estonianproblems|russia/.test(p)) return "nazionale"
    if (/basic to advanced|libro|book|giappo/.test(p)) return "allenamento"
    if (/anacleto/.test(p)) return "nazionale"
    if (/colombia|india/.test(p)) return "nazionale"
    return "nazionale"
  }
  for (const rel of files) {
    if (!rel.endsWith(".md")) continue
    const raw = await fs.readFile(vaultPath(rel), "utf8")
    const fm = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/)
    if (!fm) continue
    const g = (k) => (fm[1].match(new RegExp("^" + k + ":\\s*(.+)$", "m")) || [, ""])[1].trim().replace(/^["']|["']$/g, "")
    const stem = path.basename(rel, ".md")
    // stash secondary translation siblings by their default's stem, then skip
    const tipoM = fm[1].match(/^tipo:\s*(.+)$/m)
    if (tipoM && tipoM[1].trim() === "quesito-translation") {
      const of = nfc((fm[1].match(/^translation_of:\s*(.+)$/m) || [, ""])[1].trim())
      const lang = (fm[1].match(/^lang:\s*(.+)$/m) || [, ""])[1].trim()
      if (of) {
        const body = raw.slice(fm[0].length).replace(/^\r?\n/, "")
        const { mtimeMs: mtime } = await fs.stat(vaultPath(rel))
        addSibling(siblings, of, { lang, body, mtime, rel }, sibStats)
      }
      continue
    }
    const n = nationInfo(g("country"), g("comp_code"), g("pdf"))
    stemFlag[stem] = n.iso
    stemCountry[stem] = n.name
    // Match only the `- livello/<x>` TAG line (anchored to list-item start), NOT
    // the `livello/` that occurs inside the pdf path `.../1livello/<year>/...`.
    const lvTag = (fm[1].match(/(?:^|\n)\s*-\s*livello\/([^\s'"]+)/) || [, ""])[1].replace(/-/g, " ").trim()
    let lv = lvTag || g("level")
    if (!lv || lv === "''" || lv.toLowerCase() === "na") lv = deriveLevel(g("pdf"), stem, g("comp_code"))
    stemLevel[stem] = lv
    const yr = g("year")
    // year missing (`na`): derived only from unambiguous source-path evidence (deriveYear)
    const dy = /^\d{4}$/.test(yr) ? "" : deriveYear(g("comp_code"), g("pdf"))
    if (dy) derivedYear[stem] = dy
    stemYear[stem] = /^\d{4}$/.test(yr) ? yr : dy
    if (/^true$/i.test(g("fuori_corpus")) && rel.split(path.sep)[0].toLowerCase() === "prove") {
      const am = stem.match(/^(.*)__([A-Za-z0-9]+)$/)
      outOfCorpus.set.add(am ? `prove/${sluggify(am[1])}#${am[2].toLowerCase()}` : `prove/${sluggify(stem)}`)
    }
    const eti = g("etichetta").replace(/^''$/, "").trim()
    if (eti && rel.split(path.sep)[0].toLowerCase() === "prove") {
      const am = stem.match(/^(.*)__([A-Za-z0-9]+)$/)
      if (am) atomEti.set(`prove/${sluggify(am[1])}#${am[2].toLowerCase()}`, eti)
      else provaEti.set(sluggify(stem), eti)
    }
    if (g("comp_code")) {
      const h1w = ((raw.slice(fm[0].length).match(/^#\s+(\S+)/m) || [])[1] || "")
      stemComp[stem] = { code: g("comp_code"), country: g("country"), year: dy, fy: dy || yr, h1w }
      knownCodes.add(g("comp_code"))
    }
    // prova parents: title head without the source-file segment, for retitle() below
    if (rel.split(path.sep)[0].toLowerCase() === "prove" && !stem.includes("__")) {
      const h1 = (raw.slice(fm[0].length).match(/^#\s+(.+?)\s*$/m) || [, ""])[1].trim()
      const { title, source } = splitSourceName(h1)
      provaHead.set(sluggify(stem), {
        head: fixCompTitle(fillYear(title, stemYear[stem]), g("comp_code"), g("country"), dy || yr), source, meta: { code: g("comp_code"), year: dy || g("year") },
      })
    }
  }
  // quesiti whose own note says `year: na` inherit their prova's year (frontmatter or
  // derived): the prova title and its quesito titles then name the same year
  for (const st of Object.keys(stemYear)) {
    const i = st.indexOf("__")
    if (i < 0 || stemYear[st]) continue
    const py = stemYear[st.slice(0, i)]
    if (py) { stemYear[st] = py; if (stemComp[st]) stemComp[st].fy = stemComp[st].fy && /^\d{4}$/.test(stemComp[st].fy) ? stemComp[st].fy : py }
  }
  // A title never shows the raw source file name ("OII 2015 2° Livello — 2liv15T Def.pdf",
  // "… — 1lv98 (2 files merged).pdf"): the segment is dropped, and only when the remaining
  // head is shared by another prova a clean label from the file name disambiguates
  // ("India 2012 — INBO" / "India 2012 — INChO"). Slugs and page paths are unchanged.
  const headCount = new Map()
  for (const v of provaHead.values()) headCount.set(v.head, (headCount.get(v.head) || 0) + 1)
  const provaLabel = new Map()   // stem-slug -> label ("" = none)
  for (const [k, v] of provaHead)
    if (v.source) provaLabel.set(k, headCount.get(v.head) > 1 ? headLabel(v.head, v.source, v.meta) : "")
  // One format for every disambiguating label (etichetta, or the clean label made from
  // the source name when two prove share a head): "<competition year level> · <label>",
  // then " — Quesito N" on quesito titles. Without a year it still reads naturally:
  // "Spagna · Prova 1 · Torre di perdigoni".
  const labelOf = (stemSlug, ownEti = "") => ownEti || provaEti.get(stemSlug) || provaLabel.get(stemSlug) || ""
  const retitle = (t, stemSlug, ownEti = "") => addLabel(splitSourceName(t).title, labelOf(stemSlug, ownEti))
  // concept-list label: insert the prova's label after the head (before " · Problema N")
  const clLabel = (h, label) => {
    const [base, frag] = h.replace(/^prove\//, "").split("#")
    return insertLabel(label, labelOf(base, frag ? atomEti.get(`prove/${base}#${frag}`) || "" : ""))
  }
  const provaTitleOut = new Map()   // stem-slug -> final prova page title (for soluzioni titles)

  // basename-slug -> folder-slug, so concept-list wikilinks resolve to the right
  // folder (Prove atoms vs Topics/Methods/Skills/Clusters notes). Mirrors Quartz's
  // "shortest" link resolution by last path segment.
  const noteFolder = new Map()
  for (const rel of files) {
    if (!rel.endsWith(".md")) continue
    const parts = rel.replace(/\.md$/, "").split(path.sep)
    const base = sluggify(parts[parts.length - 1])
    const dir = parts.slice(0, -1).map((p) => sluggify(p)).join("/")
    if (!noteFolder.has(base)) noteFolder.set(base, dir)
  }
  const quesiti = []
  const kwIndex = {}
  const tagmap = {}     // SPA (Task 6.4): final vault tag slug -> cerca facet token
  const tagVotes = {}   // slug -> Map<token,count>, reduced to tagmap by majority below
  const tagmapCounters = { skippedMulti: 0, collisions: 0, unmapped: 0 }
  let mdWritten = 0, assetsCopied = 0, clIdx = 0, pagedLists = 0
  const SIB_RE = /__(?:it|en|es|pt|de|fr)$/   // secondary translation sibling stems

  // --- SPA: group Prove atoms by stem so we emit ONE reader page per exam ---
  // Keyed by SLUG (not raw basename): vault stems are inconsistently cased
  // (e.g. "1LV06t", "1liv15T def") while atomIds carry their own uppercase
  // ("Q01"), so the classic-loop skip-guard below (`proveAtoms.has(sluggify(b))`)
  // and the container pass's parent lookup (`proveParents.get(stemSlug)`) only
  // agree if both maps are keyed by the same normalized slug.
  const proveAtoms = new Map()   // stem-slug -> [{ rel, base, atomId }]
  const usedProvaDesc = new Set()  // meta description delle prove (anche quelle senza quesiti atomizzati): niente doppioni
  const proveParents = new Map() // stem-slug -> rel of the <stem>.md parent (if any)
  // old atom slug (prove/<stem>__qnn) -> prove/<stem>#<atomId>. Populated HERE (in
  // the grouping pass) rather than in the container-emission pass below, because
  // the main file loop -- which needs it to rewrite quesiti/kw hrefs (Task 3.1) --
  // runs BEFORE the container pass. This loop already has stem/base/atomId per atom.
  const atomFrag = new Map()
  for (const rel of files) {
    if (!rel.endsWith(".md")) continue
    if (rel.split(path.sep)[0].toLowerCase() !== "prove") continue
    const base = path.basename(rel, ".md")
    if (SIB_RE.test(base)) continue   // translation sibling, not its own atom -- merged via mergeSiblings
    const usc = base.indexOf("__")
    if (usc < 0) { proveParents.set(sluggify(base), rel); continue }
    const stem = sluggify(base.slice(0, usc))
    const atomId = base.slice(usc + 2).toLowerCase()          // e.g. "q01"
    if (!proveAtoms.has(stem)) proveAtoms.set(stem, [])
    proveAtoms.get(stem).push({ rel, base, atomId })
    atomFrag.set(`prove/${sluggify(base)}`, `prove/${stem}#${atomId}`)
  }
  for (const list of proveAtoms.values())
    list.sort((a, b) => a.atomId.localeCompare(b.atomId, "en", { numeric: true }))

  for (const rel of files) {
    if (rel.endsWith(".md") && IGNORE_NOTES.has(path.basename(rel, ".md"))) continue
    if (rel.endsWith(".md") && SIB_RE.test(path.basename(rel, ".md"))) continue  // merged into its default below
    let skipProvePage = false
    if (rel.endsWith(".md") && rel.split(path.sep)[0].toLowerCase() === "prove") {
      const b = path.basename(rel, ".md")
      if (b.includes("__") || proveAtoms.has(sluggify(b))) {
        skipProvePage = true  // prove atom OR a parent stem that has atoms -> emitted by container pass
      }
    }
    const src = vaultPath(rel)
    // v5: emit at the lowercase slug path so pages match OFM's lowercase wikilink
    // hrefs (applies to both .md notes and _attachments assets).
    const dest = path.join(CONTENT, sluggify(rel.split(path.sep).join("/")))
    await fs.mkdir(path.dirname(dest), { recursive: true })
    if (!rel.endsWith(".md")) {
      await fs.copyFile(src, dest); assetsCopied++; continue
    }
    const raw = await fs.readFile(src, "utf8")
    let { data, content } = parseFrontmatter(raw)
    // Quesito/prova notes lack a `title`; Quartz would fall back to the raw slug
    // (e.g. "inpho2010-Q__Q03"). Derive a readable title from the first H1, AND strip
    // that H1 line from the body — Quartz's ArticleTitle already renders `title`, so a
    // leading body `# heading` would print the title a second time on every page.
    {
      const h1 = content.match(/^#\s+(.+?)\s*$/m)
      if (h1) {
        if (!data.title) data.title = h1[1].trim()
        content = content.replace(/^#\s+.+?[ \t]*(\r?\n|$)/m, "")
      }
    }
    // full competition name instead of a 6-char cut comp_code ("Svizze 2011"); a missing
    // year/level (`na`, `''`) is omitted ("Russia na" -> "Russia"), with or without comp_code
    if (data.title) data.title = fixCompTitle(fillYear(data.title, stemYear[path.basename(rel, ".md")]), data.comp_code, data.country, stemYear[path.basename(rel, ".md")] || data.year)
    if (data.title && topDirOf(rel) === "prove") {
      const b = path.basename(rel, ".md"), ps = sluggify(b.split("__")[0])
      data.title = retitle(data.title, ps, b.includes("__") ? atomEti.get(`prove/${ps}#${b.split("__")[1].toLowerCase()}`) : "")
      if (!b.includes("__")) provaTitleOut.set(ps, data.title)
    }
    let outContent = transform(content)
    // Big concept lists -> JSON + client pagination (tiny page HTML).
    const topDir = rel.split(path.sep)[0]
    if (CONCEPT_DIRS.includes(topDir)) {
      // decorative concept icon (sober vector) at the top of the page, if one exists
      const iconFile = ICON_MANIFEST[path.basename(rel, ".md")]
      if (iconFile) outContent = `<img class="concept-icon" src="../static/concept-icons/${iconFile}" alt="" loading="lazy">\n\n` + outContent
      const ex = extractConceptList(outContent, stemFlag, noteFolder, stemCountry, stemLevel, stemYear, stemComp, outOfCorpus, clLabel)
      if (ex) {
        const srcRel = "cl/" + clIdx + ".json"
        await fs.writeFile(path.join(CL_DIR, clIdx + ".json"), JSON.stringify(ex.items))
        outContent = ex.newContent.replace("__SRC__", srcRel)
        clIdx++; pagedLists++
      }
    }
    // meta description dal template sui metadati (mai testo scritto a mano) per le pagine
    // concetto: il fallback di Quartz era «Topic — 835 problemi/quesiti. Problemi e quesiti .»
    if (CONCEPT_DIRS.includes(topDir) && data.title && !data.description) {
      // senza riga «— **N** problemi» (aree/argomenti non di fisica: «quesiti collegati via backlink»)
      // il numero è quello delle righe elenco
      const nLinks = (content.match(/^- \[\[/gm) || []).length
      const mq = content.match(/^\*([A-Za-z]+)\*\s+—\s+quesiti collegati via backlink/m)
      if (mq && nLinks) {
        const kind = { Area: "Area tematica", Topic: "Argomento", Method: "Metodo", Skill: "Abilità", Object: "Oggetto" }[mq[1]] || mq[1]
        data.description = `${kind}: ${data.title}. ${nLinks.toLocaleString("it-IT")} ${nLinks === 1 ? "problema collegato" : "problemi collegati"} nella Raccolta Gare di Fisica.`
      }
    }
    if (CONCEPT_DIRS.includes(topDir) && data.title && !data.description) {
      const mm = content.match(/^\*([A-Za-z]+)\*\s+—\s+\*\*(\d[\d.]*)\*\*\s+(problemi\/quesiti|problemi)(?:\s+·\s+\*\*(\d+)\*\*\s+topic)?/m)
      if (mm) {
        const n = Number(String(mm[2]).replace(/\./g, "")).toLocaleString("it-IT")
        const kinds = {
          Area: ["Area tematica", "classificati in quest'area"],
          Topic: ["Argomento", "classificati sotto questo argomento"],
          Method: ["Metodo", "che usano questo metodo"],
          Skill: ["Abilità", "che richiedono questa abilità"],
          Object: ["Oggetto", "in cui compare questo oggetto"],
        }
        const [kind, tail] = kinds[mm[1]] || [mm[1], "classificati qui"]
        data.description = mm[4]
          ? `${kind}: ${data.title}. ${n} problemi e quesiti della Raccolta Gare di Fisica, in ${mm[4]} argomenti.`
          : `${kind}: ${data.title}. ${n} problemi e quesiti della Raccolta Gare di Fisica ${tail}.`
      }
    }
    // Bilingual: merge hidden translation siblings into this default quesito page
    // (see mergeSiblings() above -- shared with the SPA container-emission pass).
    if (data.tipo === "quesito") {
      outContent = mergeSiblings(path.basename(rel, ".md"), outContent, data.lang || "it", siblings, transform, sibStats)
    }
    // SPA: prove atoms + prove parents-with-atoms are emitted by the container
    // pass below (one reader page per stem) -- skip their classic per-file page.
    if (!skipProvePage && data.tipo === "prova" && data.title && !data.description) {
      // prova senza quesiti atomizzati: description dal template sui metadati del vault
      const np = Number(data.n_problemi)
      const t = String(data.title)
      const bits = [data.country, data.level]
        .map((x) => String(x ?? "").trim())
        .filter((x) => x && !["na", "''"].includes(x.toLowerCase()) && !t.toLowerCase().includes(x.toLowerCase()))
      let d = `${t}` + (np > 0 ? `: ${np} ${np === 1 ? "quesito" : "quesiti"}` : ": prova") + (bits.length ? ` (${bits.join(", ")})` : "") + ` della Raccolta Gare di Fisica.`
      if (usedProvaDesc.has(d)) d = d.replace(/\.$/, "") + ` — pagina ${path.basename(rel, ".md")}.`
      usedProvaDesc.add(d)
      data.description = d
    }
    // SPA: prove atoms + prove parents-with-atoms are emitted by the container
    // pass below (one reader page per stem) -- skip their classic per-file page.
    if (!skipProvePage) {
      await fs.writeFile(dest, matter.stringify(outContent, data))
      mdWritten++
    }
    // fuori_corpus atoms (exam rules, chemistry/biology papers, hindi duplicate) keep
    // their section on the prova page (URLs unchanged) but are not quesiti for /cerca.
    const hrefQ = atomFrag.get(slugFromRel(rel)) || slugFromRel(rel)
    // NOT_QUESITI: atoms the vault marks in prose as "not a problem" but not yet with
    // `fuori_corpus: true` (Kepler, 10 Oct: IZhO 2026 stopwatch instructions).
    const NOT_QUESITI = new Set(["Instruction_Stopwatch_eng__Q01"])
    const outQ = outOfCorpus.set.has(hrefQ) || outOfCorpus.set.has(String(hrefQ).split("#")[0]) || NOT_QUESITI.has(path.basename(rel, ".md"))
    if (data.tipo === "quesito" && outQ) outOfCorpus.quesiti = (outOfCorpus.quesiti || 0) + 1
    if (data.tipo === "quesito" && !outQ) {
      const tags = Array.isArray(data.tags) ? data.tags : []
      const cluster = data.cluster ? String(data.cluster) : ""
      // SPA: repoint atom pages (old prove/<stem>__qnn slug) to their fragment
      // section prove/<stem>#<atomId> -- the atom no longer has its own page.
      const oldSlug = slugFromRel(rel)
      const href = atomFrag.get(oldSlug) || oldSlug
      const kw = keywords(content)
      if (kw) kwIndex[href] = kw
      const nat = nationInfo(data.country, data.comp_code, data.pdf)
      // Captured once, reused for BOTH the quesiti.json push AND the tagmap
      // (Task 6.4, Part B) -- avoids re-running metaLinks()/tagVal() twice.
      const topicsV = metaLinks(content, "Topic")
      const objectsV = metaLinks(content, "Objects")
      // missing year/level: the vault writes `na` (year) or `''`; never shown as a value
      const noVal = (v) => ["", "na", "''"].includes(String(v ?? "").trim().toLowerCase())
      const levelV = noVal(data.level) ? "" : String(data.level)
      const difficoltaV = tagVal(tags, "difficolta/")
      const tipoGaraV = tagVal(tags, "tipo-gara/")
      const yearV = noVal(data.year) ? (stemYear[path.basename(rel, ".md")] || "") : data.year
      const hrefStem = String(href).replace(/^prove\//, "").split("#")[0]
      const etichettaV = labelOf(hrefStem, atomEti.get(href) || "")
      const countryV = data.country ?? ""
      const compCodeV = data.comp_code ?? ""
      quesiti.push({
        href,
        flag: nat.iso,           // ISO-2 for flagcdn ("" -> globe)
        flag_name: nat.name,     // English country name (flag tooltip)
        competition: data.competition ?? "",
        comp_code: compCodeV,
        quesito: data.quesito ?? "",
        summary: summarize(content),
        answer: "", // letter stays in the page details only; not in quesiti.json
        topics: topicsV,
        methods: metaLinks(content, "Metodi"),
        skills: metaLinks(content, "Competenze"),
        objects: objectsV,
        cluster: cluster ? [cluster] : [],
        level: levelV,
        difficolta: difficoltaV,
        tipo_gara: tipoGaraV,
        year: yearV,
        country: countryV,
        etichetta: etichettaV,   // display/search text only, never a facet
      })
      buildTagMap(tagVotes, tags, {
        topics: topicsV, objects: objectsV, country: countryV,
        comp_code: compCodeV, cluster, level: levelV, year: yearV,
      }, tagmapCounters)
    }
  }

  // --- SPA: full offline tf-idf search index (Task 4.1) -- per-atom title/tags
  // meta and term counts, accumulated during the container pass below, then
  // reduced to tf-idf terms + corpus stats and written to
  // staticgen/atoms_fullindex.json (kept OFFLINE, never shipped to public/;
  // scripts/make-search-index.mjs projects the shipped desktop/mobile subsets
  // from it).
  const atomMeta = new Map()   // id ("prove/<stem>#<atomId>") -> { title, tags }
  const counts = {}            // id -> Map<term, count> (this atom's TEXT body)

  // --- SPA: emit one reader page per prove stem ---
  // aggregati per prova (paese, livello, argomenti) per la meta description
  const provaAgg = new Map()
  for (const q of quesiti) {
    const st = String(q.href).replace(/^prove\//, "").split("#")[0]
    let a = provaAgg.get(st)
    if (!a) provaAgg.set(st, (a = { level: new Map(), topics: new Map() }))
    const bump = (m, k) => { if (k) m.set(k, (m.get(k) || 0) + 1) }
    bump(a.level, String(q.level || "").trim())
    for (const t of q.topics || []) bump(a.topics, t)
  }
  for (const [stem, atoms] of proveAtoms) {
    const stemSlug = sluggify(stem)
    // parent frontmatter (title/tags) from <stem>.md if present, else derive
    let title = stem, ptags = ["graph/prova"], pcountry = ""
    // "<stem>___Q01" atoms split at the FIRST "__", so a parent "<stem>_.md" (2022_PhODS_Mock_F_ma_)
    // is not found under the shortened stem: use it for the title/tags only (page paths unchanged)
    const parentRel = proveParents.get(stemSlug) || proveParents.get(stemSlug + "_")
    if (parentRel) {
      const praw = await fs.readFile(vaultPath(parentRel), "utf8")
      const pf = parseFrontmatter(praw)
      if (pf.data.title) title = pf.data.title
      const h1 = pf.content.match(/^#\s+(.+?)\s*$/m)
      if (!pf.data.title && h1) title = h1[1].trim()
      title = fixCompTitle(fillYear(title, stemYear[path.basename(parentRel, ".md")]), pf.data.comp_code, pf.data.country, stemYear[path.basename(parentRel, ".md")] || pf.data.year)
      if (Array.isArray(pf.data.tags)) ptags = pf.data.tags
      pcountry = ["", "na", "''"].includes(String(pf.data.country ?? "").trim().toLowerCase()) ? "" : String(pf.data.country).trim()
    }
    const blocks = []
    for (const a of atoms) {
      const raw = await fs.readFile(vaultPath(a.rel), "utf8")
      const pf = parseFrontmatter(raw)
      // atom title: frontmatter title, else atom body's own H1 (captured before
      // it's stripped below), else fall back to the raw atomId.
      const bodyH1 = pf.content.match(/^#\s+(.+?)\s*$/m)
      const atomYear = stemYear[a.base] || (parentRel ? stemYear[path.basename(parentRel, ".md")] : "")
      const atomTitle = retitle(fixCompTitle(fillYear(pf.data.title || (bodyH1 ? bodyH1[1].trim() : a.atomId), atomYear), pf.data.comp_code, pf.data.country, atomYear || pf.data.year), stemSlug, atomEti.get(`prove/${stemSlug}#${a.atomId}`) || "")
      let body = pf.content.replace(/^#\s+.+?[ \t]*(\r?\n|$)/m, "")   // drop leading H1 (title rendered by marker)
      const bodyForIndex = body   // TEXT body (pre-transform), for keywordCounts -- NOT the emitted HTML
      body = transform(body)
      // SPA (Task 5.1): capture this atom's own outbound graph links from its
      // post-transform body -- BEFORE mergeSiblings folds in translation-sibling
      // blocks, so links stay scoped to this atom's own (native-language)
      // content, not a translated duplicate of the same targets.
      const links = atomLinks(body, noteFolder)
      body = mergeSiblings(a.base, body, pf.data.lang || "it", siblings, transform)
      const atags = Array.isArray(pf.data.tags) ? pf.data.tags : []
      // atomFrag is populated in the grouping pass above (needed there before the
      // main file loop runs); this pass just consumes the same value implicitly
      // via stemSlug/a.atomId below.
      const id = `prove/${stemSlug}#${a.atomId}`
      atomMeta.set(id, { title: atomTitle, tags: atags, links })
      counts[id] = keywordCounts(bodyForIndex)
      // id= gives the marker a static scroll-anchor: hover-popovers (and no-JS
      // direct links) resolve prove/<stem>#qNN against the raw server-rendered
      // HTML, before atomRouter.inline.ts has detached/reinserted anything.
      blocks.push(
        `\n\n<span class="atom-split" id="${esc(a.atomId)}" data-atom="${esc(a.atomId)}" ` +
        `data-title="${esc(atomTitle)}" data-tags="${esc(atags.join(","))}"></span>\n\n` +
        body.trim()
      )
    }
    const mount = `<div class="atom-reader" data-prova="${esc(stemSlug)}"></div>\n`
    // parent without comp_code/country: fix its title from the first atom's
    if (atoms.length && title === fixCompCode(title, "", "")) {
      const first = parseFrontmatter(await fs.readFile(vaultPath(atoms[0].rel), "utf8")).data
      title = fixCompTitle(title, first.comp_code, first.country, first.year)
    }
    title = retitle(fixCompTitle(title, "", ""), stemSlug)   // no parent / no comp_code: still drop `na` / `''`
    provaTitleOut.set(stemSlug, title)
    const data = { title, tipo: "prova", tags: ptags }
    {
      // meta description dal template sui metadati: gara/anno (nel titolo), paese, livello,
      // numero di quesiti, argomenti più frequenti. Prima era il testo del primo quesito
      // («Q1.», «Questão 1.», «Division: 1 Which one of…»).
      const agg = provaAgg.get(stemSlug)
      const top = (m) => [...m.entries()].sort((a, b) => b[1] - a[1] || String(a[0]).localeCompare(String(b[0]))).map(([k]) => k)
      const extras = [pcountry, agg ? top(agg.level)[0] : ""].filter(
        (x) => x && !title.toLowerCase().includes(String(x).toLowerCase()),
      )
      const topics = agg ? top(agg.topics).slice(0, 3) : []
      let desc =
        `${title}: ${atoms.length} ${atoms.length === 1 ? "quesito" : "quesiti"}` +
        (extras.length ? ` (${extras.join(", ")})` : "") +
        (topics.length ? `. Argomenti principali: ${topics.join(", ")}.` : ".")
      if (usedProvaDesc.has(desc)) desc = desc.replace(/\.$/, "") + ` — pagina ${stemSlug}.`
      usedProvaDesc.add(desc)
      data.description = desc
    }
    const body = mount + "\n\n" + blocks.join("\n\n")
    const dest = path.join(CONTENT, "prove", `${stemSlug}.md`)
    await fs.mkdir(path.dirname(dest), { recursive: true })
    await fs.writeFile(dest, matter.stringify(body, data))
    mdWritten++
  }

  // --- soluzioni titles: never the raw file name ("Soluzioni — 1liv15S def.pdf") ---
  // The linked prova, in order of evidence: the soluzione's own `solves:`, a prova whose
  // "**Soluzioni:**" line links it, else its "## Prove collegate (stessa cartella)" list
  // (narrowed to the prove of the year named in its file name, when that matches any).
  // One prova -> "<prova title> · Soluzioni"; several -> their common words
  // (competition [+ year]) + the clean label of the file name, if any, + "Soluzioni".
  const solStats = { total: 0, single: 0, common: 0, folder: 0, none: 0 }
  const usedSolDesc = new Set()
  {
    const wl = (txt) => [...String(txt).matchAll(/\[\[([^\]|#]+)/g)].map((m) => m[1].trim())
    const directSol = new Map()   // nfc(soluzione basename) -> [prova stem-slug]
    for (const rel of files) {
      if (topDirOf(rel) !== "prove" || !rel.endsWith(".md") || path.basename(rel).includes("__")) continue
      const raw = await fs.readFile(vaultPath(rel), "utf8")
      for (const line of raw.match(/^\*\*Soluzioni:\*\*.*$/gm) || [])
        for (const t of wl(line)) {
          const k = nfc(path.basename(t))
          if (!directSol.has(k)) directSol.set(k, [])
          directSol.get(k).push(sluggify(path.basename(rel, ".md")))
        }
    }
    const compWords = new Map()   // lower-case competition word of a prova head -> as shown
    for (const t of provaTitleOut.values()) { const w = t.split(" — ")[0].split(" · ")[0].split(" ")[0]; if (w) compWords.set(w.toLowerCase(), w) }
    for (const rel of files) {
      if (topDirOf(rel) !== "soluzioni" || !rel.endsWith(".md")) continue
      const dest = path.join(CONTENT, sluggify(rel.split(path.sep).join("/")))
      if (!existsSync(dest)) continue
      const raw = await fs.readFile(vaultPath(rel), "utf8")
      const { data: sd, content: sc } = parseFrontmatter(raw)
      const base = path.basename(rel, ".md")
      let linked = sd.solves ? [sluggify(String(sd.solves))] : directSol.get(nfc(base)) || []
      if (!linked.length) {
        const sec = sc.split(/^## Prove collegate.*$/m)[1]
        if (sec) linked = wl(sec.split(/^## /m)[0]).map((t) => sluggify(path.basename(t)))
      }
      linked = [...new Set(linked)].filter((k) => provaTitleOut.has(k))
      const pdfBase = path.basename(String(sd.pdf || base)).replace(/\.pdf$/i, "")
      const yrs = [...new Set(pdfBase.match(/(?<!\d)(?:19|20)\d{2}(?!\d)/g) || [])]
      const fy = yrs.length === 1 ? yrs[0] : ""
      const headOf = (k) => provaTitleOut.get(k).split(" — ")[0]
      const firstOf = (k) => headOf(k).split(" ")[0].toLowerCase()
      // a competition named in the file name ("INAO2017-…", "2010_FmaSolutions") picks its prove
      const fileComps = solLabel(pdfBase).split(" · ").map((p) => p.split(" ")[0].toLowerCase()).filter((w) => compWords.has(w))
      if (linked.length > 1 && fileComps.length) {
        const byComp = linked.filter((k) => fileComps.includes(firstOf(k)))
        if (byComp.length) linked = byComp
      }
      if (linked.length > 1 && yrs.length) {
        const sameYear = linked.filter((k) => yrs.some((y) => headOf(k).split(" · ")[0].split(" ").includes(y)))
        if (sameYear.length) linked = sameYear
      }
      let head = ""
      if (linked.length === 1) {
        head = headOf(linked[0])
        solStats.single++
      } else if (linked.length) {
        const heads = linked.map((k) => headOf(k).split(" · ")[0].split(" "))
        const lcp = []
        for (let i = 0; heads.every((h) => h[i] !== undefined && h[i] === heads[0][i]); i++) lcp.push(heads[0][i])
        if (lcp.length && fy && !lcp.some((w) => /^\d{4}$/.test(w))) lcp.splice(1, 0, fy)
        head = lcp.join(" ")
        if (head) solStats.common++
      }
      if (!head) {
        // no linked prova, or linked prove of different competitions: the competition the
        // file name names, else the one its PDF folder names (solFolderHead)
        head = fileComps.length ? [compWords.get(fileComps[0]), fy].filter(Boolean).join(" ") : solFolderHead(sd.pdf, fy)
        if (head) solStats.folder++
        else solStats.none++
      }
      const lab = solLabel(pdfBase, head)
      let t = [head, lab].filter(Boolean).join(" · ")
      t = t ? (/(^| · )Soluzioni( · |$)/.test(t) ? t : t + " · Soluzioni") : "Soluzioni"
      const cur = matter(await fs.readFile(dest, "utf8"))
      cur.data.title = t
      {
        // meta description dal template (titolo + prove collegate), mai testo scritto a mano
        const lk = [...new Set(linked.map((k) => provaTitleOut.get(k)).filter(Boolean))].slice(0, 2)
        let d = `${t}: documento di soluzioni della Raccolta Gare di Fisica` + (lk.length ? `, collegato a ${lk.join("; ")}.` : ".")
        if (usedSolDesc.has(d)) d = d.replace(/\.$/, "") + ` (${base}).`
        usedSolDesc.add(d)
        cur.data.description = d
      }
      await fs.writeFile(dest, matter.stringify(cur.content, cur.data))
      solStats.total++
    }
  }

  // --- Pagine indice delle cartelle con meta description da template sui dati ---
  // Quartz le genera da solo, senza titolo (il nome della cartella) e senza descrizione;
  // un index.md con frontmatter gliele dà. Non sovrascrive una pagina che esiste già.
  {
    const nDir = (dir) => files.filter((r) => r.split(path.sep)[0] === dir && r.endsWith(".md")).length
    const it = (n) => Number(n).toLocaleString("it-IT")
    const nQ = quesiti.length
    const nP = proveAtoms.size
    const idx = {
      "prove/index.md": ["Prove", `Le ${it(nP)} prove della Raccolta Gare di Fisica: olimpiadi e gare di molti paesi, ciascuna divisa in quesiti (${it(nQ)} in tutto) con testo, figure e risposte dove ufficiali.`],
      "soluzioni/index.md": ["Soluzioni", `I ${it(nDir("Soluzioni"))} documenti di soluzioni collegati alle prove della Raccolta Gare di Fisica.`],
      "clusters/index.md": ["Aree tematiche", `Le ${it(nDir("Clusters"))} aree tematiche della Raccolta Gare di Fisica (meccanica, elettromagnetismo, ottica e altre), con gli argomenti che ciascuna comprende.`],
      "topics/index.md": ["Argomenti", `I ${it(nDir("Topics"))} argomenti di fisica con cui sono classificati i ${it(nQ)} quesiti della Raccolta Gare di Fisica.`],
      "methods/index.md": ["Metodi", `I ${it(nDir("Methods"))} metodi risolutivi della Raccolta Gare di Fisica, con i quesiti che li usano.`],
      "skills/index.md": ["Abilità", `Le ${it(nDir("Skills"))} abilità richieste dai quesiti della Raccolta Gare di Fisica, con i quesiti che le mettono alla prova.`],
      "objects/index.md": ["Oggetti", `I ${it(nDir("Objects"))} oggetti fisici (carrello, molla, lente e altri) che compaiono nei quesiti della Raccolta Gare di Fisica.`],
    }
    for (const [rel, [title, description]] of Object.entries(idx)) {
      const dest = path.join(CONTENT, rel)
      try { await fs.access(dest); continue } catch {}
      await fs.mkdir(path.dirname(dest), { recursive: true })
      await fs.writeFile(dest, matter.stringify(description + "\n", { title, description }))
    }
    console.log(`index pages with description: ${Object.keys(idx).length}`)
  }

  await fs.mkdir(path.dirname(STATIC_JSON), { recursive: true })
  await fs.writeFile(STATIC_JSON, JSON.stringify(quesiti))
  await fs.writeFile(KW_JSON, JSON.stringify(kwIndex))
  console.log(`keyword index: ${Object.keys(kwIndex).length} atoms, ${(JSON.stringify(kwIndex).length / 1e6).toFixed(1)}MB`)
  // SPA (Task 6.4): reduce per-slug candidate votes to the majority winner.
  // Robust to the small fraction of MULTI-zip mispairings -- the correct token,
  // carried by most atoms with the slug, outvotes the noise. Tie -> highest-count
  // first seen (Map preserves insertion order). `contested` = slugs where the
  // winner did NOT have a strict majority (>50%) -- a data-quality signal.
  let contested = 0
  for (const [slug, votes] of Object.entries(tagVotes)) {
    let best = null, bestN = -1, total = 0
    for (const [token, n] of votes) { total += n; if (n > bestN) { bestN = n; best = token } }
    tagmap[slug] = best
    if (bestN * 2 <= total) contested++
  }
  await fs.writeFile(TAGMAP_JSON, JSON.stringify(tagmap))
  console.log(
    `tagmap: ${Object.keys(tagmap).length} slugs, ` +
    `${tagmapCounters.skippedMulti} skipped-multi-family atoms, ` +
    `${tagmapCounters.collisions} multi-candidate slugs, ${contested} contested (no strict majority), ` +
    `${tagmapCounters.unmapped} unmapped-prefix occurrences`
  )

  // --- SPA: reduce accumulated per-atom term counts to the FULL offline tf-idf
  // index (Task 4.1). Kept OUT of public/ -- scripts/make-search-index.mjs reads
  // this to project the shipped desktop/mobile indices at any size budget without
  // re-parsing the vault.
  {
    const N = Object.keys(counts).length
    const df = {}
    for (const c of Object.values(counts)) for (const t of c.keys()) df[t] = (df[t] || 0) + 1
    const atoms = {}
    for (const [id, c] of Object.entries(counts)) {
      const [slug, frag] = id.split("#")
      const rec = atomMeta.get(id) || {}
      const terms = [...c.entries()]
        .map(([t, tf]) => [t, tf * Math.log(N / df[t])])
        .sort((a, b) => b[1] - a[1])
        .slice(0, 300)                       // high safety cap; NOT the shipped size
      atoms[id] = { slug, frag, title: rec.title || frag, tags: rec.tags || [], links: rec.links || [], terms }
    }
    const fullIndexPath = path.join(STATIC_GEN, "atoms_fullindex.json")
    const json = JSON.stringify({ N, df, atoms })
    await fs.writeFile(fullIndexPath, json)
    console.log(`full tf-idf index: ${N} atoms, ${(Buffer.byteLength(json) / 1e6).toFixed(1)}MB (offline only, not shipped)`)
  }

  const nProve = proveAtoms.size
  const AREAS = [
    ["meccanica", "Meccanica", "cinematica, dinamica, urti"],
    ["elettromagnetismo", "Elettromagnetismo", "campi, circuiti, induzione"],
    ["termodinamica", "Termodinamica", "gas, calore, cicli"],
    ["ottica", "Ottica", "lenti, raggi, interferenza"],
    ["onde-e-oscillazioni", "Onde e Oscillazioni", "moti armonici, onde"],
    ["fluidi", "Fluidi", "statica e dinamica dei fluidi"],
    ["gravitazione-e-astrofisica", "Gravitazione e Astrofisica", "orbite, campi, astrofisica"],
    ["fisica-moderna", "Fisica Moderna", "quanti, relatività, nucleare"],
  ]
  const areaCards = AREAS.map(([slug, name, desc]) =>
    `<a class="home-area" href="clusters/${slug}"><img src="static/area-icons/${slug}.webp" alt="" loading="lazy" width="400" height="400"><div class="home-area-n">${name}</div><div class="home-area-m">${desc}</div></a>`
  ).join("\n")
  const home = `---
title: Raccolta Gare di Fisica
---

<section class="home-hero">
<div class="home-hero-main">
<p class="home-eyebrow">Archivio didattico &middot; senza scopo di lucro</p>
<h1 class="home-title">Raccolta Gare di Fisica</h1>
<p class="home-lede">Olimpiadi Italiane della Fisica, Gara a Squadre, IPhO/EuPhO e olimpiadi di molti altri paesi &mdash; ogni gara <b>atomizzata in quesiti</b>, con testo, figure, soluzione e classificazione per <b>argomento</b>, <b>metodo</b> e <b>abilità</b>.</p>
<a class="home-searchcta" href="cerca">
<span class="home-searchcta-ic">&#9906;</span>
<span class="home-searchcta-ph">Cerca per gara, anno, livello, area, metodo&hellip;</span>
<span class="home-searchcta-go">Ricerca multi-tag</span>
</a>
</div>
<div class="home-stats">
<div class="home-stat home-stat--accent"><div class="home-stat-n">${quesiti.length}</div><div class="home-stat-l">quesiti classificati</div></div>
<div class="home-stat"><div class="home-stat-n">${nProve}</div><div class="home-stat-l">prove atomizzate</div></div>
<div class="home-stat"><div class="home-stat-n">8</div><div class="home-stat-l">aree tematiche</div></div>
<div class="home-stat"><div class="home-stat-n">40+</div><div class="home-stat-l">enti e paesi</div></div>
</div>
</section>

<section class="home-section">
<div class="home-section-head"><h2>Aree tematiche</h2><a href="clusters/">tutti i cluster &rarr;</a></div>
<div class="home-areas">
${areaCards}
</div>
</section>

<section class="home-section">
<div class="home-section-head"><h2>Modi di esplorare</h2></div>
<div class="home-modes">
<a class="home-mode home-mode--graph" href="cerca"><div class="home-mode-k">Ricerca</div><div class="home-mode-t">Ricerca per più tag</div><div class="home-mode-d">Filtra i ${quesiti.length} quesiti combinando gara, anno, livello, difficoltà, area, argomento, metodo e abilità.</div></a>
<a class="home-mode" href="topics"><div class="home-mode-k">Concetti</div><div class="home-mode-t">Argomenti</div><div class="home-mode-d">Naviga per argomento fisico specifico, dal generale al particolare.</div></a>
<a class="home-mode" href="methods"><div class="home-mode-k">Concetti</div><div class="home-mode-t">Metodi risolutivi</div><div class="home-mode-d">Le tecniche e le strategie ricorrenti per risolvere i problemi.</div></a>
<a class="home-mode" href="skills"><div class="home-mode-k">Concetti</div><div class="home-mode-t">Abilità</div><div class="home-mode-d">Le competenze allenate da ciascun quesito.</div></a>
<a class="home-mode" href="objects"><div class="home-mode-k">Concetti</div><div class="home-mode-t">Oggetti</div><div class="home-mode-d">Gli oggetti fisici ricorrenti nei problemi: corpi, dispositivi, strumenti.</div></a>
<a class="home-mode" href="prove"><div class="home-mode-k">Fonti</div><div class="home-mode-t">Prove</div><div class="home-mode-d">Sfoglia le ${nProve} prove, ciascuna atomizzata nei suoi quesiti.</div></a>
</div>
</section>

<details class="home-credits">
<summary>Crediti e fonti</summary>

I testi delle prove sono proprietà dei rispettivi **enti organizzatori**, qui citati come fonte. Questo è un archivio **didattico, senza scopo di lucro**: i quesiti sono raccolti, tradotti e classificati a fini di studio. Per segnalazioni o richieste di rimozione: [gio.borghi@gmail.com](mailto:gio.borghi@gmail.com).

**Italia.** Le *Olimpiadi Italiane della Fisica* (Gara di 1° e 2° livello, Gara Nazionale), la *Gara a Squadre di Fisica* e i *Giochi di Anacleto* sono organizzati dall'**[AIF – Associazione per l'Insegnamento della Fisica](https://www.aif.it/)** per conto del Ministero dell'Istruzione e del Merito — sito delle olimpiadi: [olifis.it](https://www.olifis.it/), Giochi di Anacleto: [giochidianacleto.it](https://www.giochidianacleto.it/). Tutti i testi delle gare italiane sono dell'AIF.

**Competizioni internazionali.** [IPhO – International Physics Olympiad](https://www.ipho-official.org/); [EuPhO – European Physics Olympiad](https://eupho.ee/); APhO – Asian Physics Olympiad; [PLANCKS](https://plancks.org/) (IAPS – International Association of Physics Students); OPhO – Online Physics Olympiad; WoPhO – World Physics Olympiad.

**Altri paesi (enti organizzatori).** Brasile — *OBF*, [SBF – Sociedade Brasileira de Física](https://www.sbfisica.org.br/); India — *NSEP/INPhO/INJSO*, [IAPT](https://www.iapt.org.in/) e [HBCSE–TIFR](https://olympiads.hbcse.tifr.res.in/); USA — *USAPhO / F=ma*, [AAPT – American Association of Physics Teachers](https://www.aapt.org/); Regno Unito — [BPhO – British Physics Olympiad](https://www.bpho.org.uk/); Canada — [CAP – Canadian Association of Physicists](https://www.cap.ca/); Russia — *Всероссийская олимпиада школьников* (Russian Physics Olympiad); Spagna — *Olimpiada Española de Física*, [RSEF – Real Sociedad Española de Física](https://rsef.es/); Germania — *Auswahlwettbewerb zur IPhO*, IPN Kiel / [DPG](https://www.dpg-physik.de/); Argentina — *Olimpíada Argentina de Física* (OAF); Svizzera — [Swiss Physics Olympiad](https://physics.olympiad.ch/); Australia — *Australian Physics Olympiad*, [Australian Science Innovations](https://www.asi.edu.au/); Giappone — *Japan Physics Olympiad* (JPhO); Singapore — *Singapore Physics Olympiad*, Institute of Physics Singapore; Hong Kong — *Hong Kong Physics Olympiad*; Colombia — *Olimpiadas Colombianas de Física*; Nordic-Baltic — *NBPhO*; Iberoamericana — *Olimpiada Iberoamericana de Física* (OIbF); Kazakhstan — *International Zhautykov Olympiad* (IZhO).

Se un ente desidera una citazione diversa o la rimozione dei propri materiali, lo aggiorneremo o rimuoveremo prontamente.

</details>
`
  await fs.writeFile(path.join(CONTENT, "index.md"), home)

  const cerca = `---
title: Ricerca per più tag
---

Seleziona uno o più tag per filtrare i ${quesiti.length} quesiti classificati. L'interruttore sceglie come combinarli: **AND tra categorie** (OR nella stessa categoria, AND tra categorie diverse - es. due anni si sommano, un argomento le interseca) oppure **OR** (qualsiasi tag selezionato, unione).

<div id="cerca"></div>
`
  await fs.writeFile(path.join(CONTENT, "cerca.md"), cerca)

  // content/ is wiped above. The statistics page is not in the vault.
  const statistiche = `---
title: Statistiche
---

Conteggi sugli aggregatori già nel sito. Il filtro di paese, gara e anni sta nell'indirizzo, così il link si può condividere.

<div id="statistiche"></div>
`
  await fs.writeFile(path.join(CONTENT, "statistiche.md"), statistiche)
  // Counts come from quesiti.json, not from a hand-written JSON. Quartz copies
  // quartz/static/ into public/static/; a file dropped only in public/ is wiped.
  const statOut = path.join(ROOT, "quartz", "static", "statistiche.json")
  await fs.mkdir(path.dirname(statOut), { recursive: true })
  await new Promise((res, rej) =>
    execFile(
      "python3",
      [
        path.join(ROOT, "scripts", "build-statistiche.py"),
        "--subject",
        "fisica",
        "--quesiti",
        STATIC_JSON,
        "--content",
        CONTENT,
        "--out",
        statOut,
      ],
      { timeout: 300000 },
      (e, out, err) => {
        if (e) {
          rej(new Error(`build-statistiche: ${(err || e.message || "").trim()}`))
          return
        }
        if (out && out.trim()) console.log(out.trim())
        res()
      },
    ),
  )

  console.log(`md written ${mdWritten}, assets copied ${assetsCopied}, indexed ${quesiti.length} quesiti, paginated ${pagedLists} concept lists, merged ${sibStats.merged} translation siblings (skipped: ${sibStats.sameLang} same-lang, ${sibStats.dupes} duplicate-lang, ${sibStats.noLang} no-lang)`)
  console.log(`translation back-links [[<translation_of>]] dropped: ${sibStats.backlinkBlocks} blocks, ${sibStats.backlinkLines} lines (${sibStats.backlinkNew} blocks changed vs the trailing-only rule)`)
  console.log(`etichetta: ${provaEti.size} prove, ${atomEti.size} quesiti with their own; soluzioni titles: ${solStats.total} (${solStats.single} from one prova, ${solStats.common} from shared words, ${solStats.folder} from the competition in the file name or PDF folder, ${solStats.none} with no competition)`)
  console.log(`fuori_corpus notes: ${outOfCorpus.set.size} (prove/atoms), ${outOfCorpus.rows} concept-list rows dropped`)
  console.log(`option-label bold fixed (**A ** -> **A**): ${BOLD_STATS.fixed}; bold spacing fixed: ${BOLD_STATS.spacing || 0}, stray ** handled: ${BOLD_STATS.stray || 0}; one-line $$ \\tag -> display: ${BOLD_STATS.tag || 0} (counted per transform() call)`)
  console.log(`fuori_corpus quesiti left out of quesiti.json: ${outOfCorpus.quesiti || 0}`)
  console.log(`source file names dropped from ${provaLabel.size} prova titles (${[...provaLabel.values()].filter(Boolean).length} with a clean label)`)
}
main()
