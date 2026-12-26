# Interne Links ohne Neuladen abfangen und externe Links in neuem Fenster öffnen

Ein reines JS-Tool auf der Browserseite zur Link-Klassifizierung und Klick-Abfangung. HTML-Links mit gleicher Herkunft werden an das Routing übergeben; externe Links öffnen automatisch in einem neuen Fenster (nur für Web-Endgeräte).

## Integration – Hinweise

Wenn der Container mehrere dynamische Links enthält, nur einmal `linkBind(root, onNav)` binden. `onNav` erhält die Ziel-URL, ob es dieselbe Seite ist, den Anker und den ursprünglichen Link. Seiten, die bereits vom [Routing](https://webc.site/zh/ui/router) übernommen werden, müssen nicht erneut gebunden werden. Beim Entsorgen des Containers die zurückgegebene Unbind-Funktion ausführen.

## Anwendungsbeispiel

```js
import { linkBind } from './ui/link/_.js'

const bindLinks = (root, navigate) =>
  linkBind(root, (url, same_doc, hash) => {
    if (same_doc) location.hash = hash
    else navigate(url)
  })
```

## Exportierte Schnittstellen

- `selfLink(a, e, skip_li?, local?)`: Blockiert die Standard-Weiterleitung für HTML-Links mit gleicher Herkunft und gibt `[url, same_doc, hash]` zurück (externe Links erhalten automatisch `target="_blank"` und `rel="noopener noreferrer"` und geben `null` zurück)
- `linkBind(root, onNav, skip_li?, local?)`: Proxyt das `click`-Event auf dem Container, Callback-Signatur: `(url, same_doc, hash, link)`, gibt die Unbind-Funktion zurück
- `DEFAULT_SKIP_LI`: Liste der Standardpräfixe für statische Ressourcen, die übersprungen werden (`/static/`, `/ls/`, `/font/` u. a.)
- `local` ist standardmäßig `false`. Beim Vorschauen lokaler Dateien `true` übergeben, um Wurzel- und Anker-Links mit gleichem Protokoll abzufangen.
