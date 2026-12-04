#!/usr/bin/env python3
# Genera il JSON della pagina /statistiche dai quesiti già pubblicati.
# I conteggi li fa questo script, non un modello.
#
#   python3 scripts/build-statistiche.py \
#     --subject mate \
#     --quesiti quartz/static/quesiti.json \
#     --content content \
#     --out quartz/static/statistiche.json
#
#   python3 scripts/build-statistiche.py \
#     --subject fisica \
#     --quesiti staticgen/quesiti.json \
#     --content content \
#     --out quartz/static/statistiche.json
#
# Verifica stampata in coda: una gara, un argomento, il path del file.

from __future__ import annotations

import argparse
import json
import re
from collections import Counter, defaultdict
from pathlib import Path

import numpy as np

TITLE_RE = re.compile(r"^title:\s*(.+)$", re.M)
CONCEPT_RE = re.compile(r"^concept_id:\s*(\S+)\s*$", re.M)
TOPIC_LINK_RE = re.compile(r"\[\[(topic_[a-z0-9_]+)")
WIKI_RE = re.compile(r"\[\[([^\]|#]+)(?:\|[^\]]+)?\]\]")


def load_labels(content: Path | None) -> dict[str, str]:
    labels: dict[str, str] = {}
    if not content or not content.is_dir():
        return labels
    for folder in ("Topics", "topics", "Methods", "methods", "Skills", "skills", "Clusters", "clusters"):
        d = content / folder
        if not d.is_dir():
            continue
        for f in d.glob("*.md"):
            head = f.read_text(encoding="utf-8", errors="replace")[:800]
            title = TITLE_RE.search(head)
            if not title:
                continue
            name = title.group(1).strip().strip("'\"")
            cid = CONCEPT_RE.search(head)
            labels[cid.group(1) if cid else f.stem] = name
            labels[f.stem] = name
    return labels


def load_clusters(content: Path | None) -> dict[str, list[str]]:
    """Mate: cluster id -> topic ids, dalle pagine aggregatore già scritte."""
    out: dict[str, list[str]] = {}
    if not content:
        return out
    for folder in ("Clusters", "clusters"):
        d = content / folder
        if not d.is_dir():
            continue
        for f in sorted(d.glob("*.md")):
            text = f.read_text(encoding="utf-8", errors="replace")
            topics = []
            seen = set()
            for m in TOPIC_LINK_RE.finditer(text):
                tid = m.group(1)
                if tid not in seen:
                    seen.add(tid)
                    topics.append(tid)
            vals = re.search(r'data-values="([^"]+)"', text)
            if vals:
                for tid in vals.group(1).split(","):
                    tid = tid.strip()
                    if tid.startswith("topic_") and tid not in seen:
                        seen.add(tid)
                        topics.append(tid)
            if topics:
                out[f.stem] = topics
    return out


def display_label(key: str, labels: dict[str, str]) -> str:
    if key in labels:
        return labels[key]
    s = key
    for suf in (" (metodo)", " (competenza)", " (object)"):
        if s.endswith(suf):
            s = s[: -len(suf)]
    s = s.replace("_", " ")
    return s


def kind_of(key: str, subject: str) -> str:
    if key.startswith("topic_") or key.startswith("arg:"):
        return "argomento"
    if key.startswith("method_") or key.startswith("met:"):
        return "metodo"
    if key.startswith("skill_") or key.startswith("abi:"):
        return "abilita"
    if key.startswith("clu:"):
        return "cluster"
    return "altro"


def country_bucket(row: dict, subject: str) -> tuple[str, str, bool]:
    """Ritorna (bucket, campo grezzo, internazionale).

    Il campo vuoto resta vuoto. IPhO/EuPhO con paese già scritto (la selezione
    tedesca ha country Germania) restano di quel paese. Il paese «International»
    non diventa il paese ospite. In mate, family imo è internazionale: la ricerca
    per tag fa già così, anche se il JSON ha country Italia.
    """
    raw = str(row.get("country") or "").strip()
    if subject == "mate" and row.get("family") == "imo":
        return "internazionale", raw, True
    if raw.lower().startswith("intern"):
        return "internazionale", raw, True
    if not raw:
        comp = str(row.get("comp_code") or "")
        href = str(row.get("href") or "").lower()
        path_intl = bool(re.search(r"(?:^|/)(?:ipho|eupho)/", href))
        if subject == "fisica" and (comp in ("IPhO", "EuPhO") or path_intl):
            return "internazionale", raw, True
        return "", raw, False
    return raw, raw, False


