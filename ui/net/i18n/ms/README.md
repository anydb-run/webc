# Konfigurasi permintaan tapak

Jalankan `webc add net` untuk memasang komponen, dan gunakan `init(url)` untuk mengkonfigurasi alamat permintaan laman web.

```js
import { init, setOnError } from './ui/net/_.js'
import { toastErr } from './ui/Toast/_.js'

const unset = init('https://api.example.com/v1'),
  offError = setOnError((label, err) => toastErr(label + ' ' + err))
```

- `init(url)` menerima merentas URL HTTP atau HTTPS yang lengkap. Laluan permintaan bermula dengan satu `/`, sebagai contoh `apiUrl('/user')`. Jika URL tidak dikonfigurasi, panggilan akan menghasilkan ralat.
- `setFetch(fn)` menyuntik fungsi penghantaran `(url, init) => Promise<Response>`. `langFetch` melengkapkan pengepala bahasa sebelum dihantar.
- Panggilan balik `setOnError(fn)` menerima alamat permintaan dan kod status atau objek ralat. Pembatalan aktif tidak mencetuskan panggilan balik ralat.
- Apabila meninggalkan laman web, panggil `offError()` untuk membatalkan pendaftaran panggilan balik dan panggil `unset()` untuk melepaskan ikatan URL.

## Nilai pulangan antara muka HTTP

`apiUrl(path)` mengembalikan rentetan alamat web lengkap yang digabungkan. Semua fungsi permintaan berikut menerima `(path, init?)` dan secara lalai membawa kredential serta pengepala bahasa semasa. Gunakan `await` untuk membaca hasil.

- `fReq` mengembalikan `Response` mentah, yang membolehkan pengepala respons atau aliran dibaca.
- `fTxt` mengembalikan rentetan teks biasa; teks biasa kosong mengembalikan rentetan kosong.
- `fJson` mengembalikan nilai JSON yang telah dihurai; teks biasa kosong mengembalikan `undefined`, dan ralat format mencetuskan pengecualian penghuraian.
- `fBin` mengembalikan `Uint8Array`, sesuai untuk membaca data binari seperti kod pengesahan.
- `fRaw` mengembalikan `[status, bytes]`, iaitu kod status numerik dan `Uint8Array`. Ia melangkau pemeriksaan status HTTP seragam dan pemanggil balik ralat; ralat rangkaian dicetuskan secara langsung.

Empat fungsi pertama berkongsi pengendalian ralat `fReq`. Apabila permintaan rangkaian gagal, ralat asal dicetuskan. Respons dikembalikan jika status HTTP ialah 2xx, 0, 301, atau 304; status lain mencetuskan pemanggil balik ralat dan mencetuskan `Response` asal.
