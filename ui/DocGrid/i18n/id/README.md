# Kerangka Tata Letak Perataan Dokumen Responsif dan Halaman

Sistem kisi responsif berbasis gaya murni, menggunakan kembali token tata letak `Lg` untuk menyediakan kerangka luar perataan lebar maksimum `.PageW`, spesifikasi tata letak dokumen tiga kolom (`.DocGrid`), dan presentasi dua kolom (`.Col2`).

## Poin-poin Integrasi

Impor stylesheet di titik masuk halaman, lalu tempatkan node yang sudah ada mengikuti urutan bilah sisi kiri, konten utama, dan daftar isi. Jika tidak ada daftar isi, tambahkan `NoToc` pada kontainer; jika tidak ada bilah sisi, tambahkan `NoSide`. Peralihan breakpoint ditangani CSS, sehingga halaman tidak perlu mendaftarkan listener perubahan ukuran jendela.

## Contoh Penggunaan

```js
import './ui/DocGrid/_.js'

const main = $div('PageW'),
  grid = $div('DocGrid WideSide')
```

## Penjelasan Kelas Gaya

- `.PageW`: Gunakan ulang `--w-max` (default `1360px`) dan `--pad-x`, menjaga perataan piksel-level dengan `.Nav` di sisi kiri dan kanan (konten seperti sidebar tidak perlu lagi kompensasi margin negatif)
- `.DocGrid` membuat konten utama mengisi sisa lebar di antara kedua bilah sisi. Lebar maksimum bilah sisi `236px`, daftar isi `216px`, dan masing-masing dibatasi hingga `34%` dan `24%` dari lebar kontainer. Saat lebar viewport tidak melebihi `1100px`, `.Toc` di sisi kanan disembunyikan; tidak melebihi `760px` maka layout menyatu menjadi satu kolom.
- `.DocGrid.NoSide`：Tata letak dua kolom saat tidak ada navigasi di sisi kiri
- `.DocGrid.NoToc`: Saat tidak ada daftar isi di sisi kanan, kolom kanan dilepaskan sehingga area konten utama dapat memanfaatkan sisa lebar (mendukung kombinasi dengan `.WideSide` dan `.NoSide`)
- `.DocGrid.WideSide` menaikkan lebar maksimum bilah sisi menjadi `252px`, cocok untuk kartu timeline. Saat lebar viewport tidak melebihi `1180px`, daftar isi disembunyikan; tidak melebihi `860px` maka layout menyatu menjadi satu kolom.
- `.Col2` menggunakan Flex agar dua subkolom `.Col` memiliki lebar yang sama. Saat lebar viewport tidak melebihi `900px`, kedua kolom tersusun vertikal.
