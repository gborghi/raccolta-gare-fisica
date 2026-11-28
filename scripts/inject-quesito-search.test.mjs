import test from "node:test"
import assert from "node:assert/strict"
import { parseGara, parsePage, textOf, slugOf } from "./inject-quesito-search.mjs"

const GARA = `---
title: Canada 1996 Locale Quiz
tags:
  - kg/prova
  - paese/Canada
---
<div class="atom-reader" data-prova="1996e"></div>

<span class="atom-split" id="q01" data-atom="q01" data-title="Canada 1996 Locale Quiz — Quesito 1" data-tags="kg/prova,object/spring"></span>
<div class="qlang-switch" data-default="en"></div>

A toy for firing a ball vertically uses a spring.

**Topic:** [[Conservation of Energy]]

<details class="q-answer">
<summary>Show answer</summary>

**SECRETANSWER**

</details>

<div class="qlang-split" data-lang="it"></div>

Un giocattolo per lanciare una palla usa una molla.

**Risposta:** LEAKEDLETTER

<span class="atom-split" id="risposte" data-atom="risposte" data-title="Canada 1996 — Risposte"></span>

| Problem | Risposta |
| 1 | KEYTABLEANSWER |
`

test("slugOf keeps folders, normalizes file name", () => {
  assert.equal(slugOf("prove/1996e.md"), "prove/1996e")
  assert.equal(slugOf("methods/Foo Bar-(metodo).md"), "methods/foo-bar-(metodo)")
})

test("atoms: one per quesito, every language, own title and tags", () => {
  const { page, atoms } = parseGara("prove/1996e.md", GARA)
  assert.equal(page.slug, "prove/1996e")
  assert.equal(page.title, "Canada 1996 Locale Quiz")
  assert.equal(atoms.length, 2)
  const q1 = atoms[0]
  assert.equal(q1.slug, "prove/1996e#q01")
  assert.equal(q1.title, "Canada 1996 Locale Quiz — Quesito 1")
  assert.match(q1.content, /firing a ball/)
  assert.match(q1.content, /palla usa una molla/)
  assert.ok(q1.tags.includes("object/spring") && q1.tags.includes("paese/Canada"))
})

test("answers never reach the index", () => {
  const { atoms } = parseGara("prove/1996e.md", GARA)
  const all = atoms.map((a) => a.content).join(" ")
  assert.doesNotMatch(all, /SECRETANSWER|LEAKEDLETTER|KEYTABLEANSWER/)
  assert.equal(atoms[1].content, "") // #risposte: title only
  assert.doesNotMatch(textOf(GARA), /SECRETANSWER|LEAKEDLETTER/)
})

test("concept page keeps tags and body", () => {
  const p = parsePage("topics/astrophysics.md", "---\ntitle: Astrophysics\ntipo: topic\nconcept_id: topic_astrophysics\n---\nStelle e galassie")
  assert.equal(p.slug, "topics/astrophysics")
  assert.ok(p.tags.includes("topic_astrophysics"))
  assert.match(p.content, /Stelle e galassie/)
})
