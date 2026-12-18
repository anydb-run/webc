# Kerangka Tata Letak Perataan Dokumen Responsif dan Halaman

Sistem kisi responsif berbasis gaya murni, menggunakan kembali token tata letak `Lg` untuk menyediakan kerangka luar perataan lebar maksimum `.PageW`, spesifikasi tata letak dokumen tiga kolom (`.DocGrid`), dan presentasi dua kolom (`.Col2`).

## Contoh Penggunaan

```js
import './ui/DocGrid/_.js'

const main = $div('PageW'),
  grid = $div('DocGrid WideSide')
```

## Penjelasan Kelas Gaya

- `.PageW`: Gunakan ulang `--w-max` (default `1360px`) dan `--pad-x`, menjaga perataan piksel-level dengan `.Nav` di sisi kiri dan kanan (konten seperti sidebar tidak perlu lagi kompensasi margin negatif)
- `.DocGrid`: Tiga kolom memenuhi `.PageW` (`--w-side` + `minmax(0, 1fr)` + `--w-toc`); pada layar sempit, `.Toc` di sisi kanan otomatis terlipat dan menyatu menjadi satu kolom
- `.DocGrid.NoSide`：Tata letak dua kolom saat tidak ada navigasi di sisi kiri
- `.DocGrid.NoToc`: Saat tidak ada daftar isi di sisi kanan, kolom kanan dilepaskan sehingga area konten utama dapat memanfaatkan sisa lebar (mendukung kombinasi dengan `.WideSide` dan `.NoSide`)
- `.DocGrid.WideSide`: Memperlebar kolom kiri (`--w-side-wide`, cocok untuk daftar isi kartu linimasa); di bawah `860px` menyatu menjadi satu kolom
- `.Col2`：Wadah pembagi dua kolom dengan lebar sama (digunakan bersama sub-kolom `.Col`), berubah menjadi satu kolom di bawah `900px`
