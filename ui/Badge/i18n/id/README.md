# Gaya lencana penghitung dan pil status

Badge pill mikro kaca semi-transparan bergaya murni (`.Badge`), memadukan latar belakang pastel, garis tepi tipis, dan kilau mikro di bagian atas; secara default menggunakan tata letak angka monospace `11px`, dilengkapi lima varian semantik bawaan: reguler, warna utama, sukses, peringatan, dan error.

## Poin Integrasi

Setelah mengimpor gaya, cukup tambahkan `Badge` ke node penghitung. Saat memperbarui jumlah, langsung ubah teksnya. Saat mengganti status, ganti kelas seperti `Ok`, `Err`, dan sebagainya. Tidak perlu inisialisasi maupun langganan. Saat menggunakan warna untuk menunjukkan status, tetap sertakan juga deskripsi teks.

## Contoh penggunaan

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Penjelasan kelas gaya

- `.Badge`: pill penghitung kaca dasar (tinggi `20px`, ukuran font `11px`), mengaktifkan angka monospace `tabular-nums`
- `.Badge.Main`: label dengan latar belakang dan garis tepi warna utama pastel
- `.Badge.Ok`: label dengan latar belakang dan garis tepi hijau pastel
- `.Badge.Warn`: label dengan latar belakang dan garis tepi amber pastel
- `.Badge.Err`: label dengan latar belakang dan garis tepi merah pastel
