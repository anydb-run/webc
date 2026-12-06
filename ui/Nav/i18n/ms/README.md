# Bar navigasi siling terapung lutsinar

Bar navigasi tanpa bingkai lutsinar dengan slot di kedua-dua belah, menyokong pengecilan automatik apabila menatal ke bawah dan pemunculan semula apabila menatal ke atas.

## Contoh penggunaan

```js
const [left, right, unmount] = Nav(scroll_inner, scroll_view)
```

## Parameter dan nilai pulangan

- `dom`: nod hos untuk pemasangan
- `scroll_view`: bekas pilihan untuk memantau tatalan; selepas dimasukkan, fungsi pengecilan semasa menatal ke bawah dan paparan semasa menatal ke atas akan diaktifkan
- Mengembalikan `[left, right, unmount]`: bekas slot kiri dan kanan serta fungsi pembersihan nyahpasang
