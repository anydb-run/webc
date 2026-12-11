# Uuenduseta SSG-lehtede pehme navigatsioon ja saarte elutsükkel

`ui/link` ja Fetch + DOMParser alusel progresseeruva täiustusega PJAX-mootor (kehtib ainult veebiversioonile): tõmbab automaatselt sama päritolu siht-HTML-i, sünkroonib päise stiilid ja vajadusel mooduliskriptid, eemaldab vana lehe saare ja paigaldab uue lehe saare.

## Kasutusnäide

```js
import { PJAX_MAIN, PJAX_SWAP, pjaxHook, pjaxInit } from './ui/pjax/_.js'

pjaxInit([
  [PJAX_MAIN, 'main.SiteMain'],
  [PJAX_SWAP, (next_doc, url, path, hash) => syncHeader(next_doc)]
])

pjaxHook('doc', (main, url, path, hash) => mountDocIslands(main))
```

## Eksporditavad liidesed ja konfiguratsiooni konstandid

- `pjaxInit(conf_li)`: annab edasi konfiguratsiooni kujul `[[PJAX_XXX, val], ...]` (`PJAX_MAIN`, `PJAX_SKIP`, `PJAX_SWAP`, `PJAX_DONE`, `PJAX_CACHE`) ja tagastab `[go, unmount]`
- `pjaxHook(key, mountFn)`: registreerib mitme sisendpunkti Bundle'ites idempotentse lehe saare paigaldamise tagasiside `mountFn(main, url, path, hash) => unmount`
- `pjaxGo(url)`: käivitab programmeeritult saidisisese uuenduseta ümbersuunamise
