# Konfigurasi jaringan dan antarmuka global

Modul konfigurasi global dan utilitas permintaan ringan berbasis `@i18n.site/icode/hix/net.js`, tidak memodifikasi `globalThis.fetch`.

- `netConf(opt_li)`: Mengonfigurasi awalan API global, lapisan transmisi, pemroses kode verifikasi, dan callback kesalahan berdasarkan daftar tuple `[konstanta_kunci, nilai]`
- `apiUrl(path)`: Menggabungkan jalur relatif dengan awalan global `NET_API`（`CONF[NET_BASE]`）, sedangkan alamat absolut dikembalikan apa adanya
- `fReq` / `fTxt` / `fJson` / `fBin`: Secara bawaan menyertakan kredensial dan otomatis melampirkan header bahasa `accept-language` dari `@webc.site/i18n` saat ini; status jaringan atau non-sukses akan otomatis memicu `NET_ON_ERR`
- `fRaw(url, init)`: Menggabungkan `apiUrl`, menyertakan kredensial dan `accept-language`, lalu mengembalikan `[status, Uint8Array]` untuk komponen interaksi biner yang perlu membedakan kode status secara manual
- `optPick(opt_li, key)`: Membaca item konfigurasi dari daftar `[[kunci, nilai], ...]` berdasarkan urutan penimpaan tulis-terakhir

## Konstanta item konfigurasi

- `NET_API`: Awalan API utama, ditulis ke `set(NET_BASE, val)`
- `NET_FETCH`: Fungsi transmisi kustom `(url, init) => Promise<Response>`, masukkan `null` untuk mengembalikan `fetch` bawaan
- `NET_ON_CAPTCHA`: Fungsi pemroses kode verifikasi yang didaftarkan ke `set(ON_CAPTCHA, fn)`
- `NET_ON_ERR`: Callback kesalahan global `(url_label, err_or_status) => void`

```js
import {
  NET_API,
  NET_ON_CAPTCHA,
  NET_ON_ERR,
  netConf
} from './ui/net/_.js'
import { captchaSolve } from './ui/Captcha/_.js'
import { toastErr } from './ui/Toast/_.js'

// Konfigurasikan awalan antarmuka global, pop-up kode verifikasi, dan pesan kesalahan
netConf([
  [NET_API, 'https://api.example.com'],
  [NET_ON_CAPTCHA, captchaSolve],
  [NET_ON_ERR, (label, err) => toastErr(label + ' ' + err)]
])
```
