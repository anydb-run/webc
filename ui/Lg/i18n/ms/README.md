# Bahan asas dan token reka bentuk kaca cecair

Menyediakan token pemboleh ubah visual dan susun atur `:root` CSS yang seragam untuk seluruh laman web, serta kelas permukaan kaca cecair lutsinar `.Lg`, yang menyokong tetapan semula pemboleh ubah oleh hos untuk penyesuaian tema dan lebar halaman dengan satu klik.

## Contoh penggunaan

```js
const panel = $div('Lg')
```

## Pemboleh ubah dan gaya terbina dalam

- Token warna：`--c-ink`、`--c-txt`、`--c-sub`、`--c-meta`、`--c-main`、`--c-ok`、`--c-err`、`--c-line`
- Gradien permukaan dan tekstur tajuk：`--bg-glass`、`--bg-main`、`--bg-head`、`--sh-head`
- Token susun atur dan ritma：`--w-max`（lebar bekas maksimum global，lalai `1360px`）、`--inset-x`（pampasan jarak dalaman optik kapsul/bar sisi `21px`）、`--pad-x`（meja `24px` / mudah alih `16px`）、`--sp-sec`（ruang kosong di atas tajuk bab `16px` / mudah alih `14px`）、`--nav-top`（ofset atas bar sisi lekap `68px`，`:root.NavHide` keadaan tersembunyi bertukar secara automatik kepada `16px`）
- Kelas gaya `.Lg`: latar belakang kaca kabur lut sinar, bingkai nipis dan sorotan dalaman bahagian atas