def as_list(v) -> list[str]:
    if v is None:
        return []
    if isinstance(v, list):
        return [str(x) for x in v if str(x).strip()]
    s = str(v).strip()
    return [s] if s else []


def year_of(v) -> int | None:
    s = str(v or "").strip()
    if re.fullmatch(r"\d{4}", s):
        return int(s)
    return None


def prefix(kind: str, value: str) -> str:
    return f"{kind}:{value}"


def clusters_for_question(topics: list[str], cluster_field: list[str], topic_to_cluster: dict[str, list[str]], subject: str) -> list[str]:
    if subject == "fisica":
        return cluster_field
    found = []
    seen = set()
    for t in topics:
        for cid in topic_to_cluster.get(t, []):
            if cid not in seen:
                seen.add(cid)
                found.append(cid)
    return found


def add_counts(bucket: dict[str, Counter], kind: str, values: list[str]) -> None:
    for v in values:
        bucket[kind][v] += 1


def pca(matrix: np.ndarray) -> tuple[np.ndarray, np.ndarray, list[float], np.ndarray]:
    """SVD deterministica (numpy). Segno fissato: la loading di modulo massimo è positiva."""
    if matrix.shape[0] < 2 or matrix.shape[1] < 1:
        return (
            np.zeros((matrix.shape[0], 2)),
            np.zeros((2, matrix.shape[1])),
            [0.0, 0.0],
            np.zeros(matrix.shape[1]),
        )
    mean = matrix.mean(axis=0)
    xc = matrix - mean
    # colonne costanti non portano varianza
    keep = xc.std(axis=0) > 1e-12
    if keep.sum() < 1:
        return np.zeros((matrix.shape[0], 2)), np.zeros((2, matrix.shape[1])), [0.0, 0.0], mean
    u, s, vt = np.linalg.svd(xc[:, keep], full_matrices=False)
    ev = s ** 2
    total = float(ev.sum())
    explained = [(float(x) / total) if total else 0.0 for x in ev[:2]]
    while len(explained) < 2:
        explained.append(0.0)
    k = min(2, vt.shape[0])
    loadings_k = np.zeros((2, matrix.shape[1]))
    scores = np.zeros((matrix.shape[0], 2))
    scores[:, :k] = u[:, :k] * s[:k]
    loadings_k[:k, keep] = vt[:k]
    for i in range(k):
        j = int(np.argmax(np.abs(loadings_k[i])))
        if loadings_k[i, j] < 0:
            loadings_k[i] *= -1
            scores[:, i] *= -1
    return scores, loadings_k, explained, mean


def pack_pca(ids: list[str], matrix: np.ndarray, features: list[str]) -> dict:
    scores, loadings, explained, mean = pca(matrix)
    top = []
    for axis, name in ((0, "pc1"), (1, "pc2")):
        pairs = sorted(
            ((features[j], float(loadings[axis, j])) for j in range(len(features))),
            key=lambda kv: -abs(kv[1]),
        )
        top.append({
            "asse": name,
            "varianza": round(explained[axis], 4),
            "loading": [{"id": i, "v": round(v, 4)} for i, v in pairs if abs(v) >= 0.02][:12],
        })
    return {
        "n": len(ids),
        "features": features,
        "explained": [round(x, 4) for x in explained],
        "sum2": round(explained[0] + explained[1], 4),
        "mean": [round(float(x), 6) for x in mean],
        "loadings": [[round(float(x), 6) for x in loadings[i]] for i in range(2)],
        "assi": top,
        "punti": [
            {"id": ids[i], "x": round(float(scores[i, 0]), 4), "y": round(float(scores[i, 1]), 4)}
            for i in range(len(ids))
        ],
    }


