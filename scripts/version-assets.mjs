// Post-build: cache-bust the three un-hashed root assets (index.css, prescript.js,
// postscript.js) in every HTML page by appending ?v=<content hash>.
//
// Why: Cloudflare serves /*.js and /*.css with `Cache-Control: max-age=604800, immutable`
// (emit-cf-files.mjs) but these files keep the same name on every deploy. A phone that
// visited before a release keeps the OLD postscript.js for up to a week while the
// (revalidated) HTML is new: the masthead lens then taps a button whose script never
// built the search modal, and nothing opens (reproduced 2026-11-28). With the hash in the
// URL, a new build => a new URL => a fresh download, on both GitHub Pages and the
// Cloudflare mirror (which copies the GitHub HTML byte for byte).
//
// Idempotent: an existing ?v=... is replaced. Run after shrink_build.mjs, before upload.
import { promises as fs } from "node:fs"
import { createHash } from "node:crypto"
import path from "node:path"

const PUB = process.argv[2] || "public"
const ASSETS = ["index.css", "prescript.js", "postscript.js"]

async function* walk(dir) {
  for (const e of await fs.readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name)
    if (e.isDirectory()) yield* walk(p)
    else if (e.name.endsWith(".html")) yield p
  }
}

export function rewrite(html, versions) {
  let n = 0
  const out = html.replace(
    /((?:src|href)=")((?:\.{1,2}\/)*|\/)(index\.css|prescript\.js|postscript\.js)(?:\?v=[A-Za-z0-9]+)?(")/g,
    (_m, a, pre, file, q) => {
      n++
      return `${a}${pre}${file}?v=${versions[file]}${q}`
    },
  )
  return { out, n }
}

async function main() {
  const versions = {}
  for (const f of ASSETS) {
    const buf = await fs.readFile(path.join(PUB, f))
    versions[f] = createHash("sha256").update(buf).digest("hex").slice(0, 10)
  }
  let pages = 0
  let changed = 0
  let refs = 0
  for await (const p of walk(PUB)) {
    pages++
    const html = await fs.readFile(p, "utf8")
    const { out, n } = rewrite(html, versions)
    if (n && out !== html) {
      await fs.writeFile(p, out)
      changed++
      refs += n
    }
  }
  console.log(`version-assets: ${JSON.stringify(versions)}; ${changed}/${pages} pages, ${refs} references`)
  if (!changed) throw new Error("version-assets: no HTML references rewritten")
}

if (process.argv[1] && import.meta.url === new URL(`file://${process.argv[1]}`).href) await main()
