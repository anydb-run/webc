# Interceptie zonder verversing op de site en externe links in een nieuw venster

Een puur JS-gereedschap voor de browser dat links classificeert en klikken onderschept. HTML-links op hetzelfde domein worden zonder verversing afgehandeld door de router of PJAX, terwijl externe links automatisch in een nieuw venster worden geopend (alleen voor webgebruik).

## Gebruiksvoorbeelden

```js
import { linkBind } from './ui/link/_.js'

const un_link = linkBind(document, (url, same_doc, hash) => {
  if (same_doc) return
  pjaxGo(url)
})
```

## Exporteerbare interfaces

- `selfLink(a, e, skip_li)`: voorkomt de standaarddoorverwijzing voor HTML-links op hetzelfde domein en geeft `[url, same_doc, hash]` terug (voor externe links worden `target="_blank"` en `rel="noopener noreferrer"` automatisch toegevoegd en wordt `null` teruggegeven)
- `linkBind(root, onNav, skip_li)`: onderschept `click`-events in een container. De callback heeft de signatuur `(url, same_doc, hash, link)` en geeft een de-installatiefunctie terug
- `DEFAULT_SKIP_LI`: lijst met standaardvoorvoegsels voor statische bestanden die worden overgeslagen (`/static/`, `/ls/`, `/font/`, etc.)
