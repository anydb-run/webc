# Latar Belakang Kanvas Sutra Lembut Tanpa Sambungan

Menyediakan latar belakang sutra lembut berwarna abu-abu keputihan yang seragam di seluruh situs serta pengatur ulang tata letak dasar, dapat digunakan kembali untuk wadah kanvas independen melalui `.Bg`.

## Poin utama integrasi

Di titik masuk aplikasi, cukup impor sekali `import './ui/Bg/_.js'` untuk menerapkan aturan latar belakang dan font ke seluruh halaman. Untuk kontainer lokal, gunakan kelas `Bg`. Tidak ada callback mount maupun handle unmount.

## Contoh Penggunaan

```js
const canvas = $div('Bg')
```

## Deskripsi Gaya

- Di dalam `@layer base`, atur secara seragam font sans-serif variabel global `t` untuk `html, :host`, gulir mulus, dan penyesuaian font, agar tidak menimpa spesifisitas lokal komponen
- Secara otomatis atur latar belakang viewport tetap `svg/bg.svg` dan warna tinta utama `var(--c-ink, #111)` untuk `html, body`
- Konfigurasikan secara seragam font monospaced `c` untuk `code, kbd, samp, pre` dan kelas utilitas `.Mono` (termasuk `.Mono > input` / `.Mono > textarea`), serta aktifkan `font-family: inherit` untuk kontrol formulir
- Kelas gaya `.Bg` dapat langsung digunakan untuk mengisi latar belakang pada blok lokal
