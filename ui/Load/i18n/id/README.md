# Animasi pemuatan CSS murni

Komponen animasi pemuatan cincin ringan berbasis gaya murni yang diimplementasikan dengan token desain `Lg`, secara default menggunakan skema warna abu-abu netral yang terkendali (dapat ditimpa melalui `--c-load`), otomatis menyesuaikan pengaturan animasi yang dikurangi gerak, tanpa ekspor runtime JS apa pun.

## Contoh penggunaan

```js
import './ui/Load/_.js'

const box = $div('LoadBox')
$add(box, $span('Load'))
```

## Penjelasan kelas gaya

- `.Load`: Indikator pemuatan cincin default berukuran `24x24px`
- `.Load.Sm`: Indikator ringkas berukuran `16x16px` untuk inline atau tombol
- `.Load.Big`: Indikator pemuatan mencolok berukuran `36x36px`
- `.LoadBox`: Wadah placeholder terpusat (tinggi minimum default `120px`), sering digunakan sebagai placeholder sebelum konten asinkron dipasang
