# CAPTCHA Klik Biner Pelbagai Pusingan

Komponen CAPTCHA klik berasaskan protokol pengekodan binari `@i18n.site/icode`, dengan sokongan terbina untuk `POST /captcha` bagi mendapatkan cabaran, penyegaran semula di lokasi sedia ada apabila gagal, penukaran masa nyata berbilang bahasa, dan barisan pop timbul bersiri FIFO; serasi dengan perisian tengah CAPTCHA bahagian pelayan rangka kerja `hix` serta pengesahan aktif `reqCap`.

- Pemasangan: `Captcha(dom, onSubmit, opt_li?)` mengembalikan fungsi nyahpasang. Bingkai `Challenge` diperoleh melalui permintaan `POST` ke `CAP_PATH` (lalai `/captcha`); selepas klik selesai, `(Seed, Vec<(u16, u16)>)` yang telah dikodkan akan memanggil `onSubmit(frame, signal)`: jika `Uint8Array` dikembalikan, cabaran disegarkan semula di lokasi sedia ada; jika `false` dikembalikan, cabaran diperoleh semula; jika `true` atau `undefined` dikembalikan, status selesai dicapai dan `CAP_DONE` dicetuskan.
- Pop timbul: `captchaOpen(onSubmit, opt_li?)` menjalankan CAPTCHA dalam pop timbul kaca dan menyalurkan `onSubmit` secara langsung; apabila selesai, ia mengembalikan `true`, manakala jika pop timbul ditutup atau dibatalkan oleh `CAP_SIGNAL` luaran, ia mengembalikan `undefined`.
- Integrasi: `captchaSolver(opt_li?)` mengembalikan pemproses pop timbul bersiri FIFO `[handler, abort]`; `captchaSolve` ialah instans lalai yang boleh disalurkan terus ke `netConf([[NET_ON_CAPTCHA, captchaSolve]])`. Apabila beberapa permintaan CAPTCHA dicetuskan secara serentak, pop timbul akan dibuka satu persatu mengikut prinsip siapa datang dahulu, dia dilayani dahulu; jika panggilan yang menunggu dalam barisan dibatalkan oleh `AbortSignal`, ia akan keluar serta-merta tanpa mengganggu pop timbul semasa. Pembatalan panggilan aktif semasa atau penutupan pop timbul akan beralih ke item menunggu seterusnya.
- Pengekodan dan penyahkodan: `js/codec.js` menggunakan semula `challengeDecode` dan `clickEncode` yang dieksport oleh `@i18n.site/icode`, dengan koordinat dihantar terus sebagai tatasusunan nombor.

## Pemalar pilihan (`[[kunci, nilai], ...]`)

- `CAP_PATH`: Laluan atau alamat `POST` untuk mendapatkan bingkai cabaran, lalai `/captcha`.
- `CAP_CHALLENGE`: Bingkai cabaran binari `Uint8Array` pilihan untuk dimuatkan terlebih dahulu; jika gagal dinyahkod, ia akan kembali secara automatik ke `CAP_PATH`.
- `CAP_DOM`: Nod bekas pilihan untuk memasang pop timbul.
- `CAP_SIGNAL`: `AbortSignal` pilihan; apabila dibatalkan, ia akan menutup pop timbul dan membatalkan permintaan yang sedang berjalan.
- `CAP_DONE`: Panggilan balik pilihan untuk status selesai, dicetuskan selepas paparan status lulus berakhir.
- `SOLVER_FN` / `SOLVER_ABORT`: Pemalar indeks bagi tupel yang dikembalikan oleh `captchaSolver()`.
