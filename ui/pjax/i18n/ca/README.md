# Navegació suau sense refrescar pàgines SSG i cicle de vida de les illes

Motor PJAX d'aproximació progressiva basat en `ui/link` i Fetch + DOMParser (només per a web): obté automàticament l'HTML de destinació del mateix origen, sincronitza els estils de la capçalera i els scripts de mòduls sota demanda, desmunta l'illa de la pàgina antiga i munta la nova illa de pàgina.

## Exemples d'ús

```js
import { PJAX_MAIN, PJAX_SWAP, pjaxHook, pjaxInit } from './ui/pjax/_.js'

pjaxInit([
  [PJAX_MAIN, 'main.SiteMain'],
  [PJAX_SWAP, (next_doc, url, path, hash) => syncHeader(next_doc)]
])

pjaxHook('doc', (main, url, path, hash) => mountDocIslands(main))
```

## Interfícies d'exportació i constants de configuració

- `pjaxInit(conf_li)`: rep la configuració en format `[[PJAX_XXX, val], ...]` (`PJAX_MAIN`, `PJAX_SKIP`, `PJAX_SWAP`, `PJAX_DONE`, `PJAX_CACHE`) i retorna `[go, unmount]`
- `pjaxHook(key, mountFn)`: registra de manera idempotent, entre múltiples bundles d'entrada, el callback de muntatge de l'illa de pàgina `mountFn(main, url, path, hash) => unmount`
- `pjaxGo(url)`: activa programàticament una redirecció interna sense refrescar la pàgina
