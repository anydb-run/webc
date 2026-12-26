# Dropdown pilihan tunggal yang mendukung pencarian berdasarkan nama, kode singkat, dan alias

Masukkan kata kunci untuk menyaring opsi, gunakan tombol panah dan Enter untuk mengonfirmasi, atau klik dengan mouse atau sentuhan layar. Esc membatalkan pengeditan dan mengembalikan opsi semula. Saat meninggalkan kotak input, konten yang cocok secara lengkap akan otomatis dikonfirmasi. Lapisan melayang menggunakan [dropPanel](https://webc.site/zh/ui/dropPanel) untuk penentuan posisi, daftar panjang menggunakan gulir virtual dari [Scroll](https://webc.site/zh/ui/Scroll), dan ketinggiannya disesuaikan dengan konten setelah penyaringan.

```js
const city = SelectSearch(form)
city.init('Kota', [['tokyo', 'Tokyo'], ['paris', 'Paris']])
```

```js
const airport = SelectSearch(form, onChange, form)
airport.init('Bandara', [
  ['pudong', 'Shanghai Pudong', 'PVG', ['Shanghai', 'Pudong']],
  ['haneda', 'Tokyo Haneda', 'HND', ['Tokyo', 'Haneda']]
], 'haneda')
```

- `SelectSearch(dom, onChange?, anchor?)` dipasang di dalam `dom`. Saat pengguna mengonfirmasi opsi baru, `onChange(value)` dipanggil. Lapisan melayang secara default memiliki lebar yang sama dengan kotak input, atau dapat menerima baris formulir gabungan sebagai elemen perataan.
- `init(label, item_li, value?)` memperbarui label dan opsi secara langsung. Setiap item berbentuk `[nilai_unik, nama, kode_singkat?, daftar_alias?]`, dengan semua bidang menggunakan string, dan daftar alias berupa array string. Nama mendukung pencocokan parsial, sedangkan kode singkat dan alias mendukung pencocokan awalan. Saat kode singkat diatur, kode tersebut yang ditampilkan setelah dipilih, dengan nama melayang di atasnya.
- Jika `value` dihilangkan, pilihan saat ini dipertahankan; jika tidak aktif, item pertama dipilih. Daftar kosong akan menonaktifkan kotak input. Saat daftar diperbarui, kata kunci yang sedang diketik tetap dipertahankan.
- `input` adalah kotak input bawaan. `getVal()` mengembalikan nilai yang telah dikonfirmasi, dan mengembalikan string kosong jika daftar kosong. `isEditing()` menunjukkan apakah saat ini ada input yang belum dikonfirmasi.
- `setVal(value, notify = false)` mengatur opsi, dengan default tidak memicu callback. Nilai yang tidak ada akan diabaikan.
- `unmount()` menutup lapisan melayang serta membersihkan node, listener, dan langganan bahasa.
