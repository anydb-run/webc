# Näppäimistön syöttötilan tunnistus ja saavutettavuuskäynnistys

Tarjoaa muokattavien syöteelementtien tunnistuksen sekä Enter- ja Space-näppäimien aktivoimisen sitomisen mukautettuihin painikkeisiin ja globaaleihin pikanäppäimiin.

## Käyttöesimerkki

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## Viedyt rajapinnat

- `isEditable(el)`: Tarkistaa, onko solmu tyyppiä `INPUT`, `TEXTAREA`, `SELECT` tai muokattava alue
- `onKeyTap(el, fn)`: Sitoo ei-natiiville painikesolmulle `Enter`- ja `Space`-näppäimillä käynnistyvän toiminnon ja palauttaa irtisidontafunktion
