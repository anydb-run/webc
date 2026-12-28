# Bilah tab garis bawah pendek

Jalankan `webc add TabLine`. Cocok untuk beralih antar beberapa tampilan di area yang sama, misalnya "Bacaan Terbaru" dan "Koleksi Saya". Tab aktif ditandai dengan teks berwarna gelap dan garis bawah pendek. Jika perlu panel konten bawaan atau menyimpan pilihan, gunakan [Tab](https://webc.site/zh/ui/Tab).

```js
import TabLine from './ui/TabLine/_.js'

const [init, setVal, unmount] = TabLine(host, ['recent', 'saved'], 'recent', showList)
init('Catatan Bacaan', ['Bacaan Terbaru', 'Koleksi Saya'])
```

- `TabLine(dom, value_li, active_val, onChange)` memasang tab secara berurutan; nilainya bisa berupa angka atau string. Halaman bertanggung jawab merender konten awal sendiri.
- `init(title, label_li)` sekaligus mengatur nama aksesibilitas bilah tab dan teks setiap item. Panggil lagi saat mengubah bahasa untuk mempertahankan item terpilih dan fokus.
- Beralih tab dengan mengklik atau menekan tombol panah kiri/kanan; `Home` dan `End` memindahkan ke tab pertama atau terakhir. Saat nilai terpilih berubah, panggil `onChange(value, keyboard)` tanpa perlu mengembalikan nilai. `keyboard` menandakan peralihan melalui tombol panah atau tombol awal/akhir, berguna untuk memulihkan fokus setelah formulir dibuat ulang.
- `setVal('saved')` melakukan peralihan secara aktif; `setVal('saved', false)` hanya menyinkronkan status terpilih. Panggil `unmount()` saat meninggalkan halaman.

[Auth](https://webc.site/zh/ui/Auth) menggabungkan komponen ini dengan [DropChoice](https://webc.site/zh/ui/DropChoice). Kata sandi ponsel dan login SMS berbagi satu tab, dengan menu tarik-turun menandai metode yang sedang digunakan.
