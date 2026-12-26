# Navigasi tab yang tampilannya bisa disesuaikan

[Tab](https://webc.site/zh/ui/Tab) dan [TabLine](https://webc.site/zh/ui/TabLine) sama-sama menggunakan status terpilih dan operasi keyboard ini. Cukup digunakan langsung saat hanya butuh navigasi tab.

```js
const { nav, setVal, setLabels, unmount } = TabBase(
  host,
  [['day', 'Hari'], ['week', 'Minggu']],
  'day',
  (value, keyboard) => show(value)
)
```

- Masing-masing item berisi nilai, label, dan opsional `render(button, label)` secara berurutan. Callback render dapat mengembalikan fungsi pembersihan.
- Tombol panah kiri/kanan untuk beralih secara berurutan, `Home` dan `End` memilih item pertama dan terakhir. Tombol label menggunakan `.TabBtn`, dan saat terpilih ditambahkan `.A`.
- `setVal(value, false)` saat beralih tidak memicu parameter keempat `onChange(value, keyboard)`. Parameter kelima `onSelect(value, index, previous)` digunakan untuk menyinkronkan tampilan eksternal, dan juga dieksekusi saat inisialisasi serta peralihan senyap. Indeks item sebelumnya saat pemanggilan pertama adalah -1.
- Gunakan `setLabels(labels)` untuk memperbarui label di tempat yang sama, dan panggil `unmount()` saat melepas.

## Parameter dan ekspor

- `TabBase(dom, item_li, active_val, onChange, onSelect)` mengembalikan `{ nav, setVal, setLabels, unmount }`. Setiap item di `item_li` berbentuk `[value, label = '', render?]`, dan `render(button, label)` dapat mengembalikan fungsi pembersihan. Jika `active_val` tidak ada, item pertama yang dipilih.
- `onChange(value, keyboard)` dipicu saat pengguna beralih; `keyboard` menandakan peralihan melalui keyboard. `onSelect(value, index, previous)` dipicu setelah inisialisasi, peralihan pengguna, dan peralihan senyap; indeks item sebelumnya saat inisialisasi adalah -1.
- `setVal(value, notify = true, keyboard = false)` memperbarui nilai terpilih; jika `notify` bernilai false, `onChange` tidak dipanggil. `setLabels(label_li)` memperbarui teks label berdasarkan indeks, sedangkan item yang tidak disediakan tetap dipertahankan.
