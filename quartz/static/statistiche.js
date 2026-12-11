/* Pagina /statistiche. Stesso file sui due siti. I numeri stanno in static/statistiche.json,
   generato da scripts/build-statistiche.py. Nessun CDN. */
(function () {
  var ROOT_ID = "statistiche"

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]
    })
  }

  function prefixOf() {
    var bp = document.body && document.body.dataset ? document.body.dataset.basepath : undefined
    if (bp !== undefined) return bp.replace(/\/$/, "") + "/"
    var slug = (document.body && document.body.dataset && document.body.dataset.slug) || ""
    return "../".repeat((slug.match(/\//g) || []).length)
  }

  function css() {
    if (document.getElementById("st-css")) return
    var el = document.createElement("style")
    el.id = "st-css"
    el.textContent = [
      "#statistiche,.st,.st-grid,.st-card,.st-split,.st-scroll,.st-cloud,.st-filters,.st-barwrap,.st-lead,.st-svg,.st-legend,.st-detail{width:100%;max-width:100%;min-width:0;box-sizing:border-box}",
      "#statistiche{container-type:inline-size}",
      ".st{color:var(--darkgray);font-size:1rem;line-height:1.45}",
      ".st-lead{color:var(--gray)}",
      ".st-filters{display:flex;flex-wrap:wrap;gap:.6rem .8rem;align-items:flex-end;margin:1rem 0 1.2rem;padding:.8rem;background:var(--light);border:1px solid var(--lightgray);border-radius:8px}",
      ".st-filters label{display:flex;flex-direction:column;gap:.2rem;font-size:.82rem;color:var(--gray);flex:1 1 auto;min-width:0;max-width:100%}",
      ".st-filters select,.st-filters input{font:inherit;color:var(--darkgray);background:var(--light);border:1px solid var(--lightgray);border-radius:6px;padding:.35rem .5rem;width:100%;max-width:100%;min-width:0;box-sizing:border-box}",
      ".st-filters button{font:inherit;padding:.4rem .8rem;border-radius:6px;border:1px solid var(--lightgray);background:transparent;color:var(--darkgray);cursor:pointer}",
      ".st-count{margin:0;align-self:center;font-variant-numeric:tabular-nums}",
      ".st-grid{display:grid;grid-template-columns:minmax(0,1fr);gap:1rem}",
      ".st-grid>*,.st-split>*{min-width:0;max-width:100%}",
      ".st-split{display:grid;grid-template-columns:minmax(0,1fr);gap:1rem;align-items:start}",
      "@container (min-width:40rem){.st-split{grid-template-columns:minmax(0,1.1fr) minmax(0,.9fr)}}",
      ".st-card{border:1px solid var(--lightgray);border-radius:8px;padding:.9rem 1rem;background:transparent;transition:opacity .15s ease;overflow:hidden}",
      ".st-card h2{font-size:1.15rem;margin:.1rem 0 .4rem;font-weight:650;max-width:100%}",
      ".st-card p{margin:.3rem 0 .6rem;color:var(--gray);max-width:100%;overflow-wrap:anywhere}",
      ".st-cloud{display:flex;flex-wrap:wrap;gap:.35rem .6rem;align-items:baseline}",
      ".st-cloud span{line-height:1.15;color:var(--darkgray);max-width:100%;min-width:0;overflow-wrap:anywhere}",
      ".st ol{margin:.2rem 0;padding-left:1.3rem;max-width:100%}",
      ".st li{margin:.15rem 0;overflow-wrap:anywhere}",
      ".st table{border-collapse:collapse;width:100%;max-width:100%;font-size:.88rem;font-variant-numeric:tabular-nums;table-layout:fixed}",
      ".st th,.st td{border-bottom:1px solid var(--lightgray);padding:.28rem .4rem;text-align:right;white-space:normal;overflow-wrap:anywhere}",
      ".st th:first-child,.st td:first-child{text-align:left;position:sticky;left:0;background:var(--light)}",
      ".st-scroll{overflow:hidden}",
      ".st-heat{overflow-x:auto;overflow-y:hidden;max-width:100%;min-width:0}",
      ".st-heat table{width:100%;max-width:100%;table-layout:fixed}",
      ".st-heat th,.st-heat td{white-space:normal;overflow-wrap:anywhere}",
      ".st-barwrap{display:flex;align-items:center;gap:.45rem}",
      ".st-track{flex:1 1 auto;min-width:0;max-width:100%;height:.55rem;background:var(--lightgray);border-radius:3px;overflow:hidden}",
      ".st-bar{height:100%;background:var(--secondary);border-radius:3px;min-width:2px;max-width:100%}",
      ".st-barwrap>span{flex:0 1 auto;min-width:0;max-width:55%;overflow-wrap:anywhere}",
      ".st-svg{height:auto;display:block}",
      "canvas.st-canvas{display:block;height:auto}",
      ".st-svg text{fill:var(--darkgray);font-size:11px}",
      ".st-dot{cursor:pointer}",
      ".st-detail{margin-top:.6rem;padding:.5rem .6rem;border-left:3px solid var(--secondary)}",
      ".st-legend{display:flex;flex-wrap:wrap;gap:.35rem .7rem;font-size:.82rem;margin:.4rem 0}",
      ".st-sw{display:inline-block;width:.7rem;height:.7rem;border-radius:50%;margin-right:.25rem;vertical-align:-1px}",
      ".st-toggle{display:flex;flex-wrap:wrap;gap:.4rem;margin:.3rem 0 .6rem;max-width:100%}",
      ".st-toggle button[aria-pressed=true]{background:var(--secondary);color:var(--light);border-color:var(--secondary)}",
      ".st-zero{color:var(--gray)}",
    ].join("")
    document.head.appendChild(el)
  }

  function fitDrawings(root) {
    if (!root) return
    root.querySelectorAll("svg.st-svg, canvas").forEach(function (el) {
      var parent = el.parentElement
      var pw = parent ? parent.clientWidth : root.clientWidth
      if (!pw) return
      el.setAttribute("width", String(pw))
      el.style.width = "100%"
      el.style.maxWidth = "100%"
    })
  }

  function watchFit(root) {
    if (!root || root.dataset.fit) return
    root.dataset.fit = "1"
    if (typeof ResizeObserver === "function") {
      new ResizeObserver(function () { fitDrawings(root) }).observe(root)
    } else {
      window.addEventListener("resize", function () { fitDrawings(document.getElementById(ROOT_ID)) })
    }
  }

  function readQuery() {
    var q = new URLSearchParams(location.search)
    return {
      paese: q.get("paese") || "",
      gara: (q.get("gara") || "").trim(),
      da: q.get("da") || "",
      a: q.get("a") || "",
    }
  }

  function writeQuery(f) {
    var q = new URLSearchParams()
    if (f.paese) q.set("paese", f.paese)
    if (f.gara) q.set("gara", f.gara)
    if (f.da) q.set("da", f.da)
    if (f.a) q.set("a", f.a)
    var s = q.toString()
    history.replaceState(null, "", s ? "?" + s : location.pathname)
  }

  function sumMap(maps) {
    var out = {}
    for (var i = 0; i < maps.length; i++) {
      var m = maps[i] || {}
      for (var k in m) out[k] = (out[k] || 0) + m[k]
    }
    return out
  }

  function selectedSlices(g, f) {
    var da = f.da ? +f.da : null
    var a = f.a ? +f.a : null
    var gara = f.gara.toLowerCase()
    if (gara) {
      var blob = (g.name + " " + g.id + " " + (g.serie || "")).toLowerCase()
      if (blob.indexOf(gara) < 0) return []
    }
    if (f.paese && g.country !== f.paese) return []
    return g.slices.filter(function (sl) {
      if (da == null && a == null) return true
      if (sl.y == null) return false
      if (da != null && sl.y < da) return false
      if (a != null && sl.y > a) return false
      return true
    })
  }

  function aggGara(g, slices) {
    var n = 0
    var t = [], m = [], s = [], c = []
    var years = []
    for (var i = 0; i < slices.length; i++) {
      n += slices[i].n
      t.push(slices[i].t)
      m.push(slices[i].m)
      s.push(slices[i].s)
      c.push(slices[i].c)
      if (slices[i].y != null) years.push(slices[i].y)
    }
    return {
      id: g.id,
      name: g.name,
      href: g.href,
      country: g.country,
      n: n,
      y0: years.length ? Math.min.apply(null, years) : null,
      y1: years.length ? Math.max.apply(null, years) : null,
      t: sumMap(t),
      m: sumMap(m),
      s: sumMap(s),
      c: sumMap(c),
    }
  }

  function label(data, id) {
    return (data.labels && data.labels[id]) || id
  }

  function sortedCounts(map) {
    var arr = []
    for (var k in map) arr.push([k, map[k]])
    arr.sort(function (a, b) { return b[1] - a[1] || String(a[0]).localeCompare(String(b[0]), "it") })
    return arr
  }

  function allCountries(data) {
    var counts = {}
    for (var i = 0; i < data.gare.length; i++) {
      var g = data.gare[i]
      var n = 0
      for (var j = 0; j < g.slices.length; j++) n += g.slices[j].n
      if (g.country) counts[g.country] = (counts[g.country] || 0) + n
    }
    return Object.keys(counts).sort(function (a, b) {
      return counts[b] - counts[a] || a.localeCompare(b, "it")
    }).map(function (c) { return [c, counts[c]] })
  }

  function colorOf(name, index, dark) {
    if (!name) return dark ? "#9aa" : "#667"
    if (name === "internazionale") return dark ? "#d8b877" : "#8a6a2f"
    var hues = [208, 152, 28, 342, 262, 88, 174, 12, 230, 128, 300, 48, 190, 70, 320]
    var h = hues[index % hues.length]
    return "hsl(" + h + " " + (dark ? "46%" : "42%") + " " + (dark ? "64%" : "34%") + ")"
  }

  function project(vec, pca) {
    var x = 0, y = 0
    var mean = pca.mean
    var L0 = pca.loadings[0]
    var L1 = pca.loadings[1]
    for (var j = 0; j < vec.length; j++) {
      var c = vec[j] - mean[j]
      x += c * L0[j]
      y += c * L1[j]
    }
    return { x: x, y: y }
  }

  function vecOf(counts, features, n) {
    var v = new Array(features.length)
    for (var j = 0; j < features.length; j++) v[j] = n ? (counts[features[j]] || 0) / n : 0
    return v
  }

  function mergeCounts(g) {
    var out = {}
    function add(m) { for (var k in m) out[k] = (out[k] || 0) + m[k] }
    add(g.t); add(g.m); add(g.s); add(g.c)
    return out
  }

  function topKeys(map, k) {
    return sortedCounts(map).slice(0, k)
  }

  function aggregate(data, f) {
    var rows = []
    for (var i = 0; i < data.gare.length; i++) {
      var sl = selectedSlices(data.gare[i], f)
      if (!sl.length) continue
      var ag = aggGara(data.gare[i], sl)
      if (ag.n > 0) rows.push(ag)
    }
    var nQ = 0
    var topic = {}
    var byCountry = {}
    for (var r = 0; r < rows.length; r++) {
      var g = rows[r]
      nQ += g.n
      for (var k in g.t) topic[k] = (topic[k] || 0) + g.t[k]
      var ck = g.country || ""
      if (!byCountry[ck]) byCountry[ck] = { t: {}, s: {}, n: 0 }
      for (var tk in g.t) byCountry[ck].t[tk] = (byCountry[ck].t[tk] || 0) + g.t[tk]
      for (var sk in g.s) byCountry[ck].s[sk] = (byCountry[ck].s[sk] || 0) + g.s[sk]
      byCountry[ck].n += g.n
    }
    return { rows: rows, nQ: nQ, topic: topic, byCountry: byCountry }
  }

  function render(data) {
    var root = document.getElementById(ROOT_ID)
    if (!root) return
    css()
    var prefix = prefixOf()
    var dark = document.documentElement.getAttribute("saved-theme") === "dark"
    var f = readQuery()
    var rows = []
    for (var i = 0; i < data.gare.length; i++) {
      var sl = selectedSlices(data.gare[i], f)
      if (!sl.length) continue
      var ag = aggGara(data.gare[i], sl)
      if (ag.n > 0) rows.push(ag)
    }
    var nQ = 0
    var topic = {}, method = {}, skill = {}, cluster = {}
    var byCountry = {}
    var nCountry = {}
    var first = {}
    for (var r = 0; r < rows.length; r++) {
      var g = rows[r]
      nQ += g.n
      function acc(dst, src) { for (var k in src) dst[k] = (dst[k] || 0) + src[k] }
      acc(topic, g.t); acc(method, g.m); acc(skill, g.s); acc(cluster, g.c)
      var ck = g.country || ""
      if (!byCountry[ck]) { byCountry[ck] = { t: {}, s: {}, n: 0 } }
      acc(byCountry[ck].t, g.t)
      acc(byCountry[ck].s, g.s)
      byCountry[ck].n += g.n
      nCountry[ck] = (nCountry[ck] || 0) + g.n
      if (g.y0 != null) {
        for (var tk in g.t) {
          if (first[tk] == null || g.y0 < first[tk]) first[tk] = g.y0
        }
      }
    }

    var countries = Object.keys(nCountry).filter(function (c) { return c }).sort(function (a, b) {
      return nCountry[b] - nCountry[a] || a.localeCompare(b, "it")
    })
    var colorIndex = {}
    countries.forEach(function (c, i) { colorIndex[c] = i })

    var years = []
    for (var k in first) years.push(first[k])
    var yMin = years.length ? Math.min.apply(null, years) : 0
    var yMax = years.length ? Math.max.apply(null, years) : 0

    var filtered = !!(f.paese || f.gara || f.da || f.a)
    var cap = data.captions || {}

    var html = []
    html.push('<div class="st">')
    html.push('<p class="st-lead">' + esc(cap.lead || "") + "</p>")
    html.push('<form class="st-filters" id="st-form">')
    html.push('<label>Paese<select name="paese"><option value="">Tutti</option>')
    allCountries(data).forEach(function (pair) {
      var c = pair[0]
      var name = c === "internazionale" ? "Gare internazionali" : c
      html.push('<option value="' + esc(c) + '"' + (f.paese === c ? " selected" : "") + ">" + esc(name) + " (" + pair[1] + ")</option>")
    })
    html.push("</select></label>")
    html.push('<label>Gara<input name="gara" type="search" value="' + esc(f.gara) + '" placeholder="Nome o sigla" autocomplete="off"></label>')
    html.push('<label>Dal<input name="da" type="number" inputmode="numeric" min="1950" max="2035" value="' + esc(f.da) + '"></label>')
    html.push('<label>Al<input name="a" type="number" inputmode="numeric" min="1950" max="2035" value="' + esc(f.a) + '"></label>')
    html.push('<button type="reset">Azzera</button>')
    html.push('<p class="st-count">' + nQ + " quesiti, " + rows.length + " gare</p>")
    html.push("</form>")

    if (!rows.length) {
      html.push('<p class="st-card">Nessun quesito con questo filtro.</p></div>')
      root.innerHTML = html.join("")
      bind(root, data)
      return
    }

    html.push('<div class="st-grid">')

    // 1 prima comparsa
    html.push('<section class="st-card"><h2>Prima comparsa degli argomenti</h2>')
    html.push("<p>" + esc(cap.prima || "") + "</p>")
    html.push(timelineSvg(first, yMin, yMax, data))
    html.push("<ol>")
    sortedCounts(first).sort(function (a, b) { return a[1] - b[1] || String(a[0]).localeCompare(b[0], "it") }).forEach(function (pair) {
      html.push("<li>" + esc(label(data, pair[0])) + ", " + pair[1] + "</li>")
    })
    html.push("</ol></section>")

    // 2 nuvola + classifica
    var topicRank = sortedCounts(topic)
    html.push('<section class="st-card"><h2>Argomenti, per frequenza</h2>')
    html.push("<p>" + esc(cap.nuvola || "") + "</p>")
    html.push('<div class="st-split"><div class="st-cloud">')
    var maxT = topicRank.length ? topicRank[0][1] : 1
    topicRank.forEach(function (pair) {
      var size = 0.85 + 1.6 * Math.sqrt(pair[1] / maxT)
      html.push('<span style="font-size:' + size.toFixed(2) + 'rem">' + esc(label(data, pair[0])) + "</span>")
    })
    html.push("</div><ol>")
    topicRank.forEach(function (pair, i) {
      html.push("<li>" + esc(label(data, pair[0])) + ", " + pair[1] + "</li>")
    })
    html.push("</ol></div></section>")

    // 3 metodi
    html.push('<section class="st-card"><h2>Metodi principali</h2>')
    html.push("<p>" + esc(cap.metodi || "") + "</p>")
    html.push('<label>Nome del metodo <input id="st-metodo" type="search" placeholder="Filtra l\'elenco"></label>')
    html.push('<div id="st-metodi"></div></section>')

    // 4 abilità per paese
    html.push('<section class="st-card"><h2>Abilità per paese</h2>')
    html.push("<p>" + esc(cap.abilita || "") + "</p>")
    html.push(skillTable(byCountry, countries, skill, data))
    html.push("</section>")

    // 5 PCA
    html.push('<section class="st-card"><h2>Componenti principali</h2>')
    html.push('<div class="st-toggle">')
    html.push('<button type="button" id="st-mode-gare" aria-pressed="true">Gare</button>')
    html.push('<button type="button" id="st-mode-paesi" aria-pressed="false">Paesi</button>')
    html.push("</div>")
    html.push('<p id="st-pca-cap"></p>')
    html.push('<p id="st-pca-read"></p>')
    html.push('<div class="st-legend" id="st-legend"></div>')
    html.push('<svg class="st-svg" id="st-pca" viewBox="0 0 640 420" role="img" aria-label="Piano delle prime due componenti"></svg>')
    html.push('<div class="st-scroll" id="st-load"></div>')
    html.push('<div class="st-detail" id="st-detail">Passa su un punto, o selezionalo. Il nome, l\'anno, il paese e gli argomenti in cima restano scritti qui.</div>')
    html.push("</section>")

    // 6 impronta
    html.push('<section class="st-card"><h2>Impronta del paese</h2>')
    html.push("<p>" + esc(cap.impronta || "") + "</p>")
    html.push('<label>Paese <select id="st-impronta">')
    countries.forEach(function (c) {
      var name = c === "internazionale" ? "Gare internazionali" : c
      html.push('<option value="' + esc(c) + '">' + esc(name) + "</option>")
    })
    html.push("</select></label>")
    html.push('<div class="st-scroll" id="st-lift"></div></section>')

    // 7 heatmap
    html.push('<section class="st-card"><h2>Paesi e argomenti</h2>')
    html.push("<p>" + esc(cap.heatmap || "") + "</p>")
    html.push('<div class="st-scroll st-heat">' + heatmap(byCountry, countries, topicRank.slice(0, 14), data) + "</div></section>")

    // 8 cluster
    html.push('<section class="st-card"><h2>Cluster</h2>')
    html.push("<p>" + esc(cap.cluster || "") + "</p>")
    html.push(bars(sortedCounts(cluster), data, nQ))
    html.push("</section>")

    html.push("</div></div>")
    root.innerHTML = html.join("")
    bind(root, data)
    drawMethods(data, method)
    drawPca(data, rows, countries, colorIndex, dark, filtered, "gare")
    var wide = aggregate(data, { paese: "", gara: f.gara, da: f.da, a: f.a })
    var wideCountries = Object.keys(wide.byCountry).filter(function (c) { return c })
    var sel = document.getElementById("st-impronta")
    if (sel) {
      sel.innerHTML = wideCountries.map(function (c) {
        var name = c === "internazionale" ? "Gare internazionali" : c
        return '<option value="' + esc(c) + '"' + ((f.paese || wideCountries[0]) === c ? " selected" : "") + ">" + esc(name) + "</option>"
      }).join("")
    }
    drawLift(data, wide.byCountry, wide.topic, wide.nQ, f.paese || wideCountries[0] || "")
    var garaInput = document.querySelector('#st-form input[name="gara"]')
    if (garaInput && window.__stFocusGara) {
      garaInput.focus()
      var n = garaInput.value.length
      garaInput.setSelectionRange(n, n)
    }
    window.__stFocusGara = false
    fitDrawings(root)
    watchFit(root)
  }

  function timelineSvg(first, yMin, yMax, data) {
    var items = []
    for (var k in first) items.push([k, first[k]])
    items.sort(function (a, b) { return a[1] - b[1] || label(data, a[0]).localeCompare(label(data, b[0]), "it") })
    if (!items.length) return "<p>Nessun argomento con un anno.</p>"
    var span = Math.max(1, yMax - yMin)
    var w = 640, h = 28 + items.length * 22
    var parts = ['<svg class="st-svg" viewBox="0 0 ' + w + " " + h + '" role="img" aria-label="Prima comparsa degli argomenti">']
    parts.push('<line x1="150" y1="16" x2="620" y2="16" stroke="var(--lightgray)"/>')
    parts.push('<text x="150" y="12">' + yMin + '</text><text x="620" y="12" text-anchor="end">' + yMax + '</text>')
    items.forEach(function (pair, i) {
      var y = 32 + i * 22
      var x = 150 + ((pair[1] - yMin) / span) * 470
      parts.push('<text x="4" y="' + (y + 4) + '">' + esc(label(data, pair[0])) + "</text>")
      parts.push('<circle cx="' + x.toFixed(1) + '" cy="' + y + '" r="4.5" fill="var(--secondary)"/>')
      parts.push('<text x="' + (x + 8).toFixed(1) + '" y="' + (y + 4) + '">' + pair[1] + "</text>")
    })
    parts.push("</svg>")
    return '<div class="st-scroll">' + parts.join("") + "</div>"
  }

  function bars(pairs, data, nQ) {
    if (!pairs.length) return "<p>Nessun cluster nel filtro.</p>"
    var max = pairs[0][1] || 1
    var html = []
    pairs.forEach(function (pair) {
      var w = Math.max(2, (100 * pair[1]) / max)
      html.push('<div class="st-barwrap"><div class="st-track"><div class="st-bar" style="width:' + w.toFixed(1) + '%"></div></div><span>' + esc(label(data, pair[0])) + ", " + pair[1] + "</span></div>")
    })
    return html.join("")
  }

  function skillTable(byCountry, countries, skill, data) {
    var skills = sortedCounts(skill).slice(0, 8)
    if (!skills.length) return "<p>Nessuna abilità nel filtro.</p>"
    var html = ['<div class="st-scroll"><table><thead><tr><th>Paese</th>']
    skills.forEach(function (p) { html.push("<th>" + esc(label(data, p[0])) + "</th>") })
    html.push("</tr></thead><tbody>")
    countries.forEach(function (c) {
      var name = c === "internazionale" ? "Gare internazionali" : c
      var n = byCountry[c].n || 1
      html.push("<tr><td>" + esc(name) + " (" + byCountry[c].n + ")</td>")
      skills.forEach(function (p) {
        var cnt = byCountry[c].s[p[0]] || 0
        var pct = ((100 * cnt) / n).toFixed(0)
        html.push("<td>" + (cnt ? cnt + " · " + pct + "%" : '<span class="st-zero">0</span>') + "</td>")
      })
      html.push("</tr>")
    })
    html.push("</tbody></table></div>")
    return html.join("")
  }

  function heatmap(byCountry, countries, topicRank, data) {
    if (!topicRank.length) return "<p>Nessun argomento nel filtro.</p>"
    var html = ["<table><thead><tr><th>Paese</th>"]
    topicRank.forEach(function (p) { html.push("<th>" + esc(label(data, p[0])) + "</th>") })
    html.push("</tr></thead><tbody>")
    countries.forEach(function (c) {
      var name = c === "internazionale" ? "Gare internazionali" : c
      html.push("<tr><td>" + esc(name) + "</td>")
      topicRank.forEach(function (p) {
        var cnt = (byCountry[c].t && byCountry[c].t[p[0]]) || 0
        html.push("<td>" + (cnt ? cnt : '<span class="st-zero">0</span>') + "</td>")
      })
      html.push("</tr>")
    })
    html.push("</tbody></table>")
    return html.join("")
  }

  function drawMethods(data, method) {
    var box = document.getElementById("st-metodi")
    var input = document.getElementById("st-metodo")
    if (!box) return
    function paint() {
      var q = (input && input.value || "").trim().toLowerCase()
      var pairs = sortedCounts(method).filter(function (p) {
        return !q || label(data, p[0]).toLowerCase().indexOf(q) >= 0
      })
      if (!pairs.length) { box.innerHTML = "<p>Nessun metodo con questo nome.</p>"; return }
      var max = pairs[0][1]
      box.innerHTML = pairs.slice(0, 24).map(function (p) {
        var w = Math.max(2, (100 * p[1]) / max)
        return '<div class="st-barwrap"><div class="st-track"><div class="st-bar" style="width:' + w.toFixed(1) + '%"></div></div><span>' + esc(label(data, p[0])) + ", " + p[1] + "</span></div>"
      }).join("")
    }
    if (input) input.addEventListener("input", paint)
    paint()
  }

  function fmtPct(x) {
    return (x * 100).toFixed(1).replace(".", ",") + "%"
  }

  function drawPca(data, rows, countries, colorIndex, dark, filtered, mode) {
    var svg = document.getElementById("st-pca")
    var cap = document.getElementById("st-pca-cap")
    var read = document.getElementById("st-pca-read")
    var load = document.getElementById("st-load")
    var legend = document.getElementById("st-legend")
    var detail = document.getElementById("st-detail")
    if (!svg || !data.pca) return
    var pack = mode === "paesi" ? data.pca.paesi : data.pca.gare
    var features = pack.features
    var points = []
    if (mode === "gare") {
      rows.forEach(function (g) {
        var counts = mergeCounts(g)
        var v = vecOf(counts, features, g.n)
        var p = project(v, pack)
        points.push({ id: g.id, name: g.name, href: g.href, country: g.country, y0: g.y0, y1: g.y1, n: g.n, t: g.t, x: p.x, y: p.y, kind: "gara" })
      })
    } else {
      var buckets = {}
      rows.forEach(function (g) {
        var c = g.country || ""
        if (!c) return
        if (!buckets[c]) buckets[c] = { n: 0, maps: [] }
        buckets[c].n += g.n
        buckets[c].maps.push(mergeCounts(g))
      })
      Object.keys(buckets).forEach(function (c) {
        var counts = sumMap(buckets[c].maps)
        var v = vecOf(counts, features, buckets[c].n)
        var p = project(v, pack)
        points.push({ id: c, name: c === "internazionale" ? "Gare internazionali" : c, country: c, n: buckets[c].n, t: {}, x: p.x, y: p.y, kind: "paese" })
      })
    }
    var xs = points.map(function (p) { return p.x })
    var ys = points.map(function (p) { return p.y })
    var minX = Math.min.apply(null, xs.concat([0]))
    var maxX = Math.max.apply(null, xs.concat([0]))
    var minY = Math.min.apply(null, ys.concat([0]))
    var maxY = Math.max.apply(null, ys.concat([0]))
    var pad = 36
    function X(x) { return pad + ((x - minX) / (maxX - minX || 1)) * (640 - 2 * pad) }
    function Y(y) { return 420 - pad - ((y - minY) / (maxY - minY || 1)) * (420 - 2 * pad) }
    var bits = []
    bits.push('<line x1="' + X(minX) + '" y1="' + Y(0) + '" x2="' + X(maxX) + '" y2="' + Y(0) + '" stroke="var(--lightgray)"/>')
    bits.push('<line x1="' + X(0) + '" y1="' + Y(minY) + '" x2="' + X(0) + '" y2="' + Y(maxY) + '" stroke="var(--lightgray)"/>')
    bits.push('<text x="' + (X(maxX) - 4) + '" y="' + (Y(0) - 6) + '" text-anchor="end">PC1 ' + fmtPct(pack.explained[0]) + "</text>")
    bits.push('<text x="' + (X(0) + 6) + '" y="22">PC2 ' + fmtPct(pack.explained[1]) + "</text>")
    points.forEach(function (p, i) {
      var col = colorOf(p.country, colorIndex[p.country] || 0, dark)
      bits.push('<circle class="st-dot" data-i="' + i + '" cx="' + X(p.x).toFixed(1) + '" cy="' + Y(p.y).toFixed(1) + '" r="5" fill="' + col + '" stroke="var(--darkgray)" stroke-width="0.4"><title>' + esc(p.name) + "</title></circle>")
    })
    svg.innerHTML = bits.join("")
    var base = (data.captions && data.captions.pca) || ""
    if (filtered) {
      base += " Gli assi restano quelli di tutta la raccolta. I punti sono solo il filtro."
    }
    if (pack.sum2 < 0.4 && base.indexOf("maggior parte") < 0) {
      base += " Due assi lasciano fuori la maggior parte della varianza."
    }
    cap.textContent = base
    read.textContent = (data.captions && data.captions.pca_lettura) || ""
    legend.innerHTML = countries.slice(0, 16).map(function (c) {
      var name = c === "internazionale" ? "Gare internazionali" : c
      return '<span><i class="st-sw" style="background:' + colorOf(c, colorIndex[c], dark) + '"></i>' + esc(name) + "</span>"
    }).join("")
    var loadingRows = (pack.assi || []).map(function (asse) {
      var cells = (asse.loading || []).slice(0, 6).map(function (it) {
        return "<li>" + esc(label(data, it.id)) + ", " + (it.v > 0 ? "+" : "") + it.v.toFixed(2) + "</li>"
      }).join("")
      return "<div><strong>" + asse.asse.toUpperCase() + " " + fmtPct(asse.varianza) + "</strong><ol>" + cells + "</ol></div>"
    }).join("")
    load.innerHTML = '<div class="st-split">' + loadingRows + "</div>"

    function show(p) {
      if (!p) return
      var tops = topKeys(p.t || {}, 4).map(function (pair) { return label(data, pair[0]) + " (" + pair[1] + ")" }).join(", ")
      var year = p.y0 == null ? "anno non indicato" : (p.y1 && p.y1 !== p.y0 ? p.y0 + "-" + p.y1 : String(p.y0))
      var paese = !p.country ? "paese non indicato" : (p.country === "internazionale" ? "gara internazionale" : p.country)
      var extra = ""
      if (p.kind === "gara") {
        var near = nearest(p, points).map(function (n) { return esc(n.name) }).join(", ")
        extra = near ? "<br>Gare vicine: " + near + "." : ""
      }
      detail.innerHTML = "<strong>" + esc(p.name) + "</strong><br>" + esc(year) + ", " + esc(paese) + ", " + p.n + " quesiti." +
        (tops ? "<br>Argomenti in cima: " + esc(tops) + "." : "") + extra
    }
    function nearest(p, all) {
      var self = rows.filter(function (g) { return g.id === p.id })[0]
      if (!self) return []
      var a = mergeCounts(self)
      var scored = []
      rows.forEach(function (g) {
        if (g.id === p.id) return
        var b = mergeCounts(g)
        var dot = 0, na = 0, nb = 0
        var keys = {}
        for (var k in a) keys[k] = 1
        for (var k2 in b) keys[k2] = 1
        for (var k3 in keys) {
          var va = (a[k3] || 0) / self.n
          var vb = (b[k3] || 0) / g.n
          dot += va * vb
          na += va * va
          nb += vb * vb
        }
        var den = Math.sqrt(na) * Math.sqrt(nb)
        scored.push({ name: g.name, s: den ? dot / den : 0 })
      })
      scored.sort(function (u, v) { return v.s - u.s })
      return scored.slice(0, 5)
    }
    svg.querySelectorAll(".st-dot").forEach(function (dot) {
      var p = points[+dot.getAttribute("data-i")]
      dot.addEventListener("mouseenter", function () { show(p) })
      dot.addEventListener("focus", function () { show(p) })
      dot.addEventListener("click", function () {
        show(p)
        if (p.kind === "gara" && p.href) location.href = prefixOf() + p.href
        if (p.kind === "paese") {
          var q = readQuery()
          q.paese = p.country
          writeQuery(q)
          render(data)
        }
      })
    })
    window.__stPoints = points
    fitDrawings(document.getElementById(ROOT_ID))
  }

  function drawLift(data, byCountry, topic, nQ, which) {
    var box = document.getElementById("st-lift")
    var sel = document.getElementById("st-impronta")
    if (!box) return
    if (sel && which) sel.value = which
    function paint() {
      var c = sel ? sel.value : which
      var block = byCountry[c]
      if (!block) { box.innerHTML = "<p>Nessun quesito per questo paese.</p>"; return }
      var nRest = nQ - block.n
      var rows = sortedCounts(topic).map(function (pair) {
        var cnt = block.t[pair[0]] || 0
        var share = block.n ? cnt / block.n : 0
        var rest = pair[1] - cnt
        var base = nRest ? rest / nRest : 0
        var lift = base ? share / base : null
        return { id: pair[0], cnt: cnt, share: share, lift: lift }
      })
      rows.sort(function (a, b) { return (b.lift || 0) - (a.lift || 0) })
      var name = c === "internazionale" ? "le gare internazionali" : c
      var html = ["<p>Confronto di " + esc(name) + " (" + block.n + " quesiti) con gli altri " + nRest + ".</p><table><thead><tr><th>Argomento</th><th>Conteggio</th><th>Quota</th><th>Lift</th></tr></thead><tbody>"]
      rows.forEach(function (row) {
        html.push("<tr><td>" + esc(label(data, row.id)) + "</td><td>" + row.cnt + "</td><td>" + (100 * row.share).toFixed(1).replace(".", ",") + "%</td><td>" + (row.lift == null ? "n.d." : row.lift.toFixed(2).replace(".", ",")) + "</td></tr>")
      })
      html.push("</tbody></table>")
      box.innerHTML = html.join("")
    }
    if (sel) sel.addEventListener("change", paint)
    paint()
  }

  function bind(root, data) {
    var form = document.getElementById("st-form")
    if (!form) return
    form.addEventListener("submit", function (e) { e.preventDefault() })
    form.addEventListener("reset", function () {
      setTimeout(function () {
        writeQuery({ paese: "", gara: "", da: "", a: "" })
        render(data)
      }, 0)
    })
    form.addEventListener("change", function () { sync() })
    form.addEventListener("input", function (e) {
      if (e.target && e.target.name === "gara") {
        window.__stFocusGara = true
        sync()
      }
    })
    function sync() {
      var fd = new FormData(form)
      writeQuery({
        paese: fd.get("paese") || "",
        gara: (fd.get("gara") || "").trim(),
        da: fd.get("da") || "",
        a: fd.get("a") || "",
      })
      render(data)
    }
    var gBtn = document.getElementById("st-mode-gare")
    var pBtn = document.getElementById("st-mode-paesi")
    if (gBtn && pBtn) {
      gBtn.addEventListener("click", function () { setMode("gare") })
      pBtn.addEventListener("click", function () { setMode("paesi") })
    }
    function setMode(mode) {
      gBtn.setAttribute("aria-pressed", mode === "gare" ? "true" : "false")
      pBtn.setAttribute("aria-pressed", mode === "paesi" ? "true" : "false")
      var f = readQuery()
      var filtered = !!(f.paese || f.gara || f.da || f.a)
      var dark = document.documentElement.getAttribute("saved-theme") === "dark"
      var rows = []
      for (var i = 0; i < data.gare.length; i++) {
        var sl = selectedSlices(data.gare[i], f)
        if (sl.length) {
          var ag = aggGara(data.gare[i], sl)
          if (ag.n) rows.push(ag)
        }
      }
      var countries = []
      var seen = {}
      rows.forEach(function (g) { if (g.country && !seen[g.country]) { seen[g.country] = 1; countries.push(g.country) } })
      var colorIndex = {}
      countries.forEach(function (c, i) { colorIndex[c] = i })
      drawPca(data, rows, countries, colorIndex, dark, filtered, mode)
    }
  }

  function boot() {
    var root = document.getElementById(ROOT_ID)
    if (!root || root.dataset.rendered) return
    root.dataset.rendered = "1"
    var prefix = prefixOf()
    fetch(prefix + "static/statistiche.json")
      .then(function (r) { if (!r.ok) throw new Error(String(r.status)); return r.json() })
      .then(function (data) {
        window.__statData = data
        render(data)
      })
      .catch(function () {
        root.textContent = "Impossibile caricare le statistiche."
      })
  }

  window.__statRender = function () {
    var root = document.getElementById(ROOT_ID)
    if (!root) return
    delete root.dataset.rendered
    boot()
  }
  document.addEventListener("nav", function () { window.__statRender() })
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot)
  else boot()
})()
