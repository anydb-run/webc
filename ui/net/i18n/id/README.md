# Konfigurasi permintaan situs

Jika hanya mengirim permintaan HTTP, jalankan `webc add net`, lalu konfigurasi situs dengan `init(url)`.

```js
import { init, setOnError } from './ui/net/_.js'
import { toastErr } from './ui/Toast/_.js'

const unset = init('https://api.example.com/v1'),
  offError = setOnError((label, err) => toastErr(label + ' ' + err))
```

- `init(url)` hanya menerima string URL HTTP atau HTTPS yang lengkap. Setiap permintaan hanya meneruskan jalur yang dimulai dengan satu `/`, misalnya `apiUrl('/user')`. Pemanggilan tanpa URL yang dikonfigurasi akan menghasilkan kesalahan.
- `setFetch(fn)` menyuntikkan fungsi pengiriman kustom `(url, init) => Promise<Response>`. `langFetch` menambahkan header bahasa sebelum pengiriman.
- Callback `setOnError(fn)` menerima alamat permintaan HTTP beserta kode status atau objek kesalahan. Tidak perlu mengembalikan nilai. Penghentian yang dilakukan secara aktif tidak memicu callback kesalahan.

## Nilai kembalian antarmuka HTTP

`apiUrl(path)` mengembalikan string URL lengkap yang telah digabungkan. Semua fungsi permintaan berikut menerima `(path, init?)` dan secara default menyertakan kredensial serta header bahasa saat ini. Gunakan `await` untuk membaca hasilnya.

- `fReq` mengembalikan `Response` mentah, sehingga header atau aliran respons dapat dibaca.
- `fTxt` mengembalikan string isi teks; jika isi kosong, mengembalikan string kosong.
- `fJson` mengembalikan nilai JSON yang telah diurai; jika isi kosong, mengembalikan `undefined`, dan jika formatnya salah, melempar pengecualian penguraian.
- `fBin` mengembalikan `Uint8Array`, cocok untuk membaca data biner seperti CAPTCHA.
- `fRaw` mengembalikan `[status, bytes]`, masing-masing berupa kode status numerik dan `Uint8Array`. Fungsi ini melewati pemeriksaan status HTTP terpadu dan callback kesalahan; jika terjadi anomali jaringan, pengecualian langsung dilempar.

Empat fungsi pertama berbagi penanganan kesalahan yang sama dengan `fReq`. Jika permintaan jaringan gagal, kesalahan asli dilempar. Respons dikembalikan jika status HTTP adalah 2xx, 0, 301, atau 304; status lain memicu callback kesalahan dan melempar `Response` asli.
