# Material dasar dan token desain kaca cair

Menyediakan token variabel visual dan tata letak CSS `:root` yang seragam untuk seluruh situs, serta kelas permukaan kaca cair semitransparan `.Lg`, dengan dukungan penimpaan variabel oleh host untuk menyesuaikan tema dan lebar halaman dalam sekali langkah.

## Contoh penggunaan

```js
const panel = $div('Lg')
```

## Variabel dan gaya bawaan

- Token warna: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Gradien permukaan dan tekstur judul: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`, serta gradien reuse yang didefinisikan secara terpusat: `--bg-ctl` (permukaan kaca tombol/pemilih), `--bg-err` (merah peringatan), `--bg-hint` (warna tema dengan transparansi ringan), `--bg-lift`/`--bg-lift-hot` (permukaan terangkat berwarna terang dan saat hover), `--bg-code` (latar kode); komponen langsung merujuknya dengan `var(--bg-*)`, tidak perlu lagi menulis gradien fallback masing-masing
- Token tata letak dan ritme: `--w-max` (lebar kontainer maksimum global, default `1360px`), `--pad-x` (`24px` untuk desktop / `16px` untuk seluler), `--sp-sec` (spasi atas judul bab `16px` / `14px` untuk seluler), `--nav-top` (offset atas bilah sisi menempel `68px`, otomatis beralih ke `16px` saat `:root.NavHide` dalam mode terlipat)
- Kelas gaya `.Lg`: latar belakang kaca buram transparan, bingkai tipis, dan sorotan atas di bagian dalam
