# Sistem butang seragam kaca cecair

Berasaskan token reka bentuk `Lg`, ia menyediakan butang biasa, butang operasi utama, butang amaran, butang alatan bulat dan butang ikon dalam baris dengan spesifikasi seragam.

## Contoh penggunaan

```js
const primary = $btn('Btn Main'),
  circle = $btn('BtnC')
```

## Penerangan kelas gaya

- `.Btn`: Butang kapsul kaca biasa, menyokong pengubah suai `.Main` (biru utama), `.Err` (merah amaran) dan `.Pill` (pil kaca cecair yang bulat)
- `.BtnC`: Butang alatan terapung bulat bersaiz `44x44px`, menyokong `.Sm` (butang bulat padat `28x28px`), dengan placeholder ikon `.Ico` terbina dalam
- `.BtnIco`: Butang ikon dalam baris bersaiz `32x32px` (mencegah kesesakan secara automatik)
