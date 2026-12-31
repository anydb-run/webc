# Interceptie zonder verversing op de site en externe links in een nieuw venster

Een puur JS-instrument voor de browser voor het indelen van links en het onderscheppen van klikken; links naar HTML-bestanden van dezelfde oorsprong worden door de router overgenomen, en externe links worden automatisch geopend in een nieuw venster (alleen van toepassing op de webomgeving).

## Belangrijke punten voor integratie

Wanneer de container meerdere dynamische links bevat, wordt `linkBind(root, onNav)` slechts één keer gebonden. `onNav` ontvangt het doeladres, of de link dezelfde pagina betreft, het anker en de oorspronkelijke link. Pagina's die al door [Router](https://webc.site/zh/ui/router) worden overgenomen, hoeven niet opnieuw te worden gebonden. De geretourneerde ontbindingsfunctie wordt uitgevoerd bij het verwijderen van de container.

## Gebruiksvoorbeelden

```js
import { linkBind } from './ui/link/_.js'

const bindLinks = (root, navigate) =>
  linkBind(root, (url, same_doc, hash) => {
    if (same_doc) location.hash = hash
    else navigate(url)
  })
```

## Exporteerbare interfaces

- `selfLink(a, e, skip_li?, local?)`: voor HTML-links van dezelfde oorsprong wordt de standaarddoorverwijzing voorkomen en wordt `[url, same_doc, hash]` geretourneerd (voor externe links worden `target="_blank"` en `rel="noopener noreferrer"` automatisch toegevoegd en wordt `null` geretourneerd)
- `linkBind(root, onNav, skip_li?, local?)`: neemt het `click`-event af op de container; de callback heeft de signatuur `(url, same_doc, hash, link)` en retourneert een ontbindingsfunctie
- `DEFAULT_SKIP_LI`: lijst met standaardvoorvoegsels voor statische bestanden die worden overgeslagen (`/static/`, `/ls/`, `/font/`, etc.)
- `local` is standaard `false`. Bij het weergeven van lokale bestanden kunt u `true` doorgeven om rootpaden en ankerlinks binnen hetzelfde protocol te onderscheppen.
