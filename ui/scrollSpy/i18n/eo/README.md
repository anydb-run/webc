# Spurado de elstara marko de rulaj ankroj

Malpeza, tute JS-baza rulmonitorilo, kiu en reala tempo kalkulas la indicon de la titolo aktuale legata ene de la vidkampo aŭ la rula kesto kaj tiel aŭtomate elstarigas la koncernan eniron en la flanka enhavlisto; ĝi ankaŭ provizas aŭtomatan titol-skanilon `spyScan`.

## Ekzemploj de uzo

```js
import scrollSpy, { spyScan } from './ui/scrollSpy/_.js'

const heading_li = spyScan(article_el),
  un = scrollSpy(
    heading_li.map(([, , , el]) => el),
    (idx) => setActive(idx)
  )
```

## Parametroj kaj elportoj

- La defaŭlta elporto `scrollSpy(target_li, onActive, scroll_view = window, offset = 110)`: monitoras la rulajn eventojn de `scroll_view` kaj, kiam la indico de la trafita elemento ŝanĝiĝas, vokas la rekurson `onActive(idx, el)`; ĝi redonas la forigan funkcion `unmount()`
- La nomita elporto `spyScan(container, sel = 'h2[id], h3[id]')`: skanas la titolelementojn kun `id` ene de la kesto kaj redonas `[[id, text, level, el], ...]`
