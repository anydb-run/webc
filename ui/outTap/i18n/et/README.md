# Klõpsu välise elemendi jälgimine

Jälgib lehe klõpsusündmusi; kui klõps toimub väljaspool määratud juursõlme, käivitatakse tagasisidefunktsioon. Sobib hõljukakende ja rippmenüüde sulgemiseks.

## Ühenduse võtmepunktid

Edasta kaitse all olev juursõlm ja `fn(event)`. Juursõlme ja selle alamõlde toimuvad klõpsud eiratakse. Kihise sulgemisel kutsutakse tagastatud lahtiühendusfunktsiooni ning uuesti avamisel seotakse see uuesti, et juba peidetud kihis olev aken ei reageeriks enam klõpsudele.

## Kasutusnäide

```js
import { onOutTap } from './ui/outTap/_.js'

const un = onOutTap(menu_root, () => {
  closeMenu()
})
```

## Parameetrid ja tagastusväärtused

- `root`：piirava konteineri sõlm; seesmised klõpsud tagasisidefunktsiooni ei käivita
- `fn(event)`：tagasisidefunktsioon, mis käivitub klõpsu korral välises piirkonnas
- Tagastab puhastusfunktsiooni, millega eemaldatakse ülemaailmne klõpsujälgimine
