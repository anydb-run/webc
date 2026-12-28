# Butang Kembali Kaca Kabur Berbulat

Butang kembali kaca kabur berbentuk bulat yang selaras dengan spesifikasi butang alat global, menyokong pautan lompatan dan panggilan balik klik tersuai.

## Titik utama penyepaduan

Untuk pautan sahaja, hantar `Back(dom, href)`. Apabila menyepadukan dengan penghala, hantar pula `onTap(event)`. Komponen akan menghalang lompatan lalai pautan, dan fungsi balik akan menentukan destinasi. Untuk butang semata-mata, gunakan alamat kosong. Apabila membuang navigasi, panggil fungsi nyahpasang yang dikembalikan.

## Contoh Penggunaan

```js
const unmount = Back(nav_left, '/', () => history.back())
```

## Parameter dan Nilai Pulangan

- `dom`: nod hos pemasangan
- `href`: alamat pautan lompatan, lalai `'/'`; apabila rentetan kosong dihantar, dipaparkan sebagai butang yang boleh diklik
- `onTap(e)`: panggilan balik klik pilihan
- Nilai pulangan: fungsi pembersihan `unmount()`, membuang nod dan melepaskan langganan peristiwa serta bahasa
