# Vurdering av tastaturinndatastatus og utløysing for tilgjengelegheit

Tilhandlar avgjerding av redigerbare inndataelement og binding for Enter / Space-tasturaktivering, til bruk med eigne knappar og globale snarvegar.

## Bruksempel

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## Eksporterte grensesnitt

- `isEditable(el)`：Avgjer om noden er `INPUT`, `TEXTAREA`, `SELECT` eller eit redigerbart område
- `onKeyTap(el, fn)`：Binder `Enter`- og `Space`-tastane til utløysing for ikkje-native knappnodar og returnerer ein funksjon for å fjerne bindinga
