# Pemilih juntai bawah kaca cecair

Kawalan pemilih juntai bawah terapung kaca kabur yang ditempah khas menggunakan fungsi tulen, menyokong pengemaskinian dinamik teks pilihan pada masa jalan, penukaran melalui kekunci arah papan kekunci, dan penutupan melalui klik luaran.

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

## Parameter dan nilai pulangan

- `dom`: nod hos untuk pemasangan
- `opt_li`: Senarai tuple pilihan `[[value, label, meta?], ...]`, `meta` ialah teks bantuan diredakan di sebelah kanan, seperti bilangan bab, menggunakan nombor monospasi
- `val`: nilai yang dipilih secara lalai
- Node pilihan dilengkapi `data-val` (nilai), `.OptTxt` (teks) dan pilihan `.OptMeta` (teks bantuan), memudahkan penghidratan semula mengikut DOM selepas diklon
- `onChange(val)`: pemanggil balik apabila pilihan berubah
- Memulangkan `{ setVal, getVal, setOpts, unmount }`: fungsi untuk menetapkan nilai, mendapatkan nilai, menyegarkan pilihan secara dinamik, dan membersihkan apabila dinyahpasang
