---
publish: false
---

# Antara Muka Binary Kapta Penerbangan

Laksanakan `bun run captcha` di direktori akar WebC untuk melancarkan perkhidmatan Bun setempat. Demo dan pelayan bersama satu fail Wasm.

```js
const [mount, open] = captcha('/captcha')
const drop = mount(dom, onDone)
```

- Untuk mengambil soalan, hantar POST ke `/captcha`. Respons mengandungi secara berturutan: nombor soalan 16 bait, panjang SVG 2 bait, SVG, dan data permainan 4333 bait. Data permainan terdiri daripada benih pergerakan 8 bait, arah awal 5 bait, dan data zarah berselang-seling 4320 bait. Setiap UFO mempunyai 288 zarah; setiap zarah diwakili dengan tiga bait untuk kedudukan tiga dimensi dan kecerahan. Pelayan main semula pelayaran, impak berterusan, dan lompatan berdasarkan benih yang disimpan dalam tiket; klien tidak perlu menghantar kedudukan atau peristiwa pemindahan.
- Pemeteraian menghantar nombor soalan, operand 2 bait, deskriptor lintasan 4 bait, operasi setiap bingkai, dan lintasan ke `/captcha/verify`. Kadar tetap 20 langkah sesaat, maksimum 500 langkah dan 63 titik lintasan. Kepala 22 bait ditambah operasi dan lintasan; keseluruhan pek maksimum 837 bait. Klien menghantar badan permintaan binari yang tidak dimampatkan dan mesti mempunyai `Content-Length`. Bit tertinggi setiap operasi mewakili tembakan; 7 bit lain mewakili kedudukan peluncur.
- Integer pelbagai bait menggunakan susunan hujung kecil; jenis mesej ialah `application/octet-stream`. Respons dimampatkan dengan gzip jika disokong. Jika pemeteraian lulus, kembali 204; jika gagal, kembali 422. Kedua-duanya tiada badan respons. Klien hanya mengambil soalan baharu selepas mengklik cuba semula. Setiap tiket hanya dipeterai sekali.
- Pelayan Bun menetapkan `maxRequestBodySize` kepada 837. Laluan pemeteraian menolak permintaan yang kurang panjang (411), permintaan melebihi had (413), dan permintaan dengan pengekodan kandungan (415). Wasm memeriksa bilangan langkah, masa, dan jumlah panjang sebelum main semula.
- Pelayan membaca `{ id, commands, trace, passed }` melalui callback pilihan `onTrace`. Demo menyimpan tiket dalam proses, tidak disambungkan ke sesi perniagaan.