def build(subject: str, quesiti_path: Path, content: Path | None) -> dict:
    rows = json.loads(quesiti_path.read_text(encoding="utf-8"))
    labels = load_labels(content)
    cluster_topics = load_clusters(content)
    topic_to_cluster: dict[str, list[str]] = defaultdict(list)
    for cid, topics in cluster_topics.items():
        for t in topics:
            topic_to_cluster[t].append(cid)

    gare: dict[str, dict] = {}
    for row in rows:
        href = str(row.get("href") or "")
        stem = href.split("#")[0]
        if not stem:
            continue
        bucket, raw, intl = country_bucket(row, subject)
        year = year_of(row.get("year"))
        topics = as_list(row.get("topics"))
        methods = as_list(row.get("methods"))
        skills = as_list(row.get("skills"))
        clus = clusters_for_question(topics, as_list(row.get("cluster")), topic_to_cluster, subject)
        g = gare.get(stem)
        if g is None:
            serie = str(row.get("family") or row.get("comp_code") or "")
            g = {
                "id": stem,
                "name": str(row.get("competition") or stem),
                "href": stem,
                "country": bucket,
                "country_field": raw,
                "intl": intl,
                "serie": serie,
                "slices": {},
            }
            gare[stem] = g
        # se il campo paese non è uniforme, non si sceglie un paese a caso
        if g["country"] != bucket:
            g["country"] = ""
            g["country_mixed"] = True
        key = year if year is not None else None
        sl = g["slices"].setdefault(key, {"y": year, "n": 0, "t": Counter(), "m": Counter(), "s": Counter(), "c": Counter()})
        sl["n"] += 1
        add_counts(sl, "t", topics)
        add_counts(sl, "m", methods)
        add_counts(sl, "s", skills)
        add_counts(sl, "c", clus)

    def dump_counter(c: Counter) -> dict[str, int]:
        return {k: int(v) for k, v in c.items() if v}

    gare_out = []
    for stem, g in gare.items():
        slices = []
        for key in sorted(g["slices"], key=lambda x: (x is None, x or 0)):
            sl = g["slices"][key]
            slices.append({
                "y": sl["y"],
                "n": sl["n"],
                "t": dump_counter(sl["t"]),
                "m": dump_counter(sl["m"]),
                "s": dump_counter(sl["s"]),
                "c": dump_counter(sl["c"]),
            })
        gare_out.append({
            "id": g["id"],
            "name": g["name"],
            "href": g["href"],
            "country": g["country"],
            "country_field": g["country_field"],
            "intl": g["intl"],
            "serie": g["serie"],
            "slices": slices,
        })
    gare_out.sort(key=lambda g: (g["slices"][0]["y"] or 0, g["name"]))

    # etichette di ogni valore visto
    seen: dict[str, str] = {}
    for g in gare_out:
        for sl in g["slices"]:
            for kind, short in (("t", "argomento"), ("m", "metodo"), ("s", "abilita"), ("c", "cluster")):
                for key in sl[kind]:
                    seen[key] = short
    label_out = {k: display_label(k, labels) for k in sorted(seen)}

    # PCA sulle gare intere (tutte le fette), frequenze / n quesiti
    features = [k for k, kind in seen.items() if kind in ("argomento", "metodo", "abilita", "cluster")]
    # ordine stabile: argomenti, metodi, abilità, cluster, poi alfabetico
    order = {"argomento": 0, "metodo": 1, "abilita": 2, "cluster": 3}
    features.sort(key=lambda k: (order[seen[k]], k))

    def vector(g: dict) -> np.ndarray:
        n = sum(sl["n"] for sl in g["slices"])
        acc: Counter = Counter()
        for sl in g["slices"]:
            for kind in ("t", "m", "s", "c"):
                acc.update(sl[kind])
        if n <= 0:
            return np.zeros(len(features))
        return np.array([acc.get(f, 0) / n for f in features], dtype=float)

    ids = [g["id"] for g in gare_out]
    matrix = np.vstack([vector(g) for g in gare_out]) if gare_out else np.zeros((0, len(features)))
    pca_gare = pack_pca(ids, matrix, features)

    # PCA dei paesi: un punto per paese, frequenze / quesiti di quel paese
    by_country: dict[str, Counter] = defaultdict(Counter)
    n_country: Counter = Counter()
    for g in gare_out:
        ctry = g["country"] or ""
        if not ctry:
            continue
        for sl in g["slices"]:
            n_country[ctry] += sl["n"]
            for kind in ("t", "m", "s", "c"):
                by_country[ctry].update(sl[kind])
    country_ids = sorted(n_country, key=lambda c: (-n_country[c], c))
    if country_ids:
        cmat = np.vstack([
            np.array([by_country[c].get(f, 0) / n_country[c] for f in features], dtype=float)
            for c in country_ids
        ])
    else:
        cmat = np.zeros((0, len(features)))
    pca_paesi = pack_pca(country_ids, cmat, features)

    n_q = sum(sl["n"] for g in gare_out for sl in g["slices"])
    n_no_year = sum(sl["n"] for g in gare_out for sl in g["slices"] if sl["y"] is None)
    n_no_country = sum(sl["n"] for g in gare_out for sl in g["slices"] if not g["country"])
    n_intl = sum(sl["n"] for g in gare_out if g["country"] == "internazionale" for sl in g["slices"])

    return {
        "subject": subject,
        "source": str(quesiti_path),
        "n_quesiti": n_q,
        "n_gare": len(gare_out),
        "n_senza_anno": n_no_year,
        "n_senza_paese": n_no_country,
        "n_internazionali": n_intl,
        "labels": label_out,
        "kind": seen,
        "clusters": {cid: topics for cid, topics in cluster_topics.items()},
        "gare": gare_out,
        "pca_gare": {k: v for k, v in pca_gare.items() if k != "punti"} | {"n": pca_gare["n"]},
        "pca_paesi": {k: v for k, v in pca_paesi.items() if k != "punti"} | {"n": pca_paesi["n"]},
        "pca_gare_full": pca_gare,
        "pca_paesi_full": pca_paesi,
    }


