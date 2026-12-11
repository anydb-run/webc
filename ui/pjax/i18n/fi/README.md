# Nollauudistuksen SSG-sivujen pehmeä navigointi ja island-elinkaari

Perustuu `ui/link`-moduuliin ja Fetch + DOMParser -tekniikkaan toteutettu progressiivisesti laajennettava PJAX-moottori (vain web-ympäristöön): hakee automaattisesti saman alkuperäisen kohde-HTML:n, synkronoi otsikkotyylin ja tarpeen mukaan moduulien skriptit, purkaa vanhan sivun island-moduulit ja asentaa uuden sivun island-moduulit.

## Käyttöesimerkki

```js
import { PJAX_MAIN, PJAX_SWAP, pjaxHook, pjaxInit } from './ui/pjax/_.js'

pjaxInit([
  [PJAX_MAIN, 'main.SiteMain'],
  [PJAX_SWAP, (next_doc, url, path, hash) => syncHeader(next_doc)]
])

pjaxHook('doc', (main, url, path, hash) => mountDocIslands(main))
```

## Vie julkaistavat rajapinnat ja konfiguraatiovakiot

- `pjaxInit(conf_li)`: vastaanottaa konfiguraation muodossa `[[PJAX_XXX, val], ...]` (`PJAX_MAIN`, `PJAX_SKIP`, `PJAX_SWAP`, `PJAX_DONE`, `PJAX_CACHE`) ja palauttaa `[go, unmount]`
- `pjaxHook(key, mountFn)`: rekisteröi monien entry-bundle-tiedostojen välillä idempotenttisesti island-asennuskutsun `mountFn(main, url, path, hash) => unmount`
- `pjaxGo(url)`: käynnistää ohjelmallisesti sivuston sisäisen uudelleenlataamattoman siirtymän
