# Paikallinen pysyvä avain–arvon luku ja kirjoitus

Turvallinen kääre selaimen `localStorage`-merkkijonojen lukemiseen ja kirjoittamiseen; yhteensopiva SSR-ympäristöjen tai ympäristöjen kanssa, joissa tallennusoikeuksia ei ole.

## Käyttöesimerkki

```js
import { storeRead, storeWrite } from './ui/store/_.js'

const cur = storeRead('webc_pm')
storeWrite('webc_pm', 'bun')
```

## Viedyt rajapinnat

- `storeRead(key)`: Lue merkkijonoavaimen arvo; palauttaa tyhjän merkkijonon, jos tallennusympäristö puuttuu tai arvo on tyhjä
- `storeWrite(key, val)`: Kirjoita merkkijonoavaimen arvo; ohittaa hiljaa, jos `key` on tyhjä tai ympäristö ei tue tallennusta