def fmt_pct(x: float) -> str:
    return f"{x * 100:.1f}%".replace(".", ",")


def captions(data: dict) -> dict[str, str]:
    pg = data["pca_gare_full"]
    p1, p2 = pg["explained"]
    somma = p1 + p2
    assi = pg["assi"]
    def nomi(axis: int, k: int = 3) -> str:
        items = assi[axis]["loading"][:k]
        parts = []
        for it in items:
            lab = data["labels"].get(it["id"], it["id"])
            parts.append(f"{lab} ({it['v']:+.2f})")
        return ", ".join(parts) if parts else "nessuna loading sopra la soglia"

    bassa = ""
    if somma < 0.4:
        bassa = " Due assi lasciano fuori la maggior parte della varianza."
    pca = (
        f"Ogni punto è una gara. La posizione viene dalle frequenze di argomenti, metodi, abilità e cluster, "
        f"divise per il numero di quesiti di quella gara e poi centrate. "
        f"PC1 spiega il {fmt_pct(p1)} della varianza, PC2 il {fmt_pct(p2)}. Insieme fanno il {fmt_pct(somma)}."
        f"{bassa}"
    )
    lettura = (
        f"Si legge così: a destra pesano {nomi(0)}; in alto pesano {nomi(1)}. "
        f"Il colore è il paese, non un ornamento. Un punto senza paese resta senza colore di paese."
    )
    intl = ""
    if data["subject"] == "mate" and data["n_internazionali"]:
        intl = (
            " L'IMO nel JSON ha il campo paese uguale a Italia. "
            "Qui sta fra le gare internazionali, come già nella ricerca per tag, e non entra nel conteggio dell'Italia."
        )
    if data["subject"] == "fisica":
        intl = (
            " IPhO e EuPhO con paese International restano internazionali e non prendono il paese ospite. "
            "La selezione tedesca ha paese Germania nel dato, e resta Germania."
        )
    vuoto = ""
    if data["n_senza_anno"]:
        vuoto = f" {data['n_senza_anno']} quesiti non hanno l'anno: non stanno sull'asse degli anni."
    if data["n_senza_paese"]:
        vuoto += f" {data['n_senza_paese']} quesiti non hanno un paese: restano senza paese."
    return {
        "lead": (
            f"Conteggi sugli aggregatori già nel sito, su {data['n_quesiti']} quesiti e {data['n_gare']} gare. "
            f"Il filtro di paese, gara e anni muove tutti i riquadri. Lo stato sta nell'indirizzo."
            f"{intl}{vuoto}"
        ),
        "prima": "Ogni segno è l'anno del primo quesito in cui l'argomento compare, dentro il filtro. Un argomento senza anno non ha segno.",
        "nuvola": "La dimensione della parola segue il numero di quesiti. La classifica numerata è lo stesso conteggio, in ordine.",
        "metodi": "I metodi più citati nei quesiti del filtro. La casella restringe l'elenco per nome, senza cambiare i numeri.",
        "abilita": "Per ogni paese, la quota di quesiti che citano ciascuna abilità. La quota è il conteggio diviso i quesiti di quel paese.",
        "pca": pca,
        "pca_lettura": lettura,
        "impronta": "Il lift è la quota dell'argomento in quel paese divisa per la quota nell'insieme filtrato, paese escluso. Accanto c'è il conteggio.",
        "heatmap": "Ogni cella è il numero di quesiti di quel paese con quell'argomento, nel filtro. Una cella vuota è uno zero.",
        "cluster": "I cluster sono quelli già nelle pagine aggregatore. Il numero è il conteggio dei quesiti, non una stima.",
        "vicine": "Le gare vicine hanno il profilo di frequenze più simile alla gara scelta, nel filtro attivo.",
    }


