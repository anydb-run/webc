# Pemilih dropdown kaca cair

Kontrol pemilih dropdown melayang dengan efek kaca buram yang dibuat menggunakan fungsi murni, mendukung pembaruan teks opsi secara dinamis saat runtime, navigasi dengan tombol panah keyboard, dan penutupan saat diklik di luar。

## Poin-poin Integrasi

Gunakan `[value, label, meta?]` untuk mewakili satu item. Setelah pengguna memilih, `onChange(value)` dipicu. Pemanggilan `setVal(value)` oleh program secara default melakukan pembaruan tanpa notifikasi; jika notifikasi sinkron diperlukan, gunakan `setVal(value, true)`. `init(opt_li, val?)` memperbarui opsi dan nilai terpilih secara sinkron. Jika nilai tidak disertakan, pilihan yang masih valid akan dipertahankan; jika tidak, item pertama akan dipilih. Saat unmount, panggil `unmount()`.

## Contoh penggunaan

```js
const { init, setVal, getVal, unmount } = Select(host, onChange)
init([
  ['bun', 'bun'],
  ['npx', 'npx'],
  ['deno', 'deno']
], 'bun')
```

## Parameter dan nilai kembalian

- `dom`：Node induk untuk pemasangan
- `opt_li`: daftar tuple opsi `[[value, label, meta?], ...]`, `meta` adalah teks bantu yang diringankan di sisi kanan, misalnya jumlah bab, gunakan angka monospace
- `val`：Nilai yang dipilih secara default
- Node opsi membawa `data-val` (nilai), `.OptTxt` (teks), dan `.OptMeta` (teks bantu) opsional, memudahkan rehidrasi berdasarkan DOM setelah dikloning
- `onChange(val)`：Callback saat opsi berubah
- `Select(dom, onChange?)` mengembalikan `{ init, setVal, getVal, unmount }`. `getVal()` membaca nilai saat ini, sedangkan `init` tidak memicu `onChange`.
