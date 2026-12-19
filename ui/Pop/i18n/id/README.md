# Komponen petunjuk gelembung melayang bertipe kaca yang ringan

Gelembung petunjuk dapat ditempatkan di atas, bawah, kiri, atau kanan elemen pemicu. Gelembung muncul saat kursor diarahkan atau elemen difokuskan melalui keyboard, dan akan tersembunyi ketika kursor dialihkan setelah diklik. Jika gelembung perlu tetap terlihat atau berinteraksi dengan konten, panggil `setOpen(true)`, lalu panggil `setOpen(false)` setelah selesai untuk melepaskan status terkunci.

## Poin integrasi

Diperlukan dua fungsi render, masing-masing untuk membuat area pemicu dan konten gelembung. Keduanya dapat mengembalikan fungsi pembersihan. Saat mengontrol secara manual, gunakan `setOpen(true, cls)` untuk membuka dan menerapkan gaya status, `setOpen(false)` untuk menutup, dan `unmount()` untuk melepaskan kedua area.

## Contoh penggunaan

```js
const [setOpen, unmount] = Pop(
  container,
  (trig) => $txt(trig, 'Hover me'),
  (tip) => $txt(tip, 'Tooltip content'),
  'top'
)
```

## Parameter dan nilai kembalian

- `dom`: Node induk tempat komponen dipasang
- `triggerRender(trig)`: Memasang konten area pemicu dan dapat mengembalikan fungsi pembersihan
- `popRender(tip)`: Memasang konten gelembung petunjuk dan dapat mengembalikan fungsi pembersihan
- `pos`: Arah tampilan, mendukung `'top'`, `'bottom'`, `'left'`, `'right'`, dengan nilai default `'top'`. Saat menggunakan `'start'` atau `'end'`, gelembung akan otomatis berganti sisi mengikuti arah penulisan halaman.
- `cls`: Nama kelas tambahan yang ditambahkan ke node akar
- Mengembalikan `[setOpen, unmount]`: `setOpen(open, extra_cls)` digunakan untuk membuka/menutup secara terkontrol serta menambahkan kelas status (seperti `'Done'`), `unmount()` digunakan untuk melepas dan membersihkan
