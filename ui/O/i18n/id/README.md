# Subjudul area lingkaran biru

Judul bab ringan bertanda lingkaran berongga biru `#0071e3`, mendukung pemasangan slot kontrol tambahan di sisi kanan.

## Contoh penggunaan

```js
const [setTitle, unmount] = O(section_el, 'Dokumentasi komponen')
```

## Parameter dan nilai kembali

- `dom`：Node induk tempat pemasangan
- `title`：Teks judul
- `rightRender(extra)`：Fungsi render slot kanan opsional, dapat mengembalikan fungsi pembersih
- Mengembalikan `[setTitle, unmount]`：Fungsi pembaruan judul dan fungsi pembersih saat pelepasan
