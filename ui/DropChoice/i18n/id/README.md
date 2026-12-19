# Menu tarik-turun pilihan tunggal dengan panah

Jalankan `webc add DropChoice`. Cocok untuk beralih ke satu mode di samping judul tetap. Item saat ini menggunakan teks biru dan panah SVG di sisi kiri; saat dibuka kembali, fokus jatuh pada item saat ini.

```js
import DropChoice from './ui/DropChoice/_.js'

const [init, unmount] = DropChoice(tab, [byPassword, bySms])
init('Login dengan ponsel', ['Login dengan kata sandi', 'Login dengan SMS'], 0)
```

- `DropChoice(dom, pick_li, cls?)` menerima callback opsi secara berurutan; gaya default tombol pemicu adalah `BtnIco`.
- `init(title, label_li, index?)` mengatur nama pembaca layar, teks opsi, dan indeks pilihan yang dimulai dari nol. Pada pemanggilan pertama, item pertama dipilih secara default. Saat beralih bahasa, indeks dapat diabaikan untuk mempertahankan pilihan.
- Setelah dipilih, menu ditutup dan callback yang sesuai dipanggil. Tombol panah atas-bawah memindahkan fokus, Esc untuk membatalkan. `unmount()` menghapus tombol, panel, dan listener.
- Untuk operasi sekali pakai, gunakan [DropMenu](https://webc.site/zh/ui/DropMenu); untuk kisi ikon, gunakan [DropGrid](https://webc.site/zh/ui/DropGrid).
