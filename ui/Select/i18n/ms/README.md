# Pemilih juntai bawah asli ringan

Kawalan juntai bawah ringan yang menggunakan `select` asli lutsinar ditindih dengan label berkesan kaca neutral, menyepadukan pengalaman pop timbul asli untuk desktop dan mudah alih.

## Contoh penggunaan

```js
const [setVal, getVal, unmount] = Select(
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
- Membalikkan `[setVal, getVal, unmount]`: fungsi untuk menetapkan nilai, mendapatkan nilai, dan membersihkan pemasangan
