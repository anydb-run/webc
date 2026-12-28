# Éisteacht le cliceálacha lasmuigh d'eilimint

Eistear le himeachtaí cliceála ar an leathanach; nuair nach bhfuil an sprioc chliceála laistigh den nód fréamhach sainithe, spreagtar an fheidhm chúlra. Tá sé seo oiriúnach chun leagain snámhacha agus roghchláir íslitheacha a dhúnadh.

## Príomhphointí nascachta

Cuir isteach an nod fráimh atá le cosaint agus `fn(event)`. Déantar neamhaird ar chliceanna laistigh den nod fráimh agus a fho-nodanna. Nuair a dhúnfar an ciseal, glaoigh ar an bhfeidhm dí-nascachta a fhilltear; nuair a osclófar é arís, nasc arís chun cosc a chur ar an gciseal atá folaithe cheana leanúint ag freagairt do chliceanna.

## Sampla úsáide

```js
import { onOutTap } from './ui/outTap/_.js'

const un = onOutTap(menu_root, () => {
  closeMenu()
})
```

## Paraiméadair agus luachanna ar ais

- `root`: an nód coimeádáin teorann; ní spreagtar an fheidhm chúlra le cliceálacha laistigh de
- `fn(event)`: an fheidhm chúlra a spreagtar nuair a chliceáiltear i gceantar lasmuigh
- Tugtar fheidhm glantacháin ar ais chun an t-éisteacht cliceála domhanda a bhaint
