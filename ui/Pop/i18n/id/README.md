# Komponen petunjuk gelembung melayang bertipe kaca yang ringan

Memasang gelembung petunjuk melayang di empat arah (atas, bawah, kiri, kanan) di sekitar elemen pemicu, lalu menampilkannya secara mulus saat di-hover, difokuskan, atau diaktifkan secara terkontrol.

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
- `pos`: Arah kemunculan, mendukung `'top'`, `'bottom'`, `'left'`, `'right'`, default `'top'`
- `cls`: Nama kelas tambahan yang ditambahkan ke node akar
- Mengembalikan `[setOpen, unmount]`: `setOpen(open, extra_cls)` digunakan untuk membuka/menutup secara terkontrol serta menambahkan kelas status (seperti `'Done'`), `unmount()` digunakan untuk melepas dan membersihkan
