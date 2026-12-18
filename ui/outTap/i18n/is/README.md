# Smellaverðun utan við þátt

Fylgja með smellatburðum á síðunni; þegar smellt er utan tiltekins rótarnóts er afturkallunarfall keyrt. Hentar til að loka fljótandi lögum og fellilistum.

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
