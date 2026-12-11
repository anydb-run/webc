# Interne bladsyherlaai-vrye onderskep en buitestaande skakels in nuwe vensters oopmaak

'n Volledige JS-gereedskap aan die blaaierkant vir skakelklassifikasie en klik-onderskepping; HTML-skakels binne dieselfde oorsprong word deur die roeteerder of PJAX sonder bladsyherlaai oorgeneem, terwyl buitestaande skakels outomaties in 'n nuwe venster oopgemaak word (slegs van toepassing op die web).

## Gebruiksvoorbeeld

```js
import { linkBind } from './ui/link/_.js'

const un_link = linkBind(document, (url, same_doc, hash) => {
  if (same_doc) return
  pjaxGo(url)
})
```

## Uitvoer-interfaces

- `selfLink(a, e, skip_li)`: Voorkom die verstek-naarverwysing van HTML-skakels binne dieselfde oorsprong en gee `[url, same_doc, hash]` terug (buitestaande skakels word outomaties met `target="_blank"` en `rel="noopener noreferrer"` aangevul en gee `null` terug)
- `linkBind(root, onNav, skip_li)`: Proksieer die `click`-gebeurtenis op die houer; die terugroepfunksie het die handtekening `(url, same_doc, hash, link)` en gee 'n de-installasiefunksie terug
- `DEFAULT_SKIP_LI`: Die versteklys met voorvoegsels vir statiese hulpbronne wat oorgeslaan word (`/static/`, `/ls/`, `/font/`, ens.)
