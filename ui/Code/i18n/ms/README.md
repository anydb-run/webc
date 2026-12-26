# Bekas paparan kod berwarna cerah dan salinan satu klik

Blok kod dan kotak arahan sebaris berkesan kaca bergradien lembut berwarna cerah, dengan butang salin ikon `Copy` terbina dalam.

## Perkara Penting Integrasi

Apabila hanya memaparkan satu petikan teks, gunakan `Code(dom, text)`. Penanda bahasa dan mod dalam talian boleh ditinggalkan. Apabila arahan berubah, panggil `setText(next)` secara terus; butang salin akan membaca kandungan yang dikemas kini. Apabila blok kod dialih keluar, panggil `unmount()` untuk membersihkan interaksi salinan sekali gus.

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
- Apabila nod kod sedia ada, gunakan eksport bernama `codeCopy(root, code)` untuk menambah butang salin pada bekas. Memanggil fungsi pembersihan yang dikembalikan akan mengalih keluar butang sambil mengekalkan kod asal.
