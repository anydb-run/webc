# Subjudul area lingkaran biru

Judul bab ringan bertanda lingkaran berongga biru `#0071e3`, mendukung pemasangan slot kontrol tambahan di sisi kanan.

## Poin-poin integrasi

Cukup kirim `O(dom, title)` untuk menghasilkan judul subbagian. Jika perlu menempatkan tombol operasi di sisi kanan, sediakan `rightRender(extra)` dan serahkan fungsi unbinding event sebagai nilai kembalian ke komponen judul untuk dibersihkan. Saat `setTitle(text)` memperbarui judul, konten di sisi kanan tetap dipertahankan.

## Contoh penggunaan

```js
const [setTitle, unmount] = O(section_el, 'Dokumentasi komponen')
```

## Parameter dan nilai kembali

- `dom`：Node induk tempat pemasangan
- `title`：Teks judul
- `rightRender(extra)`：Fungsi render slot kanan opsional, dapat mengembalikan fungsi pembersih
- Mengembalikan `[setTitle, unmount]`：Fungsi pembaruan judul dan fungsi pembersih saat pelepasan
