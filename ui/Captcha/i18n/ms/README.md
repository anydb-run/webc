# CAPTCHA Klik Biner Pelbagai Pusingan

Komponen CAPTCHA klik berasaskan protokol bingkai biner tanpa kebergantungan, menyokong pertukaran pelbagai bahasa secara masa nyata serta konfigurasi alamat antaramuka generasi dan pengesahan; pengesahan klik sepenuhnya diserahkan kepada backend.

- Pemasangan: `Captcha(dom, create_url, verify_url, browser_id, fetch_bin, onPass?)` memulangkan fungsi pelepasan
- Tetingkap: `captchaOpen(create_url, verify_url, browser_id, fetch_bin, pop_dom?)` mengesahkan dalam tetingkap kaca dan memulangkan tokeng laluan biner yang dikembalikan oleh backend sebagai `Uint8Array`
- Modul penguraian protokol berada di direktori `js/`, memulangkan array kedudukan, sifar alokasi objek dinamik

## Parameter

- `dom`: nod kontena pemasangan
- `create_url`: alamat antaramuka `GET` untuk memperoleh bingkai cabaran biner (wajib)
- `verify_url`: alamat antaramuka `POST` untuk menghantar koordinat klik biner (wajib)
- `browser_id`: pengenal pasti pengikatan pelayar `string | Uint8Array` (wajib, tiada janaan lalai)
- `fetch_bin`: peminta biner (wajib), tandatangan `(url, method, body, browser_id) => Promise<[status, Uint8Array]>`
- `onPass`: callback pengesahan berjaya, menerima tokeng laluan yang dikembalikan oleh backend `Uint8Array`
