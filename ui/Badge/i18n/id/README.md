# Gaya lencana penghitung dan pil status

Lencana pil mikro kaca bergaya murni (`.Badge`), berbagi permukaan kaca (`--bg-ctl`), batas sehalus rambut, dan bayangan lembut dengan `.BtnC`/`.BtnP`. Secara default menggunakan tata letak angka monospasi, serta menyertakan varian semantik standar, warna utama, berhasil, dan peringatan.

## Poin Integrasi

Setelah mengimpor gaya, cukup tambahkan `Badge` ke node penghitung. Saat memperbarui jumlah, langsung ubah teksnya. Saat mengganti status, ganti kelas seperti `Ok`, `Err`, dan sebagainya. Tidak perlu inisialisasi maupun langganan. Saat menggunakan warna untuk menunjukkan status, tetap sertakan juga deskripsi teks.

## Contoh penggunaan

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Penjelasan kelas gaya

- `.Badge`: Pil hitung kaca dasar (tinggi `20px`), mengaktifkan angka monospasi dengan `tabular-nums`
- `.Badge.Main`: Label teks berbingkai warna utama
- `.Badge.Ok`: Label teks berbingkai hijau
- `.Badge.Err`: Label teks berbingkai merah
