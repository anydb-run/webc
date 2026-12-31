# Xwendin û nivîsandina key-value ya herêmî ya domdar

Xwendin û nivîsandina stringan a `localStorage` ya tarayînerê bi awayekî ewle dipêçîne; bi SSR an jî hawîrdorên bê destûra depokirinê re lihevhatî ye.

## Xalên girêdanê

Keya depokirinê ya nevalak û rêzika nirxê derbas bikin. `storeRead(key)` dema ku tomar tune be an depokirin neberdest be, rêzikeke vala vedigerîne. Dema ku daneyên avahîdar bên tomarkirin, aliyê bangker rêbaza kodkirinê hilbijêre. Pêkhateyên cuda keyên serbixwe bi kar bînin da ku tercîhên hev neyên sererastkirin.

## Mînakên bikaranînê

```js
import { storeRead, storeWrite } from './ui/store/_.js'

const cur = storeRead('webc_pm')
storeWrite('webc_pm', 'bun')
```

## Derxistina interfeysan

- `storeRead(key)`: key-valueya stringan dixwîne; di hawîrdoreke bê depokirinê an jî dema nirx vala be, stringeke vala vedigere
- `storeWrite(key, val)`: key-valueya stringan dinivîse; dema `key` vala be an hawîrdor piştgirî nede, bê deng tê paşguh kirin
