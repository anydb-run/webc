# Teks Tiga Dimensi Multibahasa

Garis luar teks terjemahan dan label huruf digambar secara sinkron. Mula-mula terapkan arsiran diagonal pada lapisan dasar, angkat pelapis yang lebih pendek dan kerangka berongga lapisan atas yang lebih tinggi, kemudian injeksikan warna pekat dari bawah ke atas. Saat penyatuan, lapisan dasar memudar; arsiran hanya muncul di dalam goresan lapisan dasar, rongga huruf tetap transparan. Penjelajah menangani huruf, ligatur, dan pergantian baris; tinggi pengangkatan teks multi-baris dibatasi oleh batas atas glif aktual.

Cukup letakkan `.Brief` yang hanya berisi teks di sebelah [logo 3D](../../../Word3d/i18n/zh/README.md). Saat digunakan secara mandiri, host menyediakan perangkat, [parameter logo](../../../wgpu/draft/letter.js), dan loop frame.

```js
const [draw, dispose, hide, connect] = await Text3d(device, brief, pose)
connect(wake)
draw(progress, true)
```

- Sebelum inisialisasi, tulis tiga warna gradien teks dan warna dinding samping ke `pose`. Perbarui parameter dan panggil `draw(progress, force)` di setiap frame; progres penulisan berkisar antara 0 hingga 1. Perubahan ukuran, jenis huruf, dan terjemahan akan membangunkan host untuk menata ulang.
- Setelah canvas dikirim, mengambil alih node teks asli tanpa perlu menumpuk lapisan teks kedua. Panggil `hide()` saat host tidak terlihat atau untuk mengurangi efek dinamis, dan panggil `dispose()` saat di-unload. Konten teks kosong, konten multi-node, dan lingkungan yang tidak dapat membuat canvas akan tetap menggunakan tata letak asli.
- [Goresan Tionghoa](../../js/han.js) hanya mengatur urutan penampilan. Setiap pasangan angka heksadesimal secara berurutan mewakili koordinat horizontal dan vertikal, sedangkan spasi menandakan pengangkatan pena. Karakter yang tidak dikonfigurasi akan berkembang mengikuti bentuk glif dalam urutan bacaan, sementara ligatur dan simbol penggabungan mempertahankan tata letak baris penuh.
