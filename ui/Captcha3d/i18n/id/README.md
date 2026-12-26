---
publish: false
---

# Piring Terbang Kristal dan Jet Tempur Rel Lengkung

Demo game indie menampilkan lima piring terbang. Seret jet tempur untuk membidik, tahan untuk menembak. Setiap tembakan yang mengenai mengurangi satu bar energi, dan piring terbang akan menghindar secara horizontal.

```js
const game = Captcha3d(stage, field, onBreak, onExpire)
game.setActive(false)
game.drop()
```

- `field` adalah data berukuran 5761 byte yang dihasilkan oleh sisi penanya, berisi fase awal gerakan dan kecerahan pola yang disimpan secara berselang-seling. Komponen tidak terhubung dengan jawaban yang benar, legenda, atau jaringan.
- `onBreak(commands, input, x, y)` menerima catatan operasi, jenis input, dan posisi hancur. Sistem koordinatnya berukuran 1000 × 1200. Jika waktu habis, `onExpire()` akan dipicu. Hanya salah satu dari dua hasil yang akan dipicu.
- `setActive(false)` melepaskan tombol dan menghentikan penggambaran, tetapi waktu tetap berjalan. Gunakan `drop()` untuk melepas.
- WebGPU bertanggung jawab atas nebula, pantulan kristal, dan cangkang piring terbang. Jika efek dinamis dikurangi, perangkat hilang, atau WebGPU tidak tersedia, piring terbang datar, pola, dan operasi yang sama tetap dipertahankan.
- Teks disediakan oleh kamus komponen. Rel geser dan keterangan berbagi titik tengah horizontal yang sama. Saat bahasa diubah, teks, nama aksesibilitas, dan angka hitung mundur diperbarui di tempat.
