# Interne bladsyherlaai-vrye onderskep en buitestaande skakels in nuwe vensters oopmaak

'n Puur JS-instrument vir skakelkategorisering en klikintersepsie op blaaierkant. HTML-skakels op dieselfde oorsprong word aan die roeteerder oorgegee; eksterne skakels word outomaties in 'n nuwe venster oopgemaak (slegs op webkant).

## Integrasiemerkstoppunte

Wanneer daar verskeie dinamiese skakels in 'n houer is, word `linkBind(root, onNav)` slegs een keer gebind. `onNav` ontvang die teiken-URL, of dit dieselfde dokument is, die anker en die oorspronklike skakel. Bladsye wat reeds deur [roeteerder](https://webc.site/zh/ui/router) bestuur word, hoef nie dubbel gebind te word nie. Voer die teruggegee ontkoppel-funksie uit wanneer die houer onttrek word.

## Gebruiksvoorbeeld

```js
import { linkBind } from './ui/link/_.js'

const bindLinks = (root, navigate) =>
  linkBind(root, (url, same_doc, hash) => {
    if (same_doc) location.hash = hash
    else navigate(url)
  })
```

## Uitvoer-interfaces

- `selfLink(a, e, skip_li?, local?)`: Voorkom die verstek-navigasie op HTML-skakels op dieselfde oorsprong en gee `[url, same_doc, hash]` terug (eksterne skakels word outomaties met `target="_blank"` en `rel="noopener noreferrer"` aanvul en gee `null` terug)
- `linkBind(root, onNav, skip_li?, local?)`: Prokseer die `click`-gebeurtenis op die houer; die terugroep-handtekening is `(url, same_doc, hash, link)`, en dit gee 'n ontkoppel-funksie terug
- `DEFAULT_SKIP_LI`: Die versteklys met voorvoegsels vir statiese hulpbronne wat oorgeslaan word (`/static/`, `/ls/`, `/font/`, ens.)
- `local` het standaard `false`. Wanneer plaaslike lêervoorskoue hanteer word, kan `true` deurgegee word om skakels na wortelpade en ankers op dieselfde protokol te intersepteer.
