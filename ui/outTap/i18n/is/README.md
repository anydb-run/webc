# Smellaverðun utan við þátt

Fylgja með smellatburðum á síðunni; þegar smellt er utan tiltekins rótarnóts er afturkallunarfall keyrt. Hentar til að loka fljótandi lögum og fellilistum.

## Lykilatriði inntengingar

Sendu inn rótarnótuna sem þarf að vernda og `fn(event)`. Smellir innan rótarnótarinnar og undirnóta hennar verða hunsaðir. Þegar sprettigluggi er lokaður skal kalla aftengingarfallið sem skilað er, og þegar hann er opnaður aftur skal binda á ný, til að koma í veg fyrir að sprettigluggur sem þegar er falið haldi áfram að bregðast við smulum.

## Notkunardæmi

```js
import { onOutTap } from './ui/outTap/_.js'

const un = onOutTap(menu_root, () => {
  closeMenu()
})
```

## Stiklar og skilarvildi

- `root`: Markaðarhnútur sem afmörkar sviðið; smellir innan hans valda ekki afturkalli
- `fn(event)`: Afturkallunarfall sem keyrir þegar smellt er á svæði utan markaðarhnútsins
- Skilar hreinsunarfalli sem fjarlægir alheimsfylgd eftir smella
