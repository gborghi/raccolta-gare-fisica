import test from "node:test"
import assert from "node:assert/strict"
import { rewrite } from "./version-assets.mjs"

const v = { "index.css": "aaa", "prescript.js": "bbb", "postscript.js": "ccc" }

test("rewrites relative, nested and absolute references", () => {
  const html =
    '<link href="../index.css" rel="stylesheet"/><script src="../prescript.js"></script><script src="./postscript.js" type="module"></script><script src="/postscript.js"></script>'
  const { out, n } = rewrite(html, v)
  assert.equal(n, 4)
  assert.match(out, /href="\.\.\/index\.css\?v=aaa"/)
  assert.match(out, /src="\.\.\/prescript\.js\?v=bbb"/)
  assert.match(out, /src="\.\/postscript\.js\?v=ccc"/)
  assert.match(out, /src="\/postscript\.js\?v=ccc"/)
})

test("is idempotent and replaces an old version", () => {
  const once = rewrite('<script src="../postscript.js?v=old1"></script>', v).out
  assert.equal(once, '<script src="../postscript.js?v=ccc"></script>')
  assert.equal(rewrite(once, v).out, once)
})

test("leaves other files alone", () => {
  const html = '<script src="../static/other-postscript.js"></script><link href="x/index.css.map">'
  assert.equal(rewrite(html, v).n, 0)
})
