# Butang Kembali Kaca Kabur Berbulat

Butang kembali kaca kabur berbentuk bulat yang selaras dengan spesifikasi butang alat global, menyokong pautan lompatan dan panggilan balik klik tersuai.

## Contoh Penggunaan

```js
const unmount = Back(nav_left, '/', () => history.back())
```

## Parameter dan Nilai Pulangan

- `dom`: nod hos pemasangan
- `href`: alamat pautan lompatan, lalai `'/'`; apabila rentetan kosong dihantar, dipaparkan sebagai butang yang boleh diklik
- `onTap(e)`: panggilan balik klik pilihan
- Nilai pulangan: fungsi pembersihan `unmount()`, membuang nod dan melepaskan langganan peristiwa serta bahasa
