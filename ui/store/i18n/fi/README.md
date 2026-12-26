# Paikallinen pysyvä avain–arvon luku ja kirjoitus

Turvallinen kääre selaimen `localStorage`-merkkijonojen lukemiseen ja kirjoittamiseen; yhteensopiva SSR-ympäristöjen tai ympäristöjen kanssa, joissa tallennusoikeuksia ei ole.

## Liitäntö – keskeiset kohdat

Syötettävän tallennusavaimen ja arvon merkkijonon tulee olla tyhjää poikkeavia. `storeRead(key)` palauttaa tyhjän merkkijonon, jos tietuetta ei ole olemassa tai tallennus ei ole käytettävissä. Kun strukturoitua dataa on tallennettava, kutsujan on valittava koodausmenetelmä. Eri komponenttien on käytettävä omia avaimiaan, jotta niiden preferenssit eivät ylikirjoita toisiaan.

## Käyttöesimerkki

```js
import { storeRead, storeWrite } from './ui/store/_.js'

const cur = storeRead('webc_pm')
storeWrite('webc_pm', 'bun')
```

## Viedyt rajapinnat

- `storeRead(key)`: Lue merkkijonoavaimen arvo; palauttaa tyhjän merkkijonon, jos tallennusympäristö puuttuu tai arvo on tyhjä
- `storeWrite(key, val)`: Kirjoita merkkijonoavaimen arvo; ohittaa hiljaa, jos `key` on tyhjä tai ympäristö ei tue tallennusta
