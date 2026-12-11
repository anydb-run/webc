# math Leichtgewichtiges Konvertieren von LaTeX in natives MathML und bedarfsgerechtes Laden von Schriftarten

Ohne Abhängigkeiten, rein in JS implementiert – ein Parser für LaTeX-Mathematikformeln und ein Compiler für natives MathML, mit eingebauten selbstgehosteten Latin-Modern-Math-WOFF2-Schriftarten und einem Tool zum bedarfsgerechten Einbinden.

## Verwendung

```js
import mathml, { mathFontEnsure, mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// Clientseitige bedarfsgerechte Injizierung von @font-face und Typografie-Stilen
mathFontEnsure()

// Statische Seitengenerierung (SSG): Head-Tags werden nur auf Seiten mit Formeln injiziert
const head_tags = mathHeadHtml('/font/math.woff2')
```

## Funktionen

- Lexikalische Analyse und AST-Kompilierung erzeugen natives `<math>`, `semantics` und `<annotation encoding="application/x-tex">`
- Unterstützt Hoch- und Tiefstellungen, Brüche, Wurzeln, Matrizen, `cases`, `align`, griechische Buchstaben und Operatoren der Infinitesimalrechnung
- Selbstgehostete `font/math.woff2` (Latin Modern Math), die zusammen mit `ui/markdown` bedarfsgerecht dynamisch geladen wird – Seiten ohne Formeln verursachen keinerlei Schriftarten- oder Skriptkosten
