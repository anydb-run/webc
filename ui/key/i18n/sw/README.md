# Kutambua hali ya uingizaji wa kibodi na kukokota upatikanaji

Hutoa utambuzi wa vipengele vya uingizaji vinavyohaririwa na uunganishaji wa vikokoto vya kibodi Enter / Space, kwa vitufe vya kipekee na mifumo ya upesi ya jumla.

## Mfano wa matumizi

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## Mifumo ya kutoa nje

- `isEditable(el)`: Hutambua kama nodi ni `INPUT`, `TEXTAREA`, `SELECT` au eneo linalohaririwa
- `onKeyTap(el, fn)`: Huunganisha vikokoto vya `Enter` na `Space` kwenye nodi zisizo vitufe vya asili na hurudisha msingizio wa kutenga uunganishaji
