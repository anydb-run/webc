# Menu ikon dengan penataan otomatis

Jalankan `webc add DropGrid`. Tombol segitiga melingkar akan membuka panel ikon, cocok untuk bilah alat dan pop-up login. Panel menentukan jumlah baris dan kolom berdasarkan lebar kontainer, sisa ruang viewport, dan label terpanjang; baris terakhir dipusatkan. Jika ruang vertikal tidak mencukupi, panel dapat digulir.

```js
import DropGrid from './ui/DropGrid/_.js'

const [init, unmount] = DropGrid(row, [
  [copy, 'CopyIcon'],
  [share, 'ShareIcon']
])
init('Tindakan Lainnya', ['Salin', 'Bagikan'])
```

- `DropGrid(dom, item_li, cls?)` menata ikon berdasarkan lebar `dom`. `cls` adalah gaya tombol pemicu, dengan nilai default `BtnC`.
- Setiap item berbentuk `[callback, nama-kelas-ikon]`, dengan ikon diatur melalui `.CopyIcon > .Ico`. `init(title, label_li)` memperbarui nama aksesibilitas tombol dan teks opsi secara sinkron; panel yang sudah terbuka akan diukur ulang.
- Tombol panah memungkinkan perpindahan antarbaris atau ke kiri/kanan, Enter untuk mengeksekusi, dan Esc untuk menutup serta mengembalikan fokus ke tombol. Komponen ini menggunakan logika penempatan dan penutupan dari [DropMenu](https://webc.site/zh/ui/DropMenu). Panggil `unmount()` sebelum menghapus.
- Jika perlu menampilkan sebagian tombol secara langsung di luar, gunakan [DropBar](https://webc.site/zh/ui/DropBar).
