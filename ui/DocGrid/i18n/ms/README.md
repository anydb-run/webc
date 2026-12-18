# Rangka kerja susun atur selaras dokumen responsif dan halaman

Sistem grid responsif gaya tulen, menggunakan semula token susun atur `Lg` untuk menyediakan rangka luar selaras lebar maksimum `.PageW`, serta spesifikasi susun atur dokumen tiga lajur (`.DocGrid`) dan demonstrasi dua lajur (`.Col2`).

## Contoh Penggunaan

```js
import './ui/DocGrid/_.js'

const main = $div('PageW'),
  grid = $div('DocGrid WideSide')
```

## Penerangan Kelas Gaya

- `.PageW`: Guna semula `--w-max` (lalai `1360px`) dan `--pad-x`, selari dari segi piksel di kiri dan kanan dengan `.Nav` (kandungan seperti bar sisi tidak lagi memerlukan pampasan margin negatif)
- `.DocGrid`: Tiga lajur memenuhi `.PageW` (`--w-side` + `minmax(0, 1fr)` + `--w-toc`); pada skrin sempit, `.Toc` di sebelah kanan dilipat secara automatik dan diringkaskan kepada satu lajur
- `.DocGrid.NoSide`: Susun atur dua lajur tanpa navigasi di sebelah kiri
- `.DocGrid.NoToc`: Apabila tiada indeks di sebelah kanan, lajur kanan dibebaskan, membolehkan kawasan teks utama menggunakan lebar yang tinggal (serasi dengan gabungan `.WideSide` dan `.NoSide`)
- `.DocGrid.WideSide`: Meluaskan lajur kiri (`--w-side-wide`, sesuai untuk indeks kad garis masa); di bawah `860px` diringkaskan kepada satu lajur
- `.Col2`: Bekas pembahagi dua lajur dengan lebar sama (digunakan bersama sub-lajur `.Col`), menukar kepada satu lajur di bawah `900px`
