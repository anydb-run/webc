# Pemilih dropdown kaca cair

Kontrol pemilih dropdown melayang dengan efek kaca buram yang dibuat menggunakan fungsi murni, mendukung pembaruan teks opsi secara dinamis saat runtime, navigasi dengan tombol panah keyboard, dan penutupan saat diklik di luar。

## Contoh penggunaan

```js
const { setVal, getVal, setOpts, unmount } = Select(
  host,
  [
    ['bun', 'bun'],
    ['npx', 'npx'],
    ['deno', 'deno']
  ],
  'bun',
  (val) => console.log(val)
)
```

## Parameter dan nilai kembalian

- `dom`：Node induk untuk pemasangan
- `opt_li`: daftar tuple opsi `[[value, label, meta?], ...]`, `meta` adalah teks bantu yang diringankan di sisi kanan, misalnya jumlah bab, gunakan angka monospace
- `val`：Nilai yang dipilih secara default
- Node opsi membawa `data-val` (nilai), `.OptTxt` (teks), dan `.OptMeta` (teks bantu) opsional, memudahkan rehidrasi berdasarkan DOM setelah dikloning
- `onChange(val)`：Callback saat opsi berubah
- Mengembalikan `{ setVal, getVal, setOpts, unmount }`: fungsi untuk mengatur nilai, mengambil nilai, menyegarkan opsi secara dinamis, dan pembersihan unmount
