# Menu navigasi sampingan buram model menempel di atas

Panel navigasi atas-samping dengan kaca cair mulus (tanpa bayangan luar), yang posisinya terhubung secara mulus dan membatasi tinggi area tampilan saat panel navigasi atas dilipat/ditampilkan melalui `var(--nav-top, 68px)`. Panel ini dilengkapi garis pemisah judul, indentasi multi-level (`.L3`), serta indikator biru di sisi kiri untuk status aktif. Panel ini mendukung CSR (pengerendaman dinamis) dan SSG (hidrasi progresif).

## Poin-poin integrasi

Teruskan daftar `[label, href, active, level]` untuk mempertahankan perilaku bawaan tautan. Jika diperlukan navigasi internal, teruskan `onPick(href, index, label)`; item yang dipilih akan diperbarui terlebih dahulu. Menu statis yang sudah ada dapat langsung diikat menggunakan `menuHydrate`. Saat melakukan unmount, panggil fungsi pembersihan yang sesuai.

## Contoh penggunaan

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { init, setActive, unmount } = Menu(host, navigate)
init('Dokumentasi', [
  ['Panduan cepat', '#start', true],
  ['Struktur direktori', '#tree', false, 3]
])

// Perenderan DOM statis dengan hidratasi progresif
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## Parameter dan ekspor

- `Menu(dom, onPick = null, cls = '')` memasang bilah sisi dan mengembalikan `{ root, init, setActive, unmount }`. `cls` ditambahkan ke nama kelas elemen root.
- `init(title, item_li)` memperbarui judul dan daftar tautan secara sinkron. Setiap item berbentuk `[label, href, active?, level?]`. Jika `level` lebih besar dari 2, gunakan kelas inden seperti `.L3`; jika tidak ditentukan, anggap sebagai item tingkat pertama. Jika judul berupa string kosong, bilah judul akan disembunyikan.
- `setActive(indexOrHref)` memperbarui item saat ini berdasarkan indeks yang dimulai dari nol atau alamat tautan, lalu menggulir hingga item tersebut terlihat.
- Setelah meneruskan `onPick(href, index, label)`, sebelum tautan diklik, item saat ini akan diperbarui, alur navigasi bawaan akan diblokir, dan fungsi callback akan dipanggil. Setelah callback selesai, aplikasi yang akan menentukan navigasi selanjutnya.
- Eksport bernama `menuHydrate(root, onPick = null)`: langsung mengambil alih elemen `.Menu` yang telah dirender sebelumnya dan mengembalikan `[setActive, unmount]`. Jika elemen tidak memiliki `.MenuList`, mengembalikan fungsi operasi kosong.
