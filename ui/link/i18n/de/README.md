# Interne Links ohne Neuladen abfangen und externe Links in neuem Fenster öffnen

Ein reines JS-Tool für die Browser-Seite zur Klassifizierung und zum Abfangen von Link-Klicks. HTML-Links derselben Domain werden per Routing oder PJAX ohne Neuladen übernommen, externe Links werden automatisch im neuen Fenster geöffnet (nur für die Web-Seite).

## Anwendungsbeispiel

```js
import { linkBind } from './ui/link/_.js'

const un_link = linkBind(document, (url, same_doc, hash) => {
  if (same_doc) return
  pjaxGo(url)
})
```

## Exportierte Schnittstellen

- `selfLink(a, e, skip_li)`: HTML-Links derselben Domain blocken die Standard-Weiterleitung und geben `[url, same_doc, hash]` zurück (bei externen Links werden `target="_blank"` und `rel="noopener noreferrer"` automatisch ergänzt und es wird `null` zurückgegeben)
- `linkBind(root, onNav, skip_li)`: Leitet das `click`-Ereignis im Container weiter. Die Callback-Signatur lautet `(url, same_doc, hash, link)`, und es wird eine Deinitialisierungsfunktion zurückgegeben
- `DEFAULT_SKIP_LI`: Liste der Standardpräfixe für statische Ressourcen, die übersprungen werden (`/static/`, `/ls/`, `/font/` u. a.)
