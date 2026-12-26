# Kod pengesahan penerbangan nebula

Lihat petunjuk dinamik berwarna oren pada kad latar putih, seret pesawat di bahagian bawah untuk membidik UFO yang mempunyai corak sama, dan tahan untuk menembak. Terus membidik UFO yang sama selama 300 milisaat untuk tolak satu sel. Apabila dilepaskan, ditolak keluar, atau menukar sasaran, bahagian bar hayat yang belum ditolak akan memulih. Pada pusingan tolak kedua, UFO akan memilih satu daripada empat UFO lain secara rawak untuk bertukar kedudukan. Ikuti pinggir bersinar untuk membidik semula corak asal; tolak penuh empat sel untuk musnahkan. Setiap pusingan 25 saat. Bar kiraan detik beralih daripada hijau ke kuning; lima saat terakhir beralih ke merah dan berkelip ringan. Apabila sasaran salah dimusnahkan, pengesahan tidak lulus, atau tamat masa, kad latar putih memaparkan "Pengesahan Tidak Lulus". Klik "Klik di sini untuk pusingan baharu" untuk mendapatkan soalan baharu.

- Pada skrin sentuh, dua jari boleh digunakan serentak untuk membidik dan menembak. Pada desktop, seret pesawat menggunakan tetikus dan tahan F atau butang tembak untuk menembak.
- Jika mengambil soalan, menguraikan petunjuk, atau menunggu penghantaran melebihi 8 saat, operasi semasa dihentikan. Klik butang cuba semula untuk mendapatkan soalan baharu. Operasi yang telah dihantar tidak dihantar semula secara automatik.
- Apabila kehilangan fokus, pengesanan dan pelukisan dihentikan. Apabila menunggu pengaktifan tetingkap, butang mula dipaparkan; setelah fokus dipulihkan, permainan dilanjutkan secara automatik. Kiraan detik terus berjalan; jika tamat masa telah berlaku, pengguna masih berada di halaman cuba semula apabila kembali ke halaman.
- Panah oren menunjuk ke petunjuk SVG dwi dimensi. Corak zarah tiga dimensi di dalam UFO mula daripada sudut rawak dan berputar penuh mengikut paksi menegak, dipaparkan secara berulang. Permainan dirender melalui [Captcha3d](../Captcha3d); apabila menukar bahasa, soalan semasa, kedudukan bidikan, dan kemajuan dipelihara.

## Penyepaduan

```js
const [mount, open] = init(load, submit)
const unmount = mount(dom, onDone)
const passed = await open(signal)
```

- `load(signal)` mengembalikan `[id, hint, field]`. Nombor soalan ialah 16 bait, corak ialah SVG Blob, dan data permainan ialah Uint8Array.
- `submit(id, commands, trace, signal)` mengembalikan `[PASS]` atau `[RETRY]`. Respons gagal tidak disertakan soalan baharu. Pengecuali rangkaian dibuang terus.
- `commands` ialah satu bait setiap 50 milisaat. Jejaknya ialah `[jenis input, tempoh dalam milisaat, titik pensampelan]`, dan setiap titik mengandungi masa milisaat sejak penghantaran, koordinat mendatar dan menegak relatif kepada kanvas, serta penanda putus. Hanya penunjuk seluruh halaman yang direkodkan semasa aktiviti soalan ini, dengan maksimum 63 titik disimpan. Jika tiada peristiwa pergerakan diterima, senarai titik akan kosong.
- Panggil `unmount()` untuk membersihkan pendengar, animasi, alamat corak, dan permintaan yang belum selesai. Menutup tetingkap timbul akan mengembalikan false; jika berjaya, ia akan mengembalikan true.

Demo tempatan memanggil Wasm dalam Worker, sesuai untuk merasai cara pengendalian. Untuk pengesahan di bahagian pelayan, gunakan [Captcha.api](../Captcha.api).
