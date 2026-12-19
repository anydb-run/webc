# Menu juntai bawah pilihan tunggal dengan anak panah

Jalankan `webc add DropChoice`. Sesuai untuk menukar satu mod di sebelah tajuk yang tetap. Item semasa menggunakan teks biru dan anak panah SVG di sebelah kiri; apabila dibuka semula, fokus diletakkan pada item semasa.

```js
import DropChoice from './ui/DropChoice/_.js'

const [init, unmount] = DropChoice(tab, [byPassword, bySms])
init('Log masuk mudah alih', ['Log masuk kata laluan', 'Log masuk SMS'], 0)
```

- `DropChoice(dom, pick_li, cls?)` menerima fungsi panggilan balik pilihan mengikut urutan; gaya lalai butang yang dicetuskan ialah `BtnIco`.
- `init(title, label_li, index?)` menetapkan nama untuk pembaca skrin, teks pilihan, dan indeks pilihan bermula dari sifar. Pada kali pertama, item pertama dipilih secara lalai. Apabila menukar bahasa, indeks boleh diabaikan untuk mengekalkan pilihan.
- Selepas dipilih, menu ditutup dan fungsi panggilan balik yang sepadan dipanggil. Gunakan kekunci anak panah atas dan bawah untuk mengalihkan fokus, dan Esc untuk membatalkan. `unmount()` membuang butang, panel, dan pendengar.
- Untuk operasi sekali sahaja, gunakan [DropMenu](https://webc.site/zh/ui/DropMenu); untuk grid ikon, gunakan [DropGrid](https://webc.site/zh/ui/DropGrid).
