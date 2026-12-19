# Markdown in einem Dialog lesen

Führen Sie `webc add BoxMd` aus, um Nutzungsbedingungen, Hilfedokumente und Infoseiten darzustellen. Beim Aufruf wird die URL der Markdown-Datei übergeben.

```js
import BoxMd from './ui/BoxMd/_.js'

await BoxMd('/legal/$LANG/terms.md')
```

`BoxMd(url, dom?)` wiederverwendet [Box](https://webc.site/zh/ui/Box) und [Md](https://webc.site/zh/ui/Md). Standardmäßig wird es an den Wurzelknoten der Seite eingehängt; der ursprüngliche Fokus wird beim Schließen wiederhergestellt. `await BoxMd(url)` liefert `false` zurück. Der Dialog dient ausschließlich zum Lesen – beim Schließen wird keine Zustimmung aufgezeichnet.

- Die Komponente ruft die Dokument-URL per `GET` ab; bei Erfolg liefert der Server den Markdown-Text direkt. Die Komponente liest den Inhalt über `Response.text()` aus. Bei Netzwerkfehlern oder nicht-2xx-Antworten wird eine Schaltfläche zum Wiederholen angezeigt.
- `$LANG` in der URL wird durch die aktuelle Sprache ersetzt, z. B. `/legal/zh/terms.md`. Bei einem Sprachwechsel innerhalb des Dialogs wird neu geladen und die vorherige Anfrage abgebrochen.
- Die H1-Überschrift in der ersten Zeile des Dokuments wird über dem Textkörper angezeigt. Relative Links und Bilder werden relativ zum Dokumentverzeichnis aufgelöst.
- Der Dialog nimmt maximal 76 % der Viewport-Höhe ein; der Scrollbereich für den Textkörper maximal 68 %. Kurze Dokumente passen sich dem Inhalt an; lange Dokumente werden über die virtuelle Bildlaufleiste von [Scroll](https://webc.site/zh/ui/Scroll) gescrollt – unterstützt werden Ziehen, Mausrad und Touch.
- Beim Öffnen des Dialogs wird sofort [Load](https://webc.site/zh/ui/Load) angezeigt, während das Dokument angefordert und die Render- und Scrollkomponenten bei Bedarf geladen werden. Bei einem Ladefehler kann neu versucht werden. `Esc` schließt nur den obersten Dialog. Zum manuellen Schließen wird der benannte Export `mdDialog(url, dom?)` verwendet, der `[result, close]` zurückgibt. `close()` schließt den Dialog; `await result` wartet auf das Ende des Dialogs.
