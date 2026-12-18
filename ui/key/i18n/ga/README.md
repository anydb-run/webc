# Breithniú ar Staid Ionchuir Méarchláir agus Spreagadh Rochtana

Soláthraítear breithniú ar eilimintí ionchuir in-aeagaithe agus nascadh gníomhachta méarchláir Enter / Space, le húsáid le cnaipe saincheapthe agus le haiseanna aicearra uilechoiteanna.

## Sampla Úsáide

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## Comhéadan Aschuir

- `isEditable(el)`: Breithníonn an bhfuil an nóid ina `INPUT`, `TEXTAREA`, `SELECT`, nó limistéar in-aeagaithe
- `onKeyTap(el, fn)`: Nascann sé spreagadh eochracha `Enter` agus `Space` do nóidí cnaipe nach ábhartha dúchasacha, agus filleann sé ar fheidhm dhísheachaint
