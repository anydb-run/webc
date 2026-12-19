# Menu ikon dengan susunan automatik

Jalankan `webc add DropGrid`. Butang segitiga bulat mengembangkan panel ikon, sesuai untuk bar alat dan tetingkap timbul log masuk. Panel memilih bilangan baris dan lajur berdasarkan lebar bekas, ruang kosong tetingkap paparan, dan label terpanjang; baris terakhir dipusatkan. Jika ketinggian tidak mencukupi, panel boleh ditatal.

```js
import DropGrid from './ui/DropGrid/_.js'

const [init, unmount] = DropGrid(row, [
  [copy, 'CopyIcon'],
  [share, 'ShareIcon']
])
init('Lebih banyak tindakan', ['Salin', 'Kongsi'])
```

- `DropGrid(dom, item_li, cls?)` menyusun ikon berdasarkan lebar `dom`. `cls` ialah gaya butang pencetus, nilai lalai `BtnC`.
- Setiap item ialah `[pemanggil balik, nama kelas ikon]`, ditetapkan melalui `.CopyIcon > .Ico`. `init(title, label_li)` mengemas kini nama akses skrin butang dan teks pilihan secara serentak; panel yang telah dikembangkan akan diukur semula.
- Kekunci anak panah membolehkan pergerakan antara baris atau ke kiri/kanan, Enter melaksanakan tindakan, Esc mengecilkan panel dan mengembalikan fokus kepada butang. Komponen ini menggunakan semula logik penempatan dan penutupan [DropMenu](https://webc.site/zh/ui/DropMenu). Panggil `unmount()` sebelum membuang.
- Jika anda perlu memaparkan sebahagian butang secara terus di luar, gunakan [DropBar](https://webc.site/zh/ui/DropBar).
