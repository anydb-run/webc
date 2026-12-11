# Canfod cyflwr mewnbwn bysellfwrdd a thrigio hygyrchedd

Darperir canfod elfennau mewnbwn golygadwy a phlygu gweithredu bysellfwrdd â Enter / Space, ar gyfer botymau addasiedig a bysellau byr cyffredinol.

## Enghraifft defnydd

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## Rhyngwyneb allforio

- `isEditable(el)`：Canfod a yw nod yn `INPUT`, `TEXTAREA`, `SELECT` neu ardal golygadwy
- `onKeyTap(el, fn)`：Plygu gweithredu bysellau `Enter` a `Space` i nodau botymau anbrodorol, a dychwelyd ffwythiant dadblegu
