# Konfigurasi Global Jaring dan Antara Muka

Modul alat konfigurasi global dan permintaan ringan berasaskan `@i18n.site/icode/hix/net.js`, tanpa meminda `globalThis.fetch`.

- `netConf(opt_li)`: Mengkonfigurasikan prefiks API global, lapisan penghantaran, pemproses kod pengesahan dan callback ralat mengikut senarai tuple `[pemalar_kunci, nilai]`
- `apiUrl(path)`: Menyambung laluan relatif kepada prefiks global `NET_API` (`CONF[NET_BASE]`), alamat mutlak dikembalikan seperti sedia ada
- `fReq` / `fTxt` / `fJson` / `fBin`: Secara lalai membawa kredensial dan secara automatik melampirkan pengepala bahasa semasa `@webc.site/i18n` iaitu `accept-language`, status ralat jaringan atau bukan kejayaan secara automatik mencetuskan `NET_ON_ERR`
- `fRaw(url, init)`: Menyambung `apiUrl`, membawa kredensial dan `accept-language` serta kembalikan `[status, Uint8Array]`, untuk komponen interaksi binari yang perlu membezakan kod status secara sendiri
- `optPick(opt_li, key)`: Membaca item konfigurasi dari senarai `[[kunci, nilai], ...]` mengikut prinsip penulisan belakang gantikan

## Pemalar Item Konfigurasi

- `NET_API`: Prefiks API utama, ditulis ke `set(NET_BASE, val)`
- `NET_FETCH`: Fungsi penghantaran tersuai `(url, init) => Promise<Response>`, masukkan `null` untuk memulihkan `fetch` asal
- `NET_ON_CAPTCHA`: Fungsi pemproses kod pengesahan yang didaftarkan kepada `set(ON_CAPTCHA, fn)`
- `NET_ON_ERR`: Callback ralat global `(url_label, err_or_status) => void`

```js
import {
  NET_API,
  NET_ON_CAPTCHA,
  NET_ON_ERR,
  netConf
} from './ui/net/_.js'
import { captchaSolve } from './ui/Captcha/_.js'
import { toastErr } from './ui/Toast/_.js'

// Konfigurasikan prefiks antara muka global, tetingkap kod pengesahan dan notifikasi ralat
netConf([
  [NET_API, 'https://api.example.com'],
  [NET_ON_CAPTCHA, captchaSolve],
  [NET_ON_ERR, (label, err) => toastErr(label + ' ' + err)]
])
```
