# Bahan asas dan token reka bentuk kaca cecair

Menyediakan token pemboleh ubah visual dan susun atur `:root` CSS yang seragam untuk seluruh laman web, serta kelas permukaan kaca cecair lutsinar `.Lg`, yang menyokong tetapan semula pemboleh ubah oleh hos untuk penyesuaian tema dan lebar halaman dengan satu klik.

## Contoh penggunaan

```js
const panel = $div('Lg')
```

## Pemboleh ubah dan gaya terbina dalam

- Token warna：`--c-ink`、`--c-txt`、`--c-sub`、`--c-meta`、`--c-main`、`--c-ok`、`--c-err`、`--c-line`
- Gradien permukaan dan tekstur tajuk: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`, serta gradien boleh guna semula yang ditakrifkan secara seragam `--bg-ctl` (permukaan kaca butang/pemilih), `--bg-err` (merah amaran), `--bg-hint` (samaran warna tema), `--bg-lift`/`--bg-lift-hot` (permukaan terangkat berwarna cerah dan semasa tetikus di atas), `--bg-code` (latar kod); komponen merujuk terus menggunakan `var(--bg-*)`, tanpa perlu menulis gradien sandaran untuk setiap satu lagi
- Token susun atur dan irama: `--w-max` (lebar bekas maksimum global, lalai `1360px`), `--pad-x` (24px untuk desktop / 16px untuk mudah alih), `--sp-sec` (jarak kosong di atas tajuk bahagian `16px` / 14px untuk mudah alih), `--nav-top` (ofset atas bar sisi melekat `68px`, dalam keadaan tersembunyi `:root.NavHide` bertukar secara automatik kepada `16px`)
- Kelas gaya `.Lg`: latar belakang kaca kabur lut sinar, bingkai nipis dan sorotan dalaman bahagian atas
