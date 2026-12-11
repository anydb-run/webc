# Pemilih dropdown kaca cair

Kontrol pemilih dropdown melayang dengan efek kaca buram yang dibuat menggunakan fungsi murni, mendukung pembaruan teks opsi secara dinamis saat runtime, navigasi dengan tombol panah keyboard, dan penutupan saat diklik di luar。

## Contoh penggunaan

```js
const { setVal, getVal, setOpts, unmount } = Select(
  host,
  ['bun', 'npx', 'deno'],
  'bun',
  (val) => console.log(val)
)
```

## Parameter dan nilai kembalian

- `dom`：Node induk untuk pemasangan
- `opt_li`：Daftar opsi, mendukung array string atau array dua dimensi `[value, label]`
- `val`：Nilai yang dipilih secara default
- `onChange(val)`：Callback saat opsi berubah
- Mengembalikan `{ setVal, getVal, setOpts, unmount }`: fungsi untuk mengatur nilai, mengambil nilai, menyegarkan opsi secara dinamis, dan pembersihan unmount
