# Komponen Petunjuk Gelembung Terapung Ringan Berjenis Kaca

Memasang gelembung petunjuk terapung empat arah (atas, bawah, kiri, kanan) di sekeliling elemen pencetus, muncul secara lancar apabila dihalakan, difokuskan atau diaktifkan secara terkawal.

## Contoh Penggunaan

```js
const [setOpen, unmount] = Pop(
  container,
  (trig) => $txt(trig, 'Hover me'),
  (tip) => $txt(tip, 'Tooltip content'),
  'top'
)
```

## Parameter dan Nilai Pulangan

- `dom`：Nod hos pemasangan
- `triggerRender(trig)`：Memasang kandungan kawasan pencetus dan boleh mengembalikan fungsi pembersihan
- `popRender(tip)`：Memasang kandungan gelembung petunjuk dan boleh mengembalikan fungsi pembersihan
- `pos`：Arah paparan, menyokong `'top'`, `'bottom'`, `'left'`, `'right'`, lalai `'top'`
- `cls`：Nama kelas tambahan yang ditambah pada nod akar
- Mengembalikan `[setOpen, unmount]`：`setOpen(open, extra_cls)` digunakan untuk mengawal aktif/nonaktif dan kelas status tambahan (seperti `'Done'`), manakala `unmount()` digunakan untuk nyahpasang dan pembersihan
