// Post-build: old URLs of prova pages removed or renamed by scripts/site-cleanup.json
// ("redirects": old slug -> new slug) keep working. For each one this writes
// public/<old>.html: canonical + noindex + meta refresh, plus a tiny script that keeps
// the #qNN fragment (a meta refresh drops it). Relative URLs, so the same file works on
// GitHub Pages (/raccolta-gare-fisica/...) and on the Cloudflare mirror (/...).
// Fails the build if the target page is missing; never overwrites a real page.
import fs from "node:fs"
import path from "node:path"

const PUB = process.env.QUARTZ_OUT || process.env.RGF_PUBLIC || "public"
const cfg = JSON.parse(fs.readFileSync(new URL("./site-cleanup.json", import.meta.url), "utf8"))
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;")
let n = 0
for (const [from, to] of Object.entries(cfg.redirects || {})) {
  const a = from.normalize("NFC"), b = to.normalize("NFC")
  const target = path.join(PUB, b + ".html")
  if (!fs.existsSync(target)) throw new Error(`[redirects] ${a} -> ${b}: pagina di destinazione mancante`)
  const out = path.join(PUB, a + ".html")
  if (fs.existsSync(out) && !fs.readFileSync(out, "utf8").includes("data-prova-redirect"))
    throw new Error(`[redirects] ${a}.html è una pagina vera, non la sovrascrivo`)
  // same folder (prove/) -> the relative URL is just the file name
  const rel = path.posix.relative(path.posix.dirname(a), b)
  const href = encodeURI(rel)
  fs.mkdirSync(path.dirname(out), { recursive: true })
  fs.writeFileSync(
    out,
    `<!DOCTYPE html>
<html lang="it">
<head>
<meta charset="utf-8">
<title>${esc(b)}</title>
<link rel="canonical" href="${esc(href)}">
<meta name="robots" content="noindex">
<script data-prova-redirect>location.replace(${JSON.stringify(href)}+location.hash)</script>
<meta http-equiv="refresh" content="0; url=${esc(href)}">
</head>
<body><p>Questa prova si trova ora qui: <a href="${esc(href)}">${esc(b)}</a>.</p></body>
</html>
`,
  )
  n++
}
console.log(`[redirects] ${n} pagine di reindirizzamento`)
