---
date: 2026-12-06T12:00:00Z
tag: #ssg #markdown
---

# Rilascio di WebC SSG e del motore Markdown privo di espressioni regolari

Oggi introduciamo ufficialmente il motore per siti statici `@webc.site/site` e la pipeline di rendering Markdown/MathML proprietaria, basata su automi a stati privi di espressioni regolari.

## Aggiornamento dell'architettura

- Configurazione dichiarativa `site.nt` che guida la generazione di HTML statico multilingua, le pagine stub per il cambio lingua (`< 1.5KB`) e l'output Sitemap / RSS
- Automa a stati puramente caratteriale per il parsing di CommonMark, tabelle GFM, elenchi di attività, GitHub Alert e rilevamento delle formule `$...$` / `$$...$$`
- Generazione automatica del set completo di icone per RealFavicon (con riepilogo delle icone in cache per saltare la rasterizzazione duplicata) e di abbonamenti RSS multilingua per canale basati su `history.csv`
- Componenti responsive per la navigazione superiore `ui/Side` e `ui/NavMenu`, che integrano sia i link diretti per la SEO sia l'interazione a cassetto gestita da gesti su dispositivi mobili
