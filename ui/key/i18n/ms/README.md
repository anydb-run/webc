# Pengesanan status input papan kekunci dan pencetusan aksesibiliti

Menyediakan penentuan elemen input yang boleh disunting serta pengikatan pengaktifan papan kekunci Enter / Space, untuk kegunaan butang tersuai dan kekunci pintasan global.

## Contoh penggunaan

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## Antara muka eksport

- `isEditable(el)`: Menentukan sama ada nod ialah `INPUT`, `TEXTAREA`, `SELECT` atau kawasan yang boleh disunting
- `onKeyTap(el, fn)`: Mengikat pencetusan kekunci `Enter` dan `Space` pada nod butang bukan asli dan mengembalikan fungsi pelepasan ikatan
