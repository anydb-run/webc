# Intercepció sense actualització dins del lloc i obertura d'enllaços externs en una finestra nova

Eina de classificació d'enllaços i intercepció de clics basada exclusivament en JS per a navegadors. Els enllaços HTML del mateix origen els gestiona el rutejador, i els enllaços externs s'obren automàticament en una finestra nova (només aplicable al web).

## Punts clau d'integració

Quan el contenidor conté diversos enllaços dinàmics, només cal vincular una vegada `linkBind(root, onNav)`. `onNav` rep l'adreça de destinació, un indicador de si es la mateixa pàgina, l'ancora i l'enllaç original. Les pàgines ja gestionades pel [rutejador](https://webc.site/zh/ui/router) no necessiten vincular de nou. En desmuntar el contenidor, executeu la funció de desvinculació retornada.

## Exemples d'ús

```js
import { linkBind } from './ui/link/_.js'

const bindLinks = (root, navigate) =>
  linkBind(root, (url, same_doc, hash) => {
    if (same_doc) location.hash = hash
    else navigate(url)
  })
```

## Interfícies d'exportació

- `selfLink(a, e, skip_li?, local?)`: impedeix el salt per defecte en els enllaços HTML del mateix origen i retorna `[url, same_doc, hash]` (per als enllaços externs, s'afegeixen automàticament `target="_blank"` i `rel="noopener noreferrer"` i es retorna `null`).
- `linkBind(root, onNav, skip_li?, local?)`: actua com a intermediari dels esdeveniments `click` al contenidor; la signatura de la funció de retrocrida és `(url, same_doc, hash, link)` i retorna una funció de desmuntatge.
- `DEFAULT_SKIP_LI`: llista de prefixos de recursos estàtics que s'ometen per defecte (`/static/`, `/ls/`, `/font/`, etc.)
- `local` és `false` per defecte. En la vista prèvia de fitxers locals, passeu `true` per interceptar els enllaços a la ruta arrel i les ancores del mateix protocol.