def verify(data: dict, check_id: str, check_key: str, check_path: str) -> str:
    g = next(x for x in data["gare"] if x["id"] == check_id)
    n = 0
    nq = 0
    for sl in g["slices"]:
        nq += sl["n"]
        n += sl["t"].get(check_key, 0)
    line = (
        f"VERIFICA {data['subject']}: {check_path} | quesiti {nq} | {check_key} = {n}"
    )
    print(line)
    pg = data["pca_gare_full"]
    print(f"PCA gare n={pg['n']} PC1={pg['explained'][0]} PC2={pg['explained'][1]} somma={pg['sum2']}")
    for asse in pg["assi"]:
        top = ", ".join(f"{it['id']}={it['v']}" for it in asse["loading"][:5])
        print(f"  {asse['asse']} {top}")
    return line


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--subject", required=True, choices=("mate", "fisica"))
    ap.add_argument("--quesiti", required=True)
    ap.add_argument("--content", default="")
    ap.add_argument("--out", required=True)
    args = ap.parse_args()
    content = Path(args.content) if args.content else None
    data = build(args.subject, Path(args.quesiti), content)
    data["captions"] = captions(data)
    # il JSON pubblicato non porta la matrice intera delle loading duplicate due volte:
    # tiene assi, varianza e i punti, che la pagina usa quando il filtro è vuoto.
    published = {
        "subject": data["subject"],
        "n_quesiti": data["n_quesiti"],
        "n_gare": data["n_gare"],
        "n_senza_anno": data["n_senza_anno"],
        "n_senza_paese": data["n_senza_paese"],
        "n_internazionali": data["n_internazionali"],
        "labels": data["labels"],
        "kind": data["kind"],
        "captions": data["captions"],
        "gare": data["gare"],
        "pca": {
            "gare": data["pca_gare_full"],
            "paesi": data["pca_paesi_full"],
        },
    }
    out = Path(args.out)
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(json.dumps(published, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    print(f"scritto {out} bytes={out.stat().st_size}")
    if args.subject == "mate":
        verify(data, "Quesiti/src_imho_1959", "topic_aritmetica", "content/Quesiti/src_imho_1959.md")
    else:
        verify(data, "prove/2018-fma-2018-a", "Newtonian Mechanics", "content/prove/2018-fma-2018-a.md")


if __name__ == "__main__":
    main()
