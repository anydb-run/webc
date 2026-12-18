# Wadah bilah gulir tumpang tindih virtual yang ringan

Sembunyikan bilah gulir bawaan dan gambar penggeser seret mengambang pada sumbu vertikal dan horizontal.

## Contoh penggunaan

```js
const [inner, sync, unmount] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parameter dan nilai kembalian

- `dom`：Node induk luar dengan tinggi atau lebar tetap
- `axis`：Arah gulir, `'v'`（vertikal）atau `'h'`（horizontal）
- `cls`：Nama kelas gaya tambahan
- Mengembalikan `[inner, sync, unmount]`: kontainer konten, fungsi untuk menghitung ulang ukuran, dan fungsi untuk menghancurkan komponen
