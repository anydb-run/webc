# Rangka kerja susun atur selaras dokumen responsif dan halaman

Sistem grid responsif gaya tulen, menggunakan semula token susun atur `Lg` untuk menyediakan rangka luar selaras lebar maksimum `.PageW`, serta spesifikasi susun atur dokumen tiga lajur (`.DocGrid`) dan demonstrasi dua lajur (`.Col2`).

## Perkara Penting untuk Integrasi

Di titik masuk halaman, imporkan gaya, dan letakkan nod sedia ada mengikut susunan bar sisi kiri, kandungan utama, dan direktori. Apabila tiada direktori, tambah `NoToc` pada bekas; apabila tiada bar sisi, tambah `NoSide`. Penukaran titik pemecah dikendalikan oleh CSS, halaman tidak perlu mendaftar pemerhati saiz tetingkap.

## Contoh Penggunaan

```js
import './ui/DocGrid/_.js'

const main = $div('PageW'),
  grid = $div('DocGrid WideSide')
```

## Penerangan Kelas Gaya

- `.PageW`: Guna semula `--w-max` (lalai `1360px`) dan `--pad-x`, selari dari segi piksel di kiri dan kanan dengan `.Nav` (kandungan seperti bar sisi tidak lagi memerlukan pampasan margin negatif)
- `.DocGrid` membolehkan kandungan utama mengisi baki lebar di antara kedua-dua bar sisi. Lebar maksimum bar sisi ialah `236px`, lebar maksimum direktori ialah `216px`, dan kedua-duanya dihadkan masing-masing kepada `34%` dan `24%` daripada lebar bekas. Apabila lebar tetingkap paparan tidak melebihi `1100px`, sembunyikan `.Toc` di sebelah kanan; apabila tidak melebihi `760px`, ringkaskan kepada satu lajur.
- `.DocGrid.NoSide`: Susun atur dua lajur tanpa navigasi di sebelah kiri
- `.DocGrid.NoToc`: Apabila tiada indeks di sebelah kanan, lajur kanan dibebaskan, membolehkan kawasan teks utama menggunakan lebar yang tinggal (serasi dengan gabungan `.WideSide` dan `.NoSide`)
- `.DocGrid.WideSide` meningkatkan lebar maksimum bar sisi kepada `252px`, sesuai untuk kad garis masa. Apabila lebar tetingkap paparan tidak melebihi `1180px`, sembunyikan direktori; apabila tidak melebihi `860px`, ringkaskan kepada satu lajur.
- `.Col2` menggunakan Flex untuk menjadikan dua sublajur `.Col` mempunyai lebar yang sama. Apabila lebar tetingkap paparan tidak melebihi `900px`, kedua-dua lajur disusun secara menegak.
