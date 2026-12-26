---
publish: false
---

# Antarmuka Biner Captcha Penerbangan

Jalankan `bun run captcha` di direktori root WebC untuk memulai layanan Bun lokal. Demo dan server menggunakan satu file Wasm yang sama.

```js
const [mount, open] = captcha('/captcha')
const drop = mount(dom, onDone)
```

- Mengambil soal dengan POST ke `/captcha`. Respons berurutan: 16 byte nomor soal, 2 byte panjang SVG, SVG, dan 4333 byte data game. Data game terdiri dari 8 byte seed gerak, 5 byte orientasi awal, dan 4320 byte data partikel interleaved. Setiap piringan terbang memiliki 288 partikel, masing-masing direpresentasikan dengan tiga byte untuk posisi tiga dimensi dan kecerahan. Server me-replay jelajah, hit berkelanjutan, dan lompat berdasarkan seed yang disimpan pada tiket; klien tidak perlu mengirimkan posisi atau peristiwa teletransportasi.
- Verifikasi dengan mengirim nomor soal, 2 byte jumlah operasi, 4 byte deskriptor lintasan, operasi per-bingkai, dan lintasan ke `/captcha/verify`. 20 langkah per detik tetap, maksimal 500 langkah dan 63 titik lintasan. Header 22 byte ditambah operasi dan lintasan, total paket maksimal 837 byte. Klien mengirim body request biner tanpa kompresi dan harus menyertakan `Content-Length`. Bit tertinggi setiap operasi menunjukkan menembak, 7 bit lainnya menunjukkan posisi slider.
- Integer multi-byte menggunakan little-endian, tipe pesan `application/octet-stream`. Jika mendukung gzip, respons dikompresi. Validasi berhasil mengembalikan 204, gagal mengembalikan 422. Keduanya tanpa body respons. Klien baru mengambil soal ulang setelah mengklik coba lagi. Setiap tiket hanya divalidasi satu kali.
- Layanan Bun mengaturlah `maxRequestBodySize` menjadi 837. Rute verifikasi menolak request tanpa panjang (411), request melebihi batas (413), dan request dengan content encoding (415). Wasm memeriksa jumlah langkah, durasi, dan total panjang sebelum replay.
- Server membaca `{ id, commands, trace, passed }` melalui callback opsional `onTrace`. Demo menyimpan tiket dalam proses, belum terintegrasi ke sesi bisnis.
