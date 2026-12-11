---
title: Progettazione di una macchina a stati senza espressioni regolari per Markdown e MathML on-demand
date: 2026-12-02T10:00:00Z
---

# Progettazione di una macchina a stati senza espressioni regolari per Markdown e MathML on-demand

Per contenere le dimensioni del pacchetto iniziale ed eliminare il costo del backtracking delle espressioni regolari complesse, in `ui/markdown` abbiamo implementato il parsing basandoci interamente su una macchina a stati basata su codici di caratteri; in presenza di formule, invece, carichiamo in modo ritardato e on-demand `ui/math`.

## Pipeline principale

1. Scansione della prima riga e rimozione delle coppie chiave-valore del Frontmatter, conservando il titolo del documento originale e i metadati relativi alla data
2. La macchina a stati a livello di blocco identifica titoli, tabelle GFM, elenchi di attività, GitHub Alert e blocchi di formule `$$...$$`
3. La scansione a livello di riga identifica codice tra backtick, link, enfasi e formule inline `$...$`, emettendo il flag `has_math`
4. Dopo aver eseguito una pulizia di sicurezza contro XSS, filtrando tag pericolosi e attributi di protocollo, importiamo on-demand `ui/math` e il font auto-ospitato `math.woff2`
