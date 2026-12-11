# Gaya Lencana Kiraan dan Pil Status

Lencana pil minimalis tulen gaya (`.Badge`), susun atur angka monospaced secara lalai, dengan varian semantik standard, utama, berjaya dan amaran terbina dalam.

## Contoh Penggunaan

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Penerangan Kelas Gaya

- `.Badge`: Pil kiraan asas berwarna kelabu dengan bucu bulat, mengaktifkan angka monospaced `tabular-nums`
- `.Badge.Main`: Label status lutsinar berwarna biru utama
- `.Badge.Ok`: Label positif lutsinar berwarna hijau
- `.Badge.Err`: Label amaran lutsinar berwarna merah
