# Konfigurasi permintaan tapak

Apabila hanya menghantar permintaan HTTP, jalankan `webc add net` dan gunakan `init(url)` untuk mengkonfigurasi tapak.

```js
import { init, setOnError } from './ui/net/_.js'
import { toastErr } from './ui/Toast/_.js'

const unset = init('https://api.example.com/v1'),
  offError = setOnError((label, err) => toastErr(label + ' ' + err))
```

- `init(url)` hanya menerima rentetan alamat web HTTP atau HTTPS yang lengkap. Setiap permintaan hanya menghantar laluan yang bermula dengan satu `/`, contohnya `apiUrl('/user')`. Panggilan tanpa alamat web yang dikonfigurasi akan mencetuskan ralat.
- `setFetch(fn)` menyuntik fungsi penghantaran tersuai `(url, init) => Promise<Response>`. `langFetch` menambah pengepala bahasa sebelum penghantaran.
- Pemanggil balik `setOnError(fn)` menerima alamat permintaan HTTP dan kod status atau objek ralat. Tiada nilai pulangan diperlukan. Pembatalan secara aktif tidak mencetuskan pemanggil balik ralat.

## Nilai pulangan antara muka HTTP

`apiUrl(path)` mengembalikan rentetan alamat web lengkap yang digabungkan. Semua fungsi permintaan berikut menerima `(path, init?)` dan secara lalai membawa kredential serta pengepala bahasa semasa. Gunakan `await` untuk membaca hasil.

- `fReq` mengembalikan `Response` mentah, yang membolehkan pengepala respons atau aliran dibaca.
- `fTxt` mengembalikan rentetan teks biasa; teks biasa kosong mengembalikan rentetan kosong.
- `fJson` mengembalikan nilai JSON yang telah dihurai; teks biasa kosong mengembalikan `undefined`, dan ralat format mencetuskan pengecualian penghuraian.
- `fBin` mengembalikan `Uint8Array`, sesuai untuk membaca data binari seperti kod pengesahan.
- `fRaw` mengembalikan `[status, bytes]`, iaitu kod status numerik dan `Uint8Array`. Ia melangkau pemeriksaan status HTTP seragam dan pemanggil balik ralat; ralat rangkaian dicetuskan secara langsung.

Empat fungsi pertama berkongsi pengendalian ralat `fReq`. Apabila permintaan rangkaian gagal, ralat asal dicetuskan. Respons dikembalikan jika status HTTP ialah 2xx, 0, 301, atau 304; status lain mencetuskan pemanggil balik ralat dan mencetuskan `Response` asal.
