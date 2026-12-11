# Gaya lencana penghitung dan pil status

Lencana pil minimalis dengan gaya murni (`.Badge`), secara default menggunakan tata letak angka monospaced, dengan varian semantik standar, utama, sukses, dan peringatan yang sudah terintegrasi.

## Contoh penggunaan

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Penjelasan kelas gaya

- `.Badge`: Pil penghitung dasar berwarna abu-abu dengan sudut membulat, mengaktifkan angka monospaced `tabular-nums`
- `.Badge.Main`: Label status transparan berwarna biru utama
- `.Badge.Ok`: Label positif transparan berwarna hijau
- `.Badge.Err`: Label peringatan transparan berwarna merah
