# Navigasi Lini Masa Kartu Tanggal Grup Tahun

Daftar kartu tanggal berkelompok per tahun untuk daftar artikel blog dan log versi; pada desktop tampil sebagai bilah sisi menempel, sedangkan pada layar sempit (`<= 860px`) mundur menjadi daftar biasa dengan lebar halaman, mendukung rendering CSR dan hydrasi statis SSG.

## Poin-poin Integrasi

Garis waktu menggunakan daftar yang dikelompokkan sebagai sumber data. Setelah `onPick(href, name)` diteruskan, aplikasi yang menangani pengalihan. `init(title, group_li)` memperbarui judul, pengelompokan tahun, dan jumlah total secara sinkron. `setActive(indexOrHref)` memperbarui item saat ini secara terpisah. Untuk halaman statis, cukup panggil `timelineHydrate(root)` untuk mengambil alih pemfilteran tag.

## Contoh penggunaan

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const [init, setActive, unmount] = Timeline(host, navigate)
init('Blog', [
  ['2026', [['Rilis Mesin', '12-06', '/blog/release', true, '2026-12-06']]]
])

// Hydrasi progresif DOM statis (memasang filter dropdown tag)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## Parameter dan Ekspor

- `Timeline(dom, onPick = null, extraRender = null)` mengembalikan `[init, setActive, unmount]`.
- `init(title, group_li)` memperbarui judul, grup, dan jumlah. Setiap grup berbentuk `[tahun, daftar artikel]`, dan setiap artikel berbentuk `[judul, tanggal, tautan, status terpilih, tanggal ISO]`. Tautan defaultnya adalah string kosong, status terpilih defaultnya false, dan jika tanggal ISO dihilangkan, gunakan teks tanggal yang ditampilkan.
- `setActive(indexOrHref)` memperbarui item saat ini berdasarkan indeks berbasis nol atau alamat tautan. Setelah `onPick(href, name)` diteruskan, mengklik kartu akan mencegah navigasi bawaan dan memanggil callback; setelah callback selesai, aplikasi menentukan navigasi.
- `extraRender(act)` menerima node area kontrol saat pemasangan pertama, dapat menambahkan tombol atau komponen, lalu mengembalikan fungsi pembersihan.
- Ekspor bernama `timelineHydrate(root)`: menghidrasi dropdown `.TagFilter` hasil langsung SSR menjadi `ui/TagFilter`, menyembunyikan kartu yang tidak cocok dan tahun kosong berdasarkan `data-tag` kartu, lalu mengembalikan fungsi pelepasan.
