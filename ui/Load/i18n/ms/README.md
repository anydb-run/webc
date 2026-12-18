# Animasi Pemuatan CSS Tulen

Komponen animasi pemuatan gelang ringan bergaya tulen yang dibina berdasarkan token reka bentuk `Lg`, secara lalai menggunakan tona skala kelabu neutral yang terkawal (boleh ditindih melalui `--c-load`), menyesuaikan diri secara automatik dengan tetapan animasi pengurangan sensitiviti, tanpa sebarang eksport masa jalan JS.

## Contoh Penggunaan

```js
import './ui/Load/_.js'

const box = $div('LoadBox')
$add(box, $span('Load'))
```

## Penerangan Kelas Gaya

- `.Load`: Penunjuk pemuatan gelang lalai `24x24px`
- `.Load.Sm`: Penunjuk padat `16x16px` untuk saiz dalam baris atau butang
- `.Load.Big`: Penunjuk pemuatan menonjol `36x36px`
- `.LoadBox`: Bekas pemegang tempat berpusat (ketinggian minimum lalai `120px`), sering digunakan sebagai pemegang tempat sebelum kandungan tak segerak dipasang
