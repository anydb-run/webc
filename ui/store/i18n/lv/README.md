# Vietējās pastāvīgās atslēgu-vērtību lasīšana un rakstīšana

Droši ietver pārlūkprogrammas `localStorage` virkņu lasīšanu un rakstīšanu, nodrošinot saderību ar SSR vai vidēm bez glabāšanas atļaujām.

## Pievienošanās pamatprincipi

Ievadiet ne tukšu glabāšanas atslēgu un vērtības virkni. `storeRead(key)` atgriež tukšu virkni, ja ieraksti nav atrasti vai glabātuve nav pieejama. Ja nepieciešams saglabāt strukturētus datus, kodēšanas veidu izvēlas izsaukējs. Dažādiem komponentiem izmantojiet atsevišķas atslēgas, lai izvairītos no savstarpēju iestatījumu pārrakstīšanas.

## Lietošanas piemērs

```js
import { storeRead, storeWrite } from './ui/store/_.js'

const cur = storeRead('webc_pm')
storeWrite('webc_pm', 'bun')
```

## Eksportētā saskarne

- `storeRead(key)`: lasa virknes atslēgu-vērtību; ja glabāšana nav pieejama vai vērtība ir tukša, atgriež tukšu virkni
- `storeWrite(key, val)`: ieraksta virknes atslēgu-vērtību; ja `key` ir tukšs vai vide to neatbalsta, klusējoši izlaiž
