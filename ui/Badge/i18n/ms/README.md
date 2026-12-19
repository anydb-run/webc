# Gaya Lencana Kiraan dan Pil Status

Lencana pil mikro kaca gaya tulen (`.Badge`), berkongsi permukaan kaca (`--bg-ctl`), bingkai halus dan bayang lembut dengan `.BtnC`/`.BtnP`, susun atur angka monospaced secara lalai, membina varian semantik biasa, utama, berjaya dan amaran.

## Perkara penting untuk integrasi

Selepas mengimport gaya, tambahkan `Badge` pada nod kiraan. Apabila mengemas kini jumlah, ubah teks secara terus; apabila menukar status, tukar kepada kelas seperti `Ok` atau `Err` tanpa perlu memulakan atau melanggan. Apabila menggunakan warna untuk menunjukkan status, kekalkan juga keterangan teks.

## Contoh Penggunaan

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Penerangan Kelas Gaya

- `.Badge`: Pil kiraan kaca asas (tinggi `20px`), mengaktifkan `tabular-nums` angka monospaced.
- `.Badge.Main`: Label teks berbingkai warna utama.
- `.Badge.Ok`: Label teks berbingkai hijau.
- `.Badge.Err`: Label teks berbingkai merah.
