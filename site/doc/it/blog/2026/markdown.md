---
date: 2026-12-02T10:00:00Z
tag: #markdown #math
---

# Progettazione di una macchina a stati senza espressioni regolari per Markdown e MathML on-demand

Per contenere le dimensioni del pacchetto iniziale ed eliminare il costo del backtracking delle espressioni regolari complesse, in `ui/markdown` abbiamo implementato il parsing basandoci interamente su una macchina a stati basata su codici di caratteri; in presenza di formule, invece, carichiamo in modo ritardato e on-demand `ui/math`.

## Pipeline principale

1. Scansione della prima riga e rimozione delle coppie chiave-valore del Frontmatter, conservando il titolo del documento originale e i metadati relativi alla data
2. La macchina a stati a livello di blocco identifica titoli, tabelle GFM, elenchi di attività, GitHub Alert e blocchi di formule `$$...$$`
3. La scansione a livello di riga identifica codice tra backtick, link, enfasi e formule inline `$...$`, emettendo il flag `has_math`
4. Dopo aver pulito e filtrato i tag e gli attributi di protocollo pericolosi per prevenire XSS, importare opzionalmente `ui/math` per caricare dinamicamente il foglio di stile del font matematico `18s` (configurabile tramite `math.font` in `site.nt`)
