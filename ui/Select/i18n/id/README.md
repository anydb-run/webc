# Pemilih dropdown ringan berbasis native

Kontrol dropdown ringan yang menggunakan `select` native transparan yang dilapisi label bertekstur kaca netral, menyeimbangkan pengalaman pop-up native di desktop maupun seluler.

## Contoh penggunaan

```js
const [setVal, getVal, unmount] = Select(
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
- Mengembalikan `[setVal, getVal, unmount]`：Fungsi untuk mengatur nilai, mengambil nilai, dan membersihkan saat unmount
