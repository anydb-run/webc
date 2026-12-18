# Markdown-Parser als regulär-ausdrucksfreier Zustandsautomat

Ein in reinem JS implementierter Zustandsautomat für die Analyse von CommonMark / GFM / Frontmatter / Math-Markdown und die Kompilierung zu HTML. Der Kern des Parsers verwendet keinerlei reguläre Ausdrücke, verfügt über einen integrierten, isomorphen XSS-Sicherheitsfilter und lädt bei Bedarf dynamisch `ui/math` zum Rendern von Formeln.

## Verwendung

```js
import render, { mdBrief, parse, toHtml } from '@webc.site/ui/markdown.js'

// Asynchrones Rendern: ui/math und die WOFF2-Schriftart werden erst bei Erkennung von mathematischen Formeln dynamisch geladen
const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

// Synchrone Analyse und Rendern
const ast = parse(md_text)
const sync_res = toHtml(md_text)
const [h1_title, body] = mdBrief(md_text)
```

## Funktionen

- Regex-freie, rein zeichenbasierte Zustandsmaschine, kompatibel mit Browsern, Node und Bun
- Unterstützt Frontmatter (es werden nur `tag`, `date`, `author` und `publish` erkannt; alle sind optional; `tag: #a #b` oder Listenform; Seiten mit `publish: false` werden beim Erstellen übersprungen; als Titel wird nur das erste H1 verwendet), GFM-Tabellen, Aufgaben-Checkboxes, GitHub-Alert-Zitatblöcke sowie TOC-Anchorpunkte für Überschriften
- Integrierter isomorpher XSS-Filter im Zustandsautomaten (blockiert `javascript:`, `vbscript:`, nicht-bildbezogene `data:`-URIs sowie gefährliche Tags/Events)
- Unterscheidet automatisch zwischen Preisen wie `$100` und Inline-Formeln wie `$E=mc^2$` / `$$...$$` und lädt bei Bedarf dynamisch `../math/_.js`
