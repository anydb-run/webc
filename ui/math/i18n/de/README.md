# math Leichtgewichtiges Konvertieren von LaTeX in natives MathML und bedarfsgerechtes Laden von Schriftarten

Reines JS kompiliert LaTeX-Formeln in natives MathML. Die Logik für Zeichenerkennung, Klammerschließung und Escaping wird gemeinsam mit [Markdown](../../../markdown/i18n/zh/README.md) aus [scan](../../../scan/i18n/zh/README.md) übernommen – ohne Abhängigkeiten von Drittanbieter-Parsern.

## Anbindung im Überblick

Minimalaufruf `mathml(tex)` liefert den HTML-String einer Inline-Formel. Zur Darstellung in einer eigenen Zeile `true` als zweiten Parameter übergeben. Auf der Browserseite kann `mathFontEnsure(url)` zum Laden von Schriftarten verwendet werden; für statische Seiten erzeugt `mathHeadHtml(url)` den Header-Inhalt.

## Verwendung

```js
import mathml, { mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// Statische Site-Generierung (SSG) injiziert Header-Tags nur auf Seiten mit Formeln gemäß der Konfiguration site.nt math.font
const head_tags = mathHeadHtml('https://cdn.jsdmirror.com/npm/18s@0.2.26/m.css')
```

## Funktionen

- Top-Level-Expressionen werden einzeln geparst und ausgegeben, der Formelquellcode bleibt in `<annotation encoding="application/x-tex">` erhalten
- Unterstützt Hoch- und Tiefstellungen, Brüche, Wurzeln, Matrizen, `cases`, `align`, griechische Buchstaben und Operatoren der Infinitesimalrechnung
- Beim Modulimport wird `18s@0.2.26/m.css` automatisch dynamisch geladen. Die Site kann die Konfiguration über `math.font` in `site.nt` überschreiben. Seiten ohne Formeln haben keinen Schriftart- oder Skript-Overhead

## Parameter und Exporte

- Der Standardexport `mathml(tex, block = false)`: `tex` ist der LaTeX-Quellcode. Bei `true` für `block` wird `display="block"` hinzugefügt. Zurückgegeben wird ein nativer MathML-String.
- `mathFontEnsure(css_url = '', doc = globalThis.document)`: Injiziert ein Schriftarten-Stylesheet und grundlegende Satzregeln in das Dokument. Ohne `doc` wird `false` zurückgegeben. Die erste Injektion liefert `true`; bei vorhandener Instanz oder gleichem Style-Inhalt `false`. Ein anderer `css_url` aktualisiert die vorhandene Verknüpfungsadresse.
- `mathHeadHtml(css_url = MATH_CSS_URL)`: Erzeugt den für den Header statischer Seiten bestimmten String mit `<link data-webc-math>` und dem inline-Element `<style data-webc-math>`.
- Exportierte Konstanten `MATH_CSS`, `MATH_CSS_URL` und `MATH_FONT_FAMILY`, die jeweils grundlegende Satzregeln, die Standard-Schriftart-Adresse und den Schriftartenfamiliennamen `m` bereitstellen.
