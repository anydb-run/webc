# Pemilih juntai bawah kaca cecair

Kawalan pemilih juntai bawah terapung kaca kabur yang ditempah khas menggunakan fungsi tulen, menyokong pengemaskinian dinamik teks pilihan pada masa jalan, penukaran melalui kekunci arah papan kekunci, dan penutupan melalui klik luaran.

## Contoh penggunaan

```js
const { setVal, getVal, setOpts, unmount } = Select(
  host,
  ['bun', 'npx', 'deno'],
  'bun',
  (val) => console.log(val)
)
```

## Parameter dan nilai pulangan

- `dom`: nod hos untuk pemasangan
- `opt_li`: senarai pilihan, menyokong tatasusunan rentetan atau tatasusunan dua dimensi `[value, label]`
- `val`: nilai yang dipilih secara lalai
- `onChange(val)`: pemanggil balik apabila pilihan berubah
- Memulangkan `{ setVal, getVal, setOpts, unmount }`: fungsi untuk menetapkan nilai, mendapatkan nilai, menyegarkan pilihan secara dinamik, dan membersihkan apabila dinyahpasang
