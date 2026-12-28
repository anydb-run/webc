# Latar Belakang Kanvas Sutera Licin Tanpa Sambungan

Menyediakan latar belakang sutera licin berwarna putih kelabu muda yang seragam untuk seluruh tapak serta tetapan semula susun atur asas, yang boleh diguna semula untuk bekas kanvas bebas melalui `.Bg`.

## Nukhirat Akses

Di titik masuk aplikasi, import sekali sahaja `import './ui/Bg/_.js'` untuk menggunakan latar belakang dan peraturan fon bagi keseluruhan halaman. Untuk bekas setempat, gunakan kelas `Bg`. Tiada pemanggil balik pemasangan atau pengendalian nyahpasang.

## Contoh Penggunaan

```js
const canvas = $div('Bg')
```

## Penerangan Gaya

- Dalam `@layer base`, tetapkan secara seragam fon sans-serif boleh ubah global `t` untuk `html, :host`, skrol lancar dan penalaan halus fon, bagi mengelakkan penindasan keutamaan tempatan komponen
- Tetapkan secara automatik latar belakang viewport tetap `svg/bg.svg` dan warna dakwat utama `var(--c-ink, #111)` untuk `html, body`
- Konfigurasikan secara seragam fon monospaced `c` untuk `code, kbd, samp, pre` dan kelas utiliti `.Mono` (termasuk `.Mono > input` / `.Mono > textarea`), serta aktifkan `font-family: inherit` untuk kawalan borang
- Kelas gaya `.Bg` boleh digunakan secara langsung untuk isian latar belakang bagi blok setempat
