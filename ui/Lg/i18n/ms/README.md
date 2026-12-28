# Bahan asas dan token reka bentuk kaca cecair

Menyediakan token pemboleh ubah visual dan susun atur `:root` CSS yang seragam untuk seluruh laman web, serta kelas permukaan kaca cecair lutsinar `.Lg`, yang menyokong tetapan semula pemboleh ubah oleh hos untuk penyesuaian tema dan lebar halaman dengan satu klik.

## Perkara Penting Integrasi

Import `./ui/Lg/_.js` pada titik masuk komponen bahan kaca. Tambah kelas `Lg` terus pada bekas, atau rujuk pemboleh ubah berikut dalam gaya komponen. Penindihan tema diletakkan pada bekas yang sepadan; tiada keperluan untuk mendaftar balik JavaScript.

## Contoh penggunaan

```js
const panel = $div('Lg')
```

## Ikon Umum

Gunakan `mask-image` untuk merujuk `--ico-chevron` (anak panah berlipat), `--ico-check` (tanda semak) atau `--ico-clear` (ikon padam bulat), dan gunakan `currentColor` untuk mengikut warna teks. Anak panah berlipat secara lalai menghala ke kanan. Tetapkan `scale var(--ico-forward-x) 1` untuk ke hadapan, dan `scale var(--ico-back-x) 1` untuk kembali. Arah mengikut bekas terdekat yang mempunyai `dir="rtl"` atau `dir="ltr"`.

## Pemboleh ubah dan gaya terbina dalam

- Token warna：`--c-ink`、`--c-txt`、`--c-sub`、`--c-meta`、`--c-main`、`--c-ok`、`--c-err`、`--c-line`
- Gradien permukaan dan tekstur tajuk: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`, serta gradien boleh guna semula yang ditakrifkan secara seragam `--bg-ctl` (permukaan kaca butang/pemilih), `--bg-err` (merah amaran), `--bg-hint` (samaran warna tema), `--bg-lift`/`--bg-lift-hot` (permukaan terangkat berwarna cerah dan semasa tetikus di atas), `--bg-code` (latar kod); komponen merujuk terus menggunakan `var(--bg-*)`, tanpa perlu menulis gradien sandaran untuk setiap satu lagi
- Token susun atur dan irama: `--w-max` (lebar bekas maksimum global, lalai `1360px`), `--pad-x` (24px untuk desktop / 16px untuk mudah alih), `--sp-sec` (jarak kosong di atas tajuk bahagian `16px` / 14px untuk mudah alih), `--nav-top` (ofset atas bar sisi melekat `68px`, dalam keadaan tersembunyi `:root.NavHide` bertukar secara automatik kepada `16px`)
- `.Lg` menyediakan latar belakang kaca kabur separa lutsinar, sempadan nipis dan sorotan di bahagian atas.
- `.LgPanel` menyediakan sempadan, bayang-bayang dan had saiz tetingkap paparan untuk lapisan terapung turun. `.LgOption` menggunakan Flex untuk menjajarkan nama pilihan dan teks bantuan dalam lajur berasingan.
- `.LgEllipsis` memaparkan teks satu baris yang melebihi lebar yang tersedia sebagai elipsis. Apabila diletakkan dalam bekas Flex bersarang, tetapkan `min-width: 0` pada induk yang perlu mengecut.
