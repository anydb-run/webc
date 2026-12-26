# Navigasi tab yang penampilannya boleh disesuaikan

[Tab](https://webc.site/zh/ui/Tab) dan [TabLine](https://webc.site/zh/ui/TabLine) berkongsi set keadaan terpilih dan operasi papan kekunci ini. Ia boleh digunakan secara terus jika hanya memerlukan navigasi tab.

```js
const { nav, setVal, setLabels, unmount } = TabBase(
  host,
  [['day', 'Hari'], ['week', 'Minggu']],
  'day',
  (value, keyboard) => show(value)
)
```

- Setiap item mengandungi nilai, label, dan `render(button, label)` secara berturutan. Fungsi balik paparan boleh mengembalikan fungsi pembersihan.
- Tombol arah kiri dan kanan menukar pilihan secara berulang, manakala `Home` dan `End` memilih item pertama dan terakhir. Butang label menggunakan `.TabBtn`, dan `.A` ditambah semasa terpilih.
- `setVal(value, false)` tidak mencetuskan parameter keempat `onChange(value, keyboard)` semasa menukar. Parameter kelima `onSelect(value, index, previous)` digunakan untuk menyegerakkan paparan luaran, dan ia juga dilaksanakan semasa pemulaan serta penukaran senyap. Indeks item sebelumnya semasa panggilan pertama ialah -1.
- Gunakan `setLabels(labels)` untuk mengemas kini label secara setempat, dan panggil `unmount()` semasa nyahpasang.

## Parameter dan eksport

- `TabBase(dom, item_li, active_val, onChange, onSelect)` mengembalikan `{ nav, setVal, setLabels, unmount }`. Setiap item dalam `item_li` ialah `[value, label = '', render?]`, dan `render(button, label)` boleh mengembalikan fungsi pembersihan. Jika `active_val` tidak wujud, item pertama akan dipilih.
- `onChange(value, keyboard)` dicetuskan apabila pengguna menukar pilihan, dengan `keyboard` menandakan penukaran melalui papan kekunci. `onSelect(value, index, previous)` dicetuskan selepas pemulaan, penukaran pengguna, dan penukaran senyap; indeks item sebelumnya semasa pemulaan ialah -1.
- `setVal(value, notify = true, keyboard = false)` mengemas kini nilai terpilih; jika `notify` bernilai palsu, `onChange` tidak dipanggil. `setLabels(label_li)` mengemas kini teks label mengikut indeks, manakala item yang tidak disediakan dikekalkan seperti sedia ada.
