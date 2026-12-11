# Material dasar dan token desain kaca cair

Menyediakan token variabel visual dan tata letak CSS `:root` yang seragam untuk seluruh situs, serta kelas permukaan kaca cair semitransparan `.Lg`, dengan dukungan penimpaan variabel oleh host untuk menyesuaikan tema dan lebar halaman dalam sekali langkah.

## Contoh penggunaan

```js
const panel = $div('Lg')
```

## Variabel dan gaya bawaan

- Token warna: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Gradien permukaan dan tekstur judul: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`
- Token tata letak dan ritme: `--w-max` (lebar maksimum kontainer global, default `1360px`), `--inset-x` (kompensasi padding optis kapsul/bilah samping `21px`), `--pad-x` (desktop `24px` / perangkat seluler `16px`), `--sp-sec` (ruang kosong di atas judul bagian `16px` / perangkat seluler `14px`), `--nav-top` (offset atas bilah samping sticky `68px`, otomatis berubah menjadi `16px` saat `:root.NavHide` dalam keadaan diciutkan)
- Kelas gaya `.Lg`: latar belakang kaca buram transparan, bingkai tipis, dan sorotan atas di bagian dalam
