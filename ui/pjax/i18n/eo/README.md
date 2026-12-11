# Senrefreŝa SSG-paĝa moltransiro kaj vivoĉiklo de izoloj

Progresive plifortigita PJAX-motoro bazita sur `ui/link` kaj Fetch + DOMParser (taŭga nur por la TTT-flanko): aŭtomate elprenas la celan HTML-dosieron de la sama fonto, sinkronigas la kapstilon kaj la modulajn skriptojn laŭbezone, malinstalas la malnovan paĝan izolon kaj instalas la novan paĝan izolon.

## Ekzemploj de uzo

```js
import { PJAX_MAIN, PJAX_SWAP, pjaxHook, pjaxInit } from './ui/pjax/_.js'

pjaxInit([
  [PJAX_MAIN, 'main.SiteMain'],
  [PJAX_SWAP, (next_doc, url, path, hash) => syncHeader(next_doc)]
])

pjaxHook('doc', (main, url, path, hash) => mountDocIslands(main))
```

## Eksportitaj interfacoj kaj agordaj konstantoj

- `pjaxInit(conf_li)`: ricevas agordojn laŭ `[[PJAX_XXX, val], ...]` (`PJAX_MAIN`, `PJAX_SKIP`, `PJAX_SWAP`, `PJAX_DONE`, `PJAX_CACHE`) kaj revenas `[go, unmount]`
- `pjaxHook(key, mountFn)`: idempotente registras tra pluraj enirpunktoj de Bundle la paĝan izolan instalan revenvokon `mountFn(main, url, path, hash) => unmount`
- `pjaxGo(url)`: programmaniere ekigas senrefreŝan internan paĝan transiron
