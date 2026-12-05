# Stakað létt skilaboðastika (styður venjulegt og villuástand)

Skilaboðastikur sýnast stakaðar í efra hægra horni skjásins, er hægt að loka handvirkt eða þær hverfa sjálfkrafa, og þær eru samhæfar við Web og Lynx.

## Dæmi um notkun

```js
import { toast, toastErr } from './Toast/_.js'

toast('Breytingar vistuðar', 3)
toastErr('Netfyrirspurn mistókst')
```

## Stiklar og útflutningar

- `toast(msg_or_render, timeout_s = 5, dom, cls)`: Sýnir skilaboðastikuna og skilar `close()`-fallinu til að loka henni; þegar `timeout_s = 0` lokast hún ekki sjálfkrafa
- `toastErr(msg_or_render, timeout_s = 5, dom)`: Sýnir skilaboðastiku með rauðu villuútliti
- Sjálfgefinn útflutningur er sá sami og `toast`
