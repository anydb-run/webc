# Mendengarkan klik di luar elemen

Mendengarkan peristiwa klik pada halaman; memicu callback ketika target klik tidak berada di dalam simpul akar yang ditentukan. Cocok untuk menutup lapisan pop-up dan menu tarik-turun.

## Poin-poin integrasi

Teruskan root node yang perlu dilindungi dan `fn(event)`. Klik pada root node maupun node anaknya akan diabaikan. Saat overlay ditutup, panggil fungsi unbind yang dikembalikan; saat dibuka kembali, lakukan binding ulang agar overlay yang sudah tersembunyi tidak lagi merespons klik.

## Contoh penggunaan

```js
import { onOutTap } from './ui/outTap/_.js'

const un = onOutTap(menu_root, () => {
  closeMenu()
})
```

## Parameter dan nilai kembalian

- `root`: simpul wadah pembatas; klik di dalamnya tidak akan memicu callback
- `fn(event)`: fungsi callback yang dipicu saat area luar diklik
- Mengembalikan fungsi pembersihan untuk menghapus pendengar klik global
