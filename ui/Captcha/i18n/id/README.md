# Captcha Terbang Nebula

Perhatikan legenda animasi oranye pada kartu berlatar putih. Seret pesawat di bawah untuk membidik piringan terbang yang memiliki pola sama, lalu tahan untuk menembak. Membidik piringan terbang yang sama secara berkelanjutan selama 300 milidetik akan mengurangi satu sel nyawa. Saat melepaskan, menggeser, atau mengganti target, bagian sel nyawa yang belum terkurangi akan memantul kembali. Pada pengurangan nyawa kedua, piringan terbang akan menukar posisi dengan salah satu dari empat piringan lainnya secara acak. Ikuti tepi bercahaya untuk membidik ulang pola aslinya; kurangi empat sel penuh untuk menghancurkannya. Setiap ronde berlangsung 25 detik. Bilah hitung mundur berubah dari hijau ke kuning, lalu menjadi merah dengan kilatan ringan di 5 detik terakhir. Setelah menghancurkan target yang salah, verifikasi gagal, atau waktu habis, kartu berlatar putih menampilkan "Verifikasi Gagal". Klik "Klik di sini untuk main lagi" untuk mengambil soal baru.

- Pada layar sentuh, gunakan dua jari untuk membidik dan menembak sekaligus. Di desktop, seret pesawat dengan mouse, lalu tahan tombol F atau tombol tembak untuk menembak.
- Jika pengambilan soal, penguraian legenda, atau pengiriman menunggu lebih dari 8 detik, operasi saat ini akan dihentikan. Klik ulang untuk mengambil soal baru. Operasi yang sudah dikirim tidak akan dikirim ulang secara otomatis.
- Saat jendela kehilangan fokus, pengambilan sampel dan penggambaran berhenti. Saat menunggu aktivasi jendela, tombol mulai ditampilkan; setelah fokus dikembalikan, permainan melanjutkan otomatis. Hitung mundur tetap berjalan; jika sudah melewati batas waktu, saat kembali ke halaman Anda tetap akan berada di halaman pengulangan.
- Panah oranye menunjuk ke legenda SVG 2D. Pola partikel 3D di dalam piringan terbang mulai dari sudut acak, berotasi satu putaran penuh mengelilingi poros vertikal, dan ditampilkan secara berulang. Permainan dirender melalui [Captcha3d](../Captcha3d); saat pergantian bahasa, soal, posisi bidikan, dan progres saat ini akan tetap dipertahankan.

## Integrasi

```js
const [mount, open] = init(load, submit)
const unmount = mount(dom, onDone)
const passed = await open(signal)
```

- `load(signal)` mengembalikan `[id, hint, field]`. Nomor soal berukuran 16 byte, ilustrasi berupa Blob SVG, dan data game berupa Uint8Array.
- `submit(id, commands, trace, signal)` mengembalikan `[PASS]` atau `[RETRY]`. Respons kegagalan tidak menyertakan soal baru. Kesalahan jaringan langsung dilempar.
- `commands` terdiri dari satu byte setiap 50 milidetik. Jejak berupa `[tipe input, durasi milidetik, titik sampel]`, setiap titik mencakup milidetik sejak pengumpulan, koordinat horizontal dan vertikal relatif terhadap kanvas, serta penanda jeda. Penunjuk seluruh halaman hanya dicatat selama periode soal ini, maksimal 63 titik. Jika tidak ada peristiwa pergerakan diterima, daftar titik kosong.
- Panggil `unmount()` untuk membersihkan listener, animasi, alamat ilustrasi, dan permintaan yang belum selesai. Menutup pop-up mengembalikan false; saat lulus mengembalikan true.

Demo lokal memanggil Wasm di dalam Worker, cocok untuk merasakan pengoperasiannya. Jika perlu verifikasi di sisi server, gunakan [Captcha.api](../Captcha.api).
