# Captcha Pilihan Biner Multi-Putar

Komponen verifikasi captcha berbasis klik yang menggunakan protokol pengodean biner `@i18n.site/icode`, dengan fitur bawaan pengambilan tantangan `POST /captcha`, penyegaran di tempat saat gagal, peralihan multibahasa real-time, dan antrean pop-up serial FIFO. Kompatibel dengan middleware verifikasi captcha sisi server kerangka kerja `hix` dan verifikasi aktif `reqCap`.

- Pemasangan: `Captcha(dom, onSubmit, opt_li?)` mengembalikan fungsi pelepasan. Melalui permintaan `POST` ke `CAP_PATH` (default `/captcha`), frame `Challenge` diperoleh; setelah klik selesai, `(Seed, Vec<(u16, u16)>)` dikodekan dan memanggil `onSubmit(frame, signal)`: mengembalikan `Uint8Array` berarti menyegarkan tantangan di tempat, mengembalikan `false` berarti mengambil tantangan kembali, mengembalikan `true` atau `undefined` berarti masuk ke status selesai dan memicu `CAP_DONE`
- Pop-up: `captchaOpen(onSubmit, opt_li?)` menjalankan verifikasi captcha di dalam pop-up kaca dan meneruskan `onSubmit` secara langsung, berhasil mengembalikan `true`, pop-up ditutup atau `CAP_SIGNAL` eksternal membatalkan mengembalikan `undefined`
- Integrasi: `captchaSolver(opt_li?)` mengembalikan `[handler, abort]` sebagai pemroses pop-up serial FIFO; `captchaSolve` adalah instans default yang dapat langsung dimasukkan ke `netConf([[NET_ON_CAPTCHA, captchaSolve]])`. Saat beberapa permintaan verifikasi captcha dipicu secara bersamaan, pop-up ditampilkan satu per satu sesuai urutan FIFO; pemanggilan yang menunggu dalam antrean yang dibatalkan oleh `AbortSignal` akan segera keluar tanpa mengganggu pop-up saat ini, pembatalan pemanggilan aktif atau penutupan pop-up akan langsung beralih ke item berikutnya yang menunggu
- Pengodean dan penguraian: `js/codec.js` menggunakan kembali ekspor `challengeDecode` dan `clickEncode` dari `@i18n.site/icode`, koordinat diteruskan langsung sebagai larik angka

## Konstanta opsi (`[[kunci, nilai], ...]`)

- `CAP_PATH`: jalur atau alamat `POST` untuk mengambil frame tantangan, default `/captcha`
- `CAP_CHALLENGE`: frame tantangan biner `Uint8Array` opsional yang dimuat terlebih dahulu, jika gagal diurai secara otomatis beralih ke `CAP_PATH`
- `CAP_DOM`: node kontainer opsional untuk pemasangan pop-up
- `CAP_SIGNAL`: `AbortSignal` opsional; saat dibatalkan, pop-up ditutup dan permintaan yang sedang berlangsung dibatalkan
- `CAP_DONE`: callback selesai opsional, dipicu setelah tampilan status berhasil berakhir
- `SOLVER_FN` / `SOLVER_ABORT`: konstanta indeks tuple yang dikembalikan oleh `captchaSolver()`
