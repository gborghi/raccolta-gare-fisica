// Build the full-text search corpus of the tiered search: one entry per page (prova,
// soluzione, concept, aggregator) and one atom per quesito (`prove/<stem>#qNN`). Every
// language block inside the atom (qlang-split) goes into `content`, not only the mother
// language. Tags (topics/methods/skills/objects/clusters) and the atoms' own tags are
// searchable too. Hidden answers (<details class="q-answer"> and any "**Risposta:**" line)
// are NEVER indexed: the published JSON must not leak them (see strip-public-answers.mjs).
//
// Adapted from raccolta-gare-mate (scripts/inject-quesito-search.mjs). Unlike the math
// site, nothing is written back into contentIndex.json here: that file (desktop, with the
// atoms' graph `links`) stays owned by make-search-index.mjs. build-search-tiers.mjs
// consumes indexFromContent() and writes the shards.
import fs from "node:fs"
import path from "node:path"

const ANSWER_LINE = /^\*\*(Risposta|Answer|Réponse|Respuesta|Resposta|Antwort|Antwoord|Ответ|Відповідь|Odpowiedź|Răspuns|Válasz|Odpověď|Vastus|答案|解答|Cevap|Svar)\s*:\*\*.*$/gm

export function slugOf(rel) {
  const noExt = rel.replace(/\\/g, "/").replace(/\.md$/i, "")
  const parts = noExt.split("/")
  const file = parts.pop() || ""
  const slugFile = file.normalize("NFC").trim().replace(/\s+/g, "-").toLowerCase()
  return [...parts, slugFile].join("/")
}

export function textOf(md) {
  return String(md || "")
    .replace(/^---[\s\S]*?\n---\s*/, "")
    .replace(/<details class="q-answer">[\s\S]*?<\/details>/g, " ")
    .replace(ANSWER_LINE, " ")
    .replace(/<svg[\s\S]*?<\/svg>/g, " ")
    .replace(/<span class="atom-split"[^>]*>/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, "$2 $1")
    .replace(/\[\[([^\]]+)\]\]/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[#>*_`]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
}

function frontmatter(md) {
  const m = /^---\r?\n([\s\S]*?)\r?\n---/.exec(md)
  if (!m) return {}
  const out = {}
  let key = null
  let list = null
  for (const line of m[1].split(/\r?\n/)) {
    const lm = /^([A-Za-z0-9_]+):\s*(.*)$/.exec(line)
    if (lm && !/^\s/.test(line)) {
      if (key && list) out[key] = list
      key = lm[1]
      list = null
      let v = lm[2].trim()
      if (v.startsWith("[") && v.endsWith("]")) {
        out[key] = v
          .slice(1, -1)
          .split(",")
          .map((s) => s.trim().replace(/^["']|["']$/g, ""))
          .filter(Boolean)
        key = null
      } else if (v === "" || v === "|" || v === ">") {
        list = []
      } else {
        out[key] = v.replace(/^["']|["']$/g, "")
        key = null
      }
    } else if (key && list && /^\s*-\s+/.test(line)) {
      list.push(line.replace(/^\s*-\s+/, "").trim().replace(/^["']|["']$/g, ""))
    }
  }
  if (key && list) out[key] = list
  return out
}

function tagList(fm, attr) {
  const fromAttr = String(attr || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean)
  const extra = []
  for (const k of ["topics", "methods", "skills", "tags"]) {
    const v = fm[k]
    if (Array.isArray(v)) extra.push(...v)
    else if (typeof v === "string" && v) extra.push(v)
  }
  return [...new Set([...fromAttr, ...extra])]
}

export function parseGara(rel, md) {
  const fm = frontmatter(md)
  const pageSlug = slugOf(rel)
  const re = /<span class="atom-split" id="([^"]+)"([^>]*)>/g
  const marks = []
  let m
  while ((m = re.exec(md))) marks.push({ id: m[1], attrs: m[2], index: m.index, end: re.lastIndex })
  const intro = marks.length ? md.slice(0, marks[0].index) : md
  const atoms = []
  for (let i = 0; i < marks.length; i++) {
    const body = md.slice(marks[i].end, marks[i + 1]?.index ?? md.length)
    const tags = tagList(fm, /data-tags="([^"]*)"/.exec(marks[i].attrs)?.[1] || "")
    const titleAttr = /data-title="([^"]*)"/.exec(marks[i].attrs)?.[1] || marks[i].id
    const garaTitle = fm.title || fm.competition || pageSlug
    const n = marks[i].id.replace(/^q0*/, "")
    atoms.push({
      slug: `${pageSlug}#${marks[i].id}`,
      // fisica: data-title already carries the full "<gara> — Quesito N"
      title: titleAttr && titleAttr !== marks[i].id ? titleAttr : [garaTitle, `Q${n}`].filter(Boolean).join(" · "),
      tags,
      // the answer-key table (#risposte) is a hidden-answer surface: keep it findable by title only
      content: /^risposte$/i.test(marks[i].id) ? "" : textOf(body),
    })
  }
  const atomTitles = atoms.map((a) => a.title).join(" ")
  const page = {
    slug: pageSlug,
    title: fm.title || fm.competition || pageSlug,
    tags: tagList(fm, ""),
    content: textOf(intro), // atom titles are attached by buildFullIndex (atomTitles)
  }
  return { page, atoms }
}

export function parsePage(rel, md) {
  const fm = frontmatter(md)
  const slug = slugOf(rel)
  const tags = tagList(fm, "")
  if (fm.concept_id && !tags.includes(fm.concept_id)) tags.push(fm.concept_id)
  if (fm.tipo && !tags.includes(fm.tipo)) tags.push(String(fm.tipo))
  return {
    slug,
    title: fm.title || slug.split("/").pop() || slug,
    tags,
    content: textOf(md),
  }
}

export function indexFromContent(contentDir) {
  const index = {}
  const walk = (dir, relBase) => {
    for (const name of fs.readdirSync(dir)) {
      if (name.startsWith(".")) continue
      const abs = path.join(dir, name)
      const rel = relBase ? `${relBase}/${name}` : name
      const st = fs.statSync(abs)
      if (st.isDirectory()) {
        if (name === "_attachments") continue
        walk(abs, rel)
        continue
      }
      if (!name.endsWith(".md")) continue
      const md = fs.readFileSync(abs, "utf8")
      if (md.includes('class="atom-split"')) {
        const { page, atoms } = parseGara(rel, md)
        index[page.slug] = page
        for (const a of atoms) index[a.slug] = a
      } else {
        const page = parsePage(rel, md)
        index[page.slug] = page
      }
    }
  }
  walk(contentDir, "")
  return index
}
