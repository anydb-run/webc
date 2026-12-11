# Captcha Pilihan Biner Multi-Putar

Komponen captcha pilihan berbasis protokol frame biner tanpa dependensi, mendukung peralihan bahasa secara real-time, pembuatan konfigurasi, serta alamat antarmuka verifikasi; validasi klik sepenuhnya ditangani oleh backend.

- Mount：`Captcha(dom, create_url, verify_url, browser_id, fetch_bin, onPass?)` mengembalikan fungsi unmount
- Popup：`captchaOpen(create_url, verify_url, browser_id, fetch_bin, pop_dom?)` memverifikasi dalam jendela muncul kaca dan mengembalikan token akses biner `Uint8Array` dari backend
- Modul decoding protokol berada di direktori `js/`, mengembalikan array posisi, tanpa alokasi objek dinamis

## Parameter

- `dom`：Node kontainer untuk mounting
- `create_url`：Alamat antarmuka `GET` untuk mengambil frame tantangan biner (wajib diisi)
- `verify_url`：Alamat antarmuka `POST` untuk mengirimkan koordinat klik biner (wajib diisi)
- `browser_id`：Pengidentifikasi terikat browser `string | Uint8Array` (wajib diisi, tanpa pembuatan default)
- `fetch_bin`：Peminta biner (wajib diisi), tanda tangan `(url, method, body, browser_id) => Promise<[status, Uint8Array]>`
- `onPass`：Callback saat verifikasi berhasil, menerima token akses `Uint8Array` yang dikembalikan oleh backend
