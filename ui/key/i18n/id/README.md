# Deteksi Status Input Keyboard dan Pemicu Aksesibilitas

Menyediakan deteksi elemen input yang dapat diedit serta pengikatan aktivasi keyboard Enter / Space, untuk digunakan pada tombol kustom dan pintasan global.

## Poin integrasi

Saat mengintegrasikan aktivasi keyboard ke kontrol kustom, gunakan `onKeyTap(el, fn)` untuk mengikat tombol Enter dan spasi, lalu jalankan fungsi unbinding yang dikembalikan saat unmount. Tombol bawaan sudah memiliki perilaku aktivasi keyboard. Untuk pintasan halaman, gunakan `isEditable(event.target)` terlebih dahulu untuk mengecualikan input teks.

## Contoh Penggunaan

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## Antarmuka Ekspor

- `isEditable(el)`: Menentukan apakah node merupakan `INPUT`, `TEXTAREA`, `SELECT`, atau area yang dapat diedit
- `onKeyTap(el, fn)`: Mengikat pemicu tombol `Enter` dan `Space` pada node tombol non-natif serta mengembalikan fungsi pelepasan ikatan

## Daftar, kisi, dan tab

- `verticalStep(event)` mengembalikan `-1` untuk panah atas dan `1` untuk panah bawah.
- `horizontalStep(event, root?)` menangani panah kiri dan kanan berdasarkan arah baca. Secara default menggunakan arah dokumen; jika kontainer diteruskan, arah layout aktual kontainer yang digunakan.
- Kedua fungsi ini hanya mencegah perilaku default dari panah yang sesuai. Tombol lain, tombol selama proses komposisi IME, dan event yang sudah ditangani semuanya mengembalikan `0`.
- `cycleIndex(index, delta, size)` melakukan siklus di antara kedua ujung daftar dengan langkah `1` atau `-1`. Jika tidak ada yang dipilih, dimulai dari item pertama atau terakhir; daftar kosong mengembalikan `-1`.
