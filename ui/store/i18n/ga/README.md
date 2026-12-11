# Léamh agus scríobh eochair is luach áitiúil

Clúdach sábháilte ar léamh agus scríobh sreange `localStorage` an bhrabhsálaí, comhoiriúnach le SSR nó le timpeallachtaí gan cead stórála.

## Samplaí úsáide

```js
import { storeRead, storeWrite } from './ui/store/_.js'

const cur = storeRead('webc_pm')
storeWrite('webc_pm', 'bun')
```

## Comhéidín easpórtáilte

- `storeRead(key)`: Léann eochair is luach sreinge, agus má tá an timpeallacht gan stóráil nó má tá an luach folamh, aisíocann sreang fholamh
- `storeWrite(key, val)`: Scríobhann eochair is luach sreinge, má tá `key` folamh nó mura dtacaíonn an timpeallacht leis, léimníonn sé go ciún
