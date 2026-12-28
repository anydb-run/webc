# Komponen Petunjuk Gelembung Terapung Ringan Berjenis Kaca

Gelembung petunjuk boleh diletakkan di atas, bawah, kiri, atau kanan elemen pencetus. Ia dipaparkan apabila tetikus dilayan atau fokus papan kekunci diperoleh, dan disembunyikan dengan mengalihkan tetikus selepas diklik. Apabila perlu mengekalkan gelembung kelihatan atau berinteraksi dengan kandungan, panggil `setOpen(true)`, dan selepas selesai, panggil `setOpen(false)` untuk melepaskan penetapan.

## Perkara penting integrasi

Dua fungsi pemaparan diperlukan, masing-masing untuk mencipta kawasan pencetus dan kandungan gelembung. Kedua-duanya boleh mengembalikan fungsi pembersihan. Apabila mengawal secara manual, gunakan `setOpen(true, cls)` untuk membuka dan melampirkan gaya status, `setOpen(false)` untuk menutup, dan `unmount()` untuk melepaskan kedua-dua kawasan.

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
- `pos`: Arah paparan, menyokong `'top'`, `'bottom'`, `'left'`, `'right'`, dengan lalai `'top'`. Apabila menggunakan `'start'` atau `'end'`, gelembung akan bertukar sisi secara automatik mengikut arah penulisan halaman.
- `cls`：Nama kelas tambahan yang ditambah pada nod akar
- Mengembalikan `[setOpen, unmount]`：`setOpen(open, extra_cls)` digunakan untuk mengawal aktif/nonaktif dan kelas status tambahan (seperti `'Done'`), manakala `unmount()` digunakan untuk nyahpasang dan pembersihan
