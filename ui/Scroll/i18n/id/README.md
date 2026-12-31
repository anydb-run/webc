# Wadah bilah gulir tumpang tindih virtual yang ringan

Sembunyikan bilah gulir bawaan dan gambar penggeser seret mengambang pada sumbu vertikal dan horizontal.

## Poin-poin integrasi

Pertama, sediakan tinggi atau lebar yang dapat digulir untuk host, lalu lampirkan konten anak ke `inner` yang dikembalikan. Setelah menyisipkan atau menghapus konten secara asinkron, atau mengubahnya dari tersembunyi menjadi terlihat, panggil `sync()` untuk memperbarui bilah gulir. Saat melepas, bersihkan konten anak terlebih dahulu, lalu panggil `unmount()`.

## Contoh penggunaan

```js
const [inner, sync, unmount] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parameter dan nilai kembalian

- `dom`：Node induk luar dengan tinggi atau lebar tetap
- `axis`：Arah gulir, `'v'`（vertikal）atau `'h'`（horizontal）
- `cls` adalah nama kelas gaya tambahan. Untuk daftar vertikal dengan tinggi yang tidak tetap seperti kotak tarik-turun, gunakan `Scroll(container, 'v', 'Fit')`, lalu atur `max-height` pada node akar komponen gulir `.Scroll.V.Fit`. Saat konten sedikit, tingginya menyusut mengikuti konten; saat melebihi batas atas, ruang untuk bilah gulir akan otomatis disediakan.
- Mengembalikan `[inner, sync, unmount]`: kontainer konten, fungsi untuk menghitung ulang ukuran, dan fungsi untuk menghancurkan komponen
- Jika perlu memantau guliran, penentuan posisi, atau pengaturan ulang, gunakan ekspor bernama `scrollView(inner)` untuk mendapatkan node gulir yang sebenarnya.
