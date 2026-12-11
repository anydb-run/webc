# Klaviatūros įvesties būsenos nustatymas ir prieinamumo veiksmų sužadinimas

Suteikia redaguojamų įvesties elementų nustatymą ir Enter / Space klavišų aktyvavimo sujungimą, skirtą pasirinktiniams mygtukams ir visuotiniams klavišų deriniams.

## Naudojimo pavyzdys

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## Eksportuojami metodai

- `isEditable(el)`：nustato, ar mazgas yra `INPUT`, `TEXTAREA`, `SELECT` arba redaguojama sritis
- `onKeyTap(el, fn)`：priskiria `Enter` ir `Space` klavišų sužadinimą nenuorodiniams mygtukams ir grąžina funkciją, atšaukiančią šį susiejimą
