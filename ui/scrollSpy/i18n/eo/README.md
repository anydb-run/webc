# Spurado de elstara marko de rulaj ankroj

Malpeza, tute JS-baza rulmonitorilo, kiu en reala tempo kalkulas la indicon de la titolo aktuale legata ene de la vidkampo aŭ la rula kesto kaj tiel aŭtomate elstarigas la koncernan eniron en la flanka enhavlisto; ĝi ankaŭ provizas aŭtomatan titol-skanilon `spyScan`.

## Ĉefaj punktoj de aliro

Transdonu la titolo-nodojn ordigitajn laŭ la legado-ordo kaj `onActive(index, el)`. Dum la ligado tuj sinkronigu la nunan elementon; poste la voko estu farata nur kiam la trafita elemento ŝanĝiĝas. Post la rekreo de la ĉefa enhavo, unue forigu la malnovajn aŭskultantojn kaj poste re-ligu per la nova listo de titoloj.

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

- Defaŭlta eksporto `scrollSpy(target_li, onActive, scroll_view = window, offset = 110)`: `target_li` estas fiksita kiel arayo de elementoj; ĝi aŭskultas la ruliĝeventon de `scroll_view` kaj, kiam la indekso de la aktivigita elemento ŝanĝiĝas, revokas `onActive(idx, el)`; ĝi revenas la purigan funkcion `unmount()`
- La nomita elporto `spyScan(container, sel = 'h2[id], h3[id]')`: skanas la titolelementojn kun `id` ene de la kesto kaj redonas `[[id, text, level, el], ...]`
