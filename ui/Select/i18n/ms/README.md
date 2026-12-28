# Pemilih juntai bawah kaca cecair

Kawalan pemilih juntai bawah terapung kaca kabur yang ditempah khas menggunakan fungsi tulen, menyokong pengemaskinian dinamik teks pilihan pada masa jalan, penukaran melalui kekunci arah papan kekunci, dan penutupan melalui klik luaran.

## Perkara Penting Pengintegrasian

Gunakan `[value, label, meta?]` untuk mewakili satu item. Selepas pengguna membuat pilihan, `onChange(value)` akan dicetuskan. Apabila program memanggil `setVal(value)`, kemas kini dilakukan secara senyap sebagai lalai; jika pemberitahuan segerak diperlukan, gunakan `setVal(value, true)`. `init(opt_li, val?)` mengemas kini pilihan dan nilai terpilih secara segerak. Jika nilai tidak dinyatakan, pilihan yang masih sah akan dikekalkan; jika tidak, item pertama akan dipilih. Apabila dinyahpasang, panggil `unmount()`.

## Contoh penggunaan

```js
const { init, setVal, getVal, unmount } = Select(host, onChange)
init([
  ['bun', 'bun'],
  ['npx', 'npx'],
  ['deno', 'deno']
], 'bun')
```

## Parameter dan nilai pulangan

- `dom`: nod hos untuk pemasangan
- `opt_li`: Senarai tuple pilihan `[[value, label, meta?], ...]`, `meta` ialah teks bantuan diredakan di sebelah kanan, seperti bilangan bab, menggunakan nombor monospasi
- `val`: nilai yang dipilih secara lalai
- Node pilihan dilengkapi `data-val` (nilai), `.OptTxt` (teks) dan pilihan `.OptMeta` (teks bantuan), memudahkan penghidratan semula mengikut DOM selepas diklon
- `onChange(val)`: pemanggil balik apabila pilihan berubah
- `Select(dom, onChange?)` mengembalikan `{ init, setVal, getVal, unmount }`. `getVal()` membaca nilai semasa, manakala `init` tidak mencetuskan `onChange`.
