# Kad dan Senarai Kaca Kabur Tanpa Sambungan

Kad pautan/operasi bertekstur kaca lut sinar serta senarai grid adaptif; anak panah halus muncul di sebelah kanan semasa dihalatkan dan menyokong penyorotan keadaan aktif。

## Contoh Penggunaan

```js
const [setList, setActive, unmount] = Card(
  host,
  [['Copy', 'Salin komponen dengan satu klik', '/Copy']],
  ([name]) => console.log(name)
)
```

## Parameter dan Eksport

- Secara lalai, mengeksport `Card(dom, item_li, onPick)`: memasang grid kad, setiap item ialah `[name, brief, href?]`, dan mengembalikan `[setList, setActive, unmount]`
- Eksport bernama `cardOne(dom, name, brief, href, onTap)`: memasang satu kad dan mengembalikan `unmount()`
