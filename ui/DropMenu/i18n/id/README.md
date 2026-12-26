# Menu operasi tarik-turun

Kembangkan operasi dengan tombol segitiga. Menu ditampilkan di lapisan atas browser, dan dapat ditempatkan di dalam pop-up atau daftar gulir. Menu akan tertutup secara otomatis saat diklik di luar menu atau saat daftar digulir.

```js
const [init, unmount] = DropMenu(dom, [[rename], [duplicate]], 'BtnC')
init('Lebih banyak operasi', ['Ubah nama', 'Buat salinan'])
```

- `DropMenu` cocok untuk operasi berbasis teks. Ikon dan teks pada item tunggal ditampilkan terpusat bersama. Untuk menu dengan banyak item, lebarnya ditentukan oleh baris terpanjang, dan teksnya disejajarkan ke kiri.
- Setiap item menu berbentuk `[callback, nama kelas gaya ikon?]`. Saat nama kelas diberikan, ikon dapat diatur menggunakan `.namaKelas > .Ico`.
- Parameter ketiga adalah nama kelas gaya untuk tombol pemicu. `DropMenu` secara default menggunakan `BtnIco`.
- Panggil `init(namaMenu, daftarTeksItemMenu)` dalam callback `$i18n` untuk beralih bahasa. Tombol dan menu menggunakan nama aksesibilitas yang sama, dan tooltip tidak ditampilkan saat kursor diarahkan.
- Tekan tombol panah atas atau bawah untuk membuka menu atau memindahkan fokus, tekan Enter untuk mengeksekusi, dan tekan Esc untuk menutup menu serta kembali ke tombol pemicu.
- Panggil `unmount()` untuk menghapus komponen dan listener.

## Poin integrasi

Sediakan callback klik untuk setiap item terlebih dahulu, lalu gunakan `init(trigger, label_li)` untuk mengatur nama tombol dan item menu dalam urutan yang sama. Saat hanya mengubah bahasa, cukup atur ulang labelnya. Panggil `unmount()` saat melakukan pelepasan.

## Parameter dan ekspor

- Eksport default `DropMenu(dom, item_li, cls = 'BtnIco')`, mengembalikan `[init, unmount]`. Setiap item berbentuk `[pick, iconClass?]`, dan `cls` adalah nama kelas gaya untuk tombol pemicu.
- Eksport bernama `dropMount(dom, item_li, cls, panel_cls = '', fit, nextRow)`, mengembalikan `[init, buttons, unmount]`. `panel_cls` menambahkan kelas gaya panel, `fit(menu, width, height)` menyesuaikan tata letak lapisan mengambang, dan `nextRow(buttons, index, delta)` menangani perpindahan tombol panah pada grid multi-baris.
- `dropBind(dom, item_li, cls, panel_cls, onPick?, fit?, nextRow?)` menerima node item menu yang sudah dibuat, lalu mengembalikan `[init, unmount]`. Setelah dipilih, menu akan ditutup terlebih dahulu, kemudian memanggil `onPick(index)`, dan tetap mempertahankan alur navigasi asli dari tautan. Untuk menu tautan eksternal, Anda dapat langsung menggunakan [LinkMenu](https://webc.site/zh/ui/LinkMenu).

Panel ikon menggunakan [DropGrid](https://webc.site/zh/ui/DropGrid), tombol yang diatur secara otomatis menggunakan [DropBar](https://webc.site/zh/ui/DropBar), dan [DropChoice](https://webc.site/zh/ui/DropChoice) digunakan saat perlu menandai item saat ini.
