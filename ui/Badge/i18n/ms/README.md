# Gaya Lencana Kiraan dan Pil Status

Tanda pil mikro kaca separuh lutsinar bergaya tulen (`.Badge`), menggabungkan latar berona pucat, bingkian nipis, dan kilau halus di bahagian atas; secara lalai menggunakan tipografi angka berlebar tetap `11px`, dengan lima variasi semantik terbina: biasa, utama, berjaya, amaran, dan ralat.

## Perkara penting untuk integrasi

Selepas mengimport gaya, tambahkan `Badge` pada nod kiraan. Apabila mengemas kini jumlah, ubah teks secara terus; apabila menukar status, tukar kepada kelas seperti `Ok` atau `Err` tanpa perlu memulakan atau melanggan. Apabila menggunakan warna untuk menunjukkan status, kekalkan juga keterangan teks.

## Contoh Penggunaan

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Penerangan Kelas Gaya

- `.Badge`: Pil kiraan kaca asas (tinggi `20px`, saiz fon `11px`), mengaktifkan angka berlebar tetap `tabular-nums`
- `.Badge.Main`: Label berlatar pucat warna utama dan berbingkian
- `.Badge.Ok`: Label berlatar pucat warna hijau dan berbingkian
- `.Badge.Warn`: Label berlatar pucat warna ambar dan berbingkian
- `.Badge.Err`: Label berlatar pucat warna merah dan berbingkian
