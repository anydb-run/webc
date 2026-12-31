# Toki-betiko iraunkorrako balio-klabeen irakurketa eta idazketa

Nabigatzaileko `localStorage`-eko katen irakurketa eta idazketa modu seguruan kapsulatu egiten du, SSR edo biltegiratze-baimenik gabeko inguruneekin bateragarria izanik.

## Konexio-puntuak

Pasatu biltegiratze-klabe hutsa ez den bat eta balio-kate bat. `storeRead(key)`-k kate hutsa itzultzen du erregistroa ez dagoenean edo biltegiratzea erabilgarri ez dagoenean. Datu egituratuak gordetzeak behar direnean, deitzaileak kodetze-modua aukeratuko du. Osagai desberdinek klabe independenteak erabiliko dituzte, elkarren hobespenak gainidaztea saihesteko.

## Erabilera-adibideak

```js
import { storeRead, storeWrite } from './ui/store/_.js'

const cur = storeRead('webc_pm')
storeWrite('webc_pm', 'bun')
```

## Esportatutako interfazeak

- `storeRead(key)`: kate-formako balio-klabea irakurtzen du; biltegiratze-ingurunerik ez dagoenean edo balioa hutsa dagoenean, kate hutsa itzultzen du
- `storeWrite(key, val)`: kate-formako balio-klabea idazten du; `key` hutsa dagoenean edo inguruneak onartzen ez duenean, isilean saltatzen du
