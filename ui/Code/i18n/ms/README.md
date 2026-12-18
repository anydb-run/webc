# Bekas paparan kod berwarna cerah dan salinan satu klik

Blok kod dan kotak arahan sebaris berkesan kaca bergradien lembut berwarna cerah, dengan butang salin ikon `Copy` terbina dalam.

## Contoh penggunaan

```js
const [setText, unmount] = Code(host, 'bun x @webc.site/cli add Copy', 'sh', true)
```

## Parameter dan nilai pulangan

- `dom`: nod hos untuk pemasangan
- `text`: Rentetan kod awal, kemudiannya dikemas kini secara setempat melalui `setText(text)`
- `lang`: penanda bahasa (pilihan)
- `inline`: sama ada mengaktifkan mod arahan sebaris padat, lalai `false`
- Mengembalikan `[setText, unmount]`: fungsi pengemaskinian kandungan dan fungsi pembersihan nyahpasang
