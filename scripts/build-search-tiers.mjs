// Post-build step of the tiered search (build-pages.sh, after make-search-index.mjs):
//   content/*.md --inject-quesito-search--> full-text corpus (every language of every quesito)
//   --compress-search-index (TF-IDF master, data/search-full-index.json, NOT deployed)-->
//   build-search-shards --> public/static/search-t{0,1,2,3}.json + search-tiers.json
// make-search-index.mjs keeps owning contentIndex.json (desktop, graph links) and
// contentIndexMobile.json; this script only adds the shards read by searchDepth.inline.ts.
import fs from "node:fs"
import path from "node:path"
import { spawnSync } from "node:child_process"
import { pathToFileURL } from "node:url"
import { indexFromContent } from "./inject-quesito-search.mjs"
import { buildFullIndex } from "./compress-search-index.mjs"

const CONTENT = process.env.CONTENT_DIR || "content"
const MASTER = path.join("data", "search-full-index.json")

function main() {
  if (!fs.existsSync(CONTENT)) {
    console.error(`build-search-tiers: ${CONTENT} not found (fatal)`)
    process.exit(1)
  }
  const raw = indexFromContent(CONTENT)
  const atoms = Object.keys(raw).filter((k) => k.includes("#")).length
  console.log(`build-search-tiers: corpus ${Object.keys(raw).length} entries (atoms=${atoms})`)
  const master = buildFullIndex(raw)
  fs.mkdirSync(path.dirname(MASTER), { recursive: true })
  fs.writeFileSync(MASTER, JSON.stringify(master))
  const r = spawnSync(process.execPath, [path.join(import.meta.dirname, "build-search-shards.mjs")], {
    stdio: "inherit",
    env: process.env,
  })
  if (r.status) process.exit(r.status)
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main()
