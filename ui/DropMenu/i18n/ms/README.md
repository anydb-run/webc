# Menu Operasi Puntai Bawah

Gunakan butang segitiga untuk melancarkan operasi. Menu dipaparkan di lapisan teratas pelayar dan boleh diletakkan dalam tetingkap timbul atau senarai tatal. Ia akan dikecilkan secara automatik apabila anda mengklik di luar menu atau menatal senarai.

```js
const [init, unmount] = DropMenu(dom, [[rename], [duplicate]], 'BtnC')
init('Lagi Operasi', ['Namakan Semula', 'Cipta Salinan'])
```

- `DropMenu` sesuai untuk operasi berasaskan teks. Ikon dan teks bagi item tunggal dipusatkan bersama. Untuk menu berbilang item, lebarnya ditentukan oleh baris terpanjang, dan teks dijajarkan ke kiri.
- Setiap item menu ialah `[pemanggil balik, namaKelasGayaIkon?]`. Apabila nama kelas dihantar, anda boleh menggunakan `.namaKelas > .Ico` untuk menetapkan ikon.
- Parameter ketiga ialah nama kelas gaya untuk butang pencetus. `DropMenu` menggunakan `BtnIco` secara lalai.
- Dalam pemanggil balik `$i18n`, panggil `init(namaMenu, senaraiTeksItemMenu)` untuk menukar bahasa. Butang dan menu berkongsi nama kebolehcapaian yang sama, dan gelembung tidak dipaparkan semasa tetikus diletakkan di atasnya.
- Tekan kekunci anak panah atas atau bawah untuk membuka menu atau mengalihkan fokus, tekan Enter untuk melaksanakannya, dan tekan Esc untuk mengecilkan menu dan kembali ke butang pencetus.
- Panggil `unmount()` untuk membuang komponen dan pendengar.

## Perkara Penting untuk Integrasi

Berikan pemanggil balik klik bagi setiap item terlebih dahulu, kemudian gunakan `init(trigger, label_li)` untuk menetapkan nama butang dan item menu mengikut urutan yang sama. Apabila hanya menukar bahasa, tetapkan semula label sahaja. Panggil `unmount()` semasa membuang komponen.

## Parameter dan Eksport

- Eksport lalai ialah `DropMenu(dom, item_li, cls = 'BtnIco')`, yang mengembalikan `[init, unmount]`. Setiap item ialah `[pick, iconClass?]`, dan `cls` ialah nama kelas gaya untuk butang pencetus.
- Eksport bernama ialah `dropMount(dom, item_li, cls, panel_cls = '', fit, nextRow)`, yang mengembalikan `[init, buttons, unmount]`. `panel_cls` menambah kelas panel, `fit(menu, width, height)` melaraskan susun atur lapisan terapung, dan `nextRow(buttons, index, delta)` mengendalikan pergerakan kekunci anak panah dalam grid berbilang baris.
- `dropBind(dom, item_li, cls, panel_cls, onPick?, fit?, nextRow?)` menerima nod item menu yang telah dicipta, dan mengembalikan `[init, unmount]`. Selepas pemilihan, menu akan ditutup terlebih dahulu, kemudian `onPick(index)` akan dipanggil, sambil mengekalkan laluan navigasi asli pautan. Menu pautan luaran boleh digunakan secara terus dengan [LinkMenu](https://webc.site/zh/ui/LinkMenu).

Panel ikon menggunakan [DropGrid](https://webc.site/zh/ui/DropGrid), butang yang disusun secara automatik menggunakan [DropBar](https://webc.site/zh/ui/DropBar), dan [DropChoice](https://webc.site/zh/ui/DropChoice) diperlukan untuk menandakan item semasa.
