# Breithniú ar Staid Ionchuir Méarchláir agus Spreagadh Rochtana

Soláthraítear breithniú ar eilimintí ionchuir in-aeagaithe agus nascadh gníomhachta méarchláir Enter / Space, le húsáid le cnaipe saincheapthe agus le haiseanna aicearra uilechoiteanna.

## Príomhphointí nascachta

Nuair a nglacann comhpháirt saincheaptha gníomhachtú méarchláir, úsáid `onKeyTap(el, fn)` chun na heochracha Enter agus spáis a nascadh; ag dé-nascadh, cuir an fheidhm dí-nascachta a fhilltear i bhfeidhm. Tá gníomhachtú méarchláir ag cnaipeanna dúchasacha cheana féin. I gcás gearrghnéasanna leathanach, is féidir `isEditable(event.target)` a úsáid ar dtús chun ionchuir theacsta a eisiúint.

## Sampla Úsáide

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## Comhéadan Aschuir

- `isEditable(el)`: Breithníonn an bhfuil an nóid ina `INPUT`, `TEXTAREA`, `SELECT`, nó limistéar in-aeagaithe
- `onKeyTap(el, fn)`: Nascann sé spreagadh eochracha `Enter` agus `Space` do nóidí cnaipe nach ábhartha dúchasacha, agus filleann sé ar fheidhm dhísheachaint

## Liostaí, gréasáin agus cluaisíní

- Filleann `verticalStep(event)` `-1` nuair a bhrúítear an eochair suas, agus `1` nuair a bhrúítear an eochair síos.
- Próiseálann `horizontalStep(event, root?)` na heochracha clé agus deas de réir treo léitheoireachta. De ghnáth, úsáidtear treo an doiciméid; nuair a thugtar coimeádán isteach, déantar an cinneadh de réir treo leagan an choimeádáin féin.
- Coscann an dá fheidhm gníomh réamhshocraithe na n-eochracha treo chomhfhreastaigh amháin. Filleann siad `0` do eochracha eile, do eochracha a bhrúítear le linn comhcheangla IME, agus do eachtraí atá próiseáilte cheana féin.
- Ciorclaíonn `cycleIndex(index, delta, size)` idir na fíní an liosta le céim `1` nó `-1`. Mura bhfuil aon eilimint roghnaithe, tosaíonn ón gcéad eilimint nó ón eilimint dheireanach; filleann liosta folamh `-1`.
