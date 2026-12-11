# Ciclo di vita delle isole di pagina e navigazione soft a zero refresh SSG

Motore PJAX a potenziamento progressivo basato su `ui/link` e Fetch + DOMParser (solo Web): recupera automaticamente l'HTML di destinazione dello stesso dominio, sincronizza gli stili dell'intestazione e gli script dei moduli su richiesta, dismonta l'isola di pagina precedente e monta quella nuova.

## Esempi d'uso

```js
import { PJAX_MAIN, PJAX_SWAP, pjaxHook, pjaxInit } from './ui/pjax/_.js'

pjaxInit([
  [PJAX_MAIN, 'main.SiteMain'],
  [PJAX_SWAP, (next_doc, url, path, hash) => syncHeader(next_doc)]
])

pjaxHook('doc', (main, url, path, hash) => mountDocIslands(main))
```

## Interfacce esportate e costanti di configurazione

- `pjaxInit(conf_li)`: riceve la configurazione nella forma `[[PJAX_XXX, val], ...]` (`PJAX_MAIN`, `PJAX_SKIP`, `PJAX_SWAP`, `PJAX_DONE`, `PJAX_CACHE`) e restituisce `[go, unmount]`
- `pjaxHook(key, mountFn)`: registra in modo idempotente, tra più bundle di ingresso, la callback di montaggio dell'isola di pagina `mountFn(main, url, path, hash) => unmount`
- `pjaxGo(url)`: attiva programmaticamente una navigazione interna a zero refresh
