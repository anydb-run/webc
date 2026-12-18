# Tombol Kembali Frosted Glass Lingkaran

Tombol kembali frosted glass lingkaran yang spesifikasinya selaras dengan tombol alat global, mendukung lompatan tautan dan callback klik kustom.

## Contoh Penggunaan

```js
const unmount = Back(nav_left, '/', () => history.back())
```

## Parameter dan Nilai Kembalian

- `dom`: node induk tempat pemasangan
- `href`: alamat tautan lompatan, default `'/'`; jika string kosong diberikan, dirender sebagai tombol yang dapat diklik
- `onTap(e)`: callback klik opsional
- Nilai kembalian: fungsi pembersihan `unmount()`, menghapus node dan melepaskan langganan peristiwa serta bahasa
