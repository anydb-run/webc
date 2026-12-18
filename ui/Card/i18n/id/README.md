# Kartu dan Daftar Kaca Buram Mulus

Kartu tautan/operasi bertekstur kaca semi-transparan serta daftar grid adaptif; saat di-hover, panah tipis muncul di sisi kanan dan mendukung penyorotan status aktif.

## Contoh Penggunaan

```js
const [setList, setActive, unmount] = Card(
  host,
  [['Copy', 'Salin komponen dengan satu klik', '/Copy']],
  ([name]) => console.log(name)
)
```

## Parameter dan Ekspor

- Secara default mengekspor `Card(dom, item_li, onPick)`: memasang kisi kartu, setiap item berupa `[name, brief, href?]`, mengembalikan `[setList, setActive, unmount]`
- Ekspor bernama `cardOne(dom, name, brief, href, onTap)`: memasang satu kartu dan mengembalikan `unmount()`
