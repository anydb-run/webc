# Markdown-Parser als regulär-ausdrucksfreier Zustandsautomat

Ein in reinem JS implementierter Zustandsautomat für die Analyse von CommonMark / GFM / Frontmatter / Math-Markdown und die Kompilierung zu HTML. Der Kern des Parsers verwendet keinerlei reguläre Ausdrücke, verfügt über einen integrierten, isomorphen XSS-Sicherheitsfilter und lädt bei Bedarf dynamisch `ui/math` zum Rendern von Formeln.

## Verwendung

```js
import render, { mdBrief, mdOptions, parse, toHtml } from '@webc.site/ui/markdown.js'

const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

const ast = parse(md_text)
const opt = mdOptions().setStripH1(true).setPrefix('/zh/')
const sync_res = toHtml(md_text, opt)
const [h1_title, body] = mdBrief(md_text)
```

`render(md_text, opt)` und `toHtml(md_text, opt)` nutzen gemeinsame Rendering-Optionen. Jeder Aufruf von `mdOptions()` erzeugt eine eigenständige Instanz.

- `setBreaks`, `setStripH1`, `setHeadingIds` und `setExtBlank` steuern jeweils Zeilenumbrüche, das Entfernen von H1-Überschriften, die Generierung von Heading-IDs und das Öffnen externer Links in einem neuen Fenster.
- `setPrefix(href_prefix, src_prefix = '')` setzt die Präfixe für Links und Ressourcen in einem Aufruf. Ist das Ressourcen-Präfix leer, wird das Link-Präfix wiederverwendet.
- `setHrefResolve(resolve)` setzt eine benutzerdefinierte Link-Auflösungsfunktion mit der Signatur `resolve(raw, is_img)`, wobei `is_img` Bild-URLs kennzeichnet. Ein nicht-leerer String-Rückgabewert hat Vorrang; bei leerem Rückgabewert wird auf die Präfix-Konkatenation zurückgefallen.
- `setMathRender(render)` injiziert eine Formel-Rendering-Funktion mit der Signatur `render(tex, display)`. Ist `display` wahr, werden blockweise Formeln gerendert. Bei Weglassung wird standardmäßig MathML zurückgeliefert.
- `setMathFont(url)` legt das beim asynchronen Rendering geladene Schrift-Stylesheet fest. Eine leere Zeichenfolge deaktiviert das Laden.
- `parse(md_text = '')` gibt die blockweise AST, `meta` und `has_math` zurück. `mdBrief(md_text = '')` gibt `[title, body, meta]` zurück. `render(md_text = '', opt?)` und `toHtml(md_text = '', opt?)` geben `{ html, title, desc, toc_li, meta, has_math }` zurück.

## Funktionen

- Regex-freie, rein zeichenbasierte Zustandsmaschine, kompatibel mit Browsern, Node und Bun
- Unterstützt Frontmatter (nur `tag`, `date`, `author`, `publish` werden erkannt, alle optional; `tag` unterstützt `#a #b` oder Listenformat; Seiten mit `publish: false` werden im Entwicklungsmodus als Entwurf angezeigt und im Produktions-Build übersprungen; als Titel wird nur die erste H1-Überschrift übernommen), GFM-Tabellen, Aufgaben-Checkboxen, GitHub-Alert-Zitierblöcke und TOC mit Überschriften-Ankern
- Integrierter isomorpher XSS-Filter im Zustandsautomaten (blockiert `javascript:`, `vbscript:`, nicht-bildbezogene `data:`-URIs sowie gefährliche Tags/Events)
- Unterscheidet automatisch zwischen Preisen wie `$100` und Inline-Formeln wie `$E=mc^2$` / `$$...$$` und lädt bei Bedarf dynamisch `../math/_.js`
