# Intercepció sense actualització dins del lloc i obertura d'enllaços externs en una finestra nova

Eina de JS pur per al navegador per classificar enllaços i interceptar-ne els clics; els enllaços HTML del mateix domini es lliuren a la ruta o a PJAX per a la presa de relleu sense actualització, mentre que els enllaços externs es configuren automàticament per obrir-se en una finestra nova (només aplicable al costat web).

## Exemples d'ús

```js
import { linkBind } from './ui/link/_.js'

const un_link = linkBind(document, (url, same_doc, hash) => {
  if (same_doc) return
  pjaxGo(url)
})
```

## Interfícies d'exportació

- `selfLink(a, e, skip_li)`: impedeix el salt per defecte dels enllaços HTML del mateix domini i retorna `[url, same_doc, hash]` (els enllaços externs completen automàticament `target="_blank"` i `rel="noopener noreferrer"` i tornen `null`)
- `linkBind(root, onNav, skip_li)`: delega l'esdeveniment `click` en el contenidor; la signatura del callback és `(url, same_doc, hash, link)` i retorna una funció de desmuntatge
- `DEFAULT_SKIP_LI`: llista de prefixos de recursos estàtics que s'ometen per defecte (`/static/`, `/ls/`, `/font/`, etc.)
