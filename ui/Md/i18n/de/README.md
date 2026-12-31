# Leichte, sichere Markdown-Rendering-Komponente

Renderet Markdown-Text zu nahtlos in die Canvas-Anordnung integrierten Layout-Knoten, filtert gefährliche Link-Protokolle und bettet `Code`-Codeblöcke mit Kopier-Buttons ein.

## Wichtige Punkte zur Einbindung

Übergeben Sie lediglich den Container und den Markdown-Text, um den Hauptinhalt anzuzeigen; Codeblöcke und die Kopierschaltfläche werden von der Komponente bereitgestellt. Falls der Aufrufer bereits statisches HTML generiert hat, verwenden Sie `mdHydrate(root)`, um die Codeblöcke zu übernehmen und eine doppelte Rendierung des Hauptinhalts zu vermeiden.

## Anwendungsbeispiel

```js
const [setMd, unmount] = Md(host, '# Titel\n\nInhalt')
```

Der Code-Text wird sofort angezeigt. Bei einem Codeblock werden `Code` und `Copy` nachgeladen; während des Wartezeitraums wird oben rechts ein kleines `Load` angezeigt. Auch bei einem Ladefehler kann der Text manuell ausgewählt werden. Erstellen Sie mit `mdOptions()` aus [markdown](https://webc.site/zh/ui/markdown) Rendierungsoptionen und übergeben Sie diese als vierten Parameter. Rufen Sie `setMd(next_md, next_opt)` auf, um den Inhalt zu aktualisieren, und `unmount()`, um die Komponente zu deinstallieren.

## Mehrere Flussdiagramme im selben Dokument

Jedes Diagramm wird in einem eigenen `mermaid`-Codeblock geschrieben. Das erste Diagramm löst den Download des Renderers aus, die übrigen nutzen denselben Ladevorgang. Während des Wartens wird an der Position jedes Diagramms [Load](../Load/) angezeigt. Artikel ohne Flussdiagramme laden den Renderer nicht herunter.

Beispielsweise können die folgenden beiden Diagramme dieselben Knotenbezeichnungen verwenden, ohne sich gegenseitig zu beeinflussen.

```mermaid
flowchart LR
  A[Artikel bearbeiten] ==>|Speichern| B[Seite generieren]
```

```mermaid
graph LR
  A[Seite öffnen] ==>|Bei Bedarf laden| B[Flussdiagramm anzeigen]
```

Schlägt das Laden des Moduls fehl, wird der Diagrammtyp nicht unterstützt oder enthält das Diagramm keine Knoten, so bleibt der jeweilige Quellcode erhalten. Nach Aktualisieren des Haupttextes oder Deinstallieren der Komponente überschreiben alte Ladevorgänge den neuen Inhalt nicht.

## Parameter und Exporte

- Standardexport `Md(dom, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)`: Bindet den Dokumentcontainer ein und gibt `[setMd, unmount]` zurück. `setMd(next_md, next_opt)` ersetzt den Hauptinhalt und die Optionen.
- `codeMount(host, code, lang)` ermöglicht die Anpassung von Codeblöcken. `host` ist der Platzhalterknoten für den Codeblock, `code` der Code-Text und `lang` die Sprachkennung der Einfassung. Der zweite Rückgabewert dient als Deinstallationsfunktion. Wird dieser Callback übergeben, übernimmt er die Verwaltung aller Codeblöcke, einschließlich der Flussdiagramme.
- `opt` akzeptiert die Rendierungsoptionen von [markdown](https://webc.site/zh/ui/markdown), darunter `breaks`, `strip_h1`, `heading_ids`, `ext_blank`, `href_prefix`, `src_prefix`, `hrefResolve`, `mathRender` und `font_url`.
- Der optionale Callback `onTitle(title)` erhält bei der ersten Rendierung und bei jeder Aktualisierung des Hauptinhalts synchron den ersten Level-1-Überschriftentitel. Fehlt eine Überschrift, wird eine leere Zeichenkette übergeben. Dieser Callback kann direkt zur Aktualisierung des Titels eines Popups verwendet werden.
- Falls nur der Titel und die Metadaten gelesen werden sollen, importieren Sie `mdBrief` aus `@webc.site/ui/markdown.js`, um das Laden der Komponenten-Styles zu vermeiden.
- Benannter Export `mdSplit(md_text = '')`: Extrahiert die erste `# `-Überschrift als Kurzbeschreibung und gibt `[brief, body, meta]` zurück.
- Benannter Export `mdRender(host, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)`: Rendert den Inhalt direkt in den angegebenen Knoten und gibt eine Bereinigungsfunktion zurück.
- Benannter Export `mdHydrate(root)`: Lädt für Flussdiagramme und gewöhnliche Codeblöcke auf statischen Seiten jeweils den Renderer und die Kopier-Schaltfläche. Die zurückgegebene Deinstallationsfunktion stellt die ursprünglichen Knoten wieder her.
