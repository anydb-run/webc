# Konfigurasi permintaan situs

Jalankan `webc add net` untuk menginstal komponen, gunakan `init(url)` untuk mengonfigurasi alamat permintaan situs.

```js
import { init, setOnError } from './ui/net/_.js'
import { toastErr } from './ui/Toast/_.js'

const unset = init('https://api.example.com/v1'),
  offError = setOnError((label, err) => toastErr(label + ' ' + err))
```

- `init(url)` menerima string URL HTTP atau HTTPS lengkap. Jalur permintaan diawali dengan satu `/`, misalnya `apiUrl('/user')`. Memanggil saat URL belum dikonfigurasi akan menyebabkan error.
- `setFetch(fn)` menginjeksi fungsi transfer `(url, init) => Promise<Response>`. `langFetch` melengkapi header bahasa sebelum mengirim.
- Callback `setOnError(fn)` menerima alamat permintaan dan kode status atau objek error. Pembatalan aktif tidak memicu callback error.
- Saat meninggalkan situs, panggil `offError()` untuk mencabut callback, dan panggil `unset()` untuk melepas pengikatan URL.

## Nilai kembalian antarmuka HTTP

`apiUrl(path)` mengembalikan string URL lengkap yang telah digabungkan. Semua fungsi permintaan berikut menerima `(path, init?)` dan secara default menyertakan kredensial serta header bahasa saat ini. Gunakan `await` untuk membaca hasilnya.

- `fReq` mengembalikan `Response` mentah, sehingga header atau aliran respons dapat dibaca.
- `fTxt` mengembalikan string isi teks; jika isi kosong, mengembalikan string kosong.
- `fJson` mengembalikan nilai JSON yang telah diurai; jika isi kosong, mengembalikan `undefined`, dan jika formatnya salah, melempar pengecualian penguraian.
- `fBin` mengembalikan `Uint8Array`, cocok untuk membaca data biner seperti CAPTCHA.
- `fRaw` mengembalikan `[status, bytes]`, masing-masing berupa kode status numerik dan `Uint8Array`. Fungsi ini melewati pemeriksaan status HTTP terpadu dan callback kesalahan; jika terjadi anomali jaringan, pengecualian langsung dilempar.

Empat fungsi pertama berbagi penanganan kesalahan yang sama dengan `fReq`. Jika permintaan jaringan gagal, kesalahan asli dilempar. Respons dikembalikan jika status HTTP adalah 2xx, 0, 301, atau 304; status lain memicu callback kesalahan dan melempar `Response` asli.
