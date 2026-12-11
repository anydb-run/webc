# Deteksi Status Input Keyboard dan Pemicu Aksesibilitas

Menyediakan deteksi elemen input yang dapat diedit serta pengikatan aktivasi keyboard Enter / Space, untuk digunakan pada tombol kustom dan pintasan global.

## Contoh Penggunaan

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## Antarmuka Ekspor

- `isEditable(el)`: Menentukan apakah node merupakan `INPUT`, `TEXTAREA`, `SELECT`, atau area yang dapat diedit
- `onKeyTap(el, fn)`: Mengikat pemicu tombol `Enter` dan `Space` pada node tombol non-natif serta mengembalikan fungsi pelepasan ikatan
