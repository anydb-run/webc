# Material dasar dan token desain kaca cair

Menyediakan token variabel visual dan tata letak CSS `:root` yang seragam untuk seluruh situs, serta kelas permukaan kaca cair semitransparan `.Lg`, dengan dukungan penimpaan variabel oleh host untuk menyesuaikan tema dan lebar halaman dalam sekali langkah.

## Poin-Poin Integrasi

Di bagian masuk komponen dengan material kaca, impor `./ui/Lg/_.js`. Langsung tambahkan kelas `Lg` ke kontainer, atau rujuk variabel berikut dalam gaya komponen. Penimpaan tema diterapkan pada kontainer yang bersangkutan, tanpa perlu mendaftarkan callback JavaScript.

## Contoh penggunaan

```js
const panel = $div('Lg')
```

## Ikon Umum

Gunakan `mask-image` untuk merujuk `--ico-chevron` (panah zigzag), `--ico-check` (centang), atau `--ico-clear` (hapus melingkar), dengan `currentColor` agar mengikuti warna teks. Panah zigzag secara default menghadap ke kanan. Atur `scale var(--ico-forward-x) 1` untuk maju, dan `scale var(--ico-back-x) 1` untuk kembali. Arah mengikuti kontainer `dir="rtl"` atau `dir="ltr"` terdekat.

## Variabel dan gaya bawaan

- Token warna: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Gradien permukaan dan tekstur judul: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`, serta gradien reuse yang didefinisikan secara terpusat: `--bg-ctl` (permukaan kaca tombol/pemilih), `--bg-err` (merah peringatan), `--bg-hint` (warna tema dengan transparansi ringan), `--bg-lift`/`--bg-lift-hot` (permukaan terangkat berwarna terang dan saat hover), `--bg-code` (latar kode); komponen langsung merujuknya dengan `var(--bg-*)`, tidak perlu lagi menulis gradien fallback masing-masing
- Token tata letak dan ritme: `--w-max` (lebar kontainer maksimum global, default `1360px`), `--pad-x` (`24px` untuk desktop / `16px` untuk seluler), `--sp-sec` (spasi atas judul bab `16px` / `14px` untuk seluler), `--nav-top` (offset atas bilah sisi menempel `68px`, otomatis beralih ke `16px` saat `:root.NavHide` dalam mode terlipat)
- `.Lg` menyediakan latar belakang kaca buram semi-transparan, batas tipis, dan sorotan di bagian atas.
- `.LgPanel` menyediakan batas, bayangan, dan pembatasan ukuran viewport untuk lapisan melayang yang turun. `.LgOption` menggunakan Flex untuk menyelaraskan nama opsi dan teks pendukung dalam kolom terpisah.
- `.LgEllipsis` menampilkan teks satu baris yang melebihi lebar yang tersedia sebagai elipsis. Saat ditempatkan di dalam kontainer Flex bersarang, atur `min-width: 0` pada induk yang perlu menyusut.
