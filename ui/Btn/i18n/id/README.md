# Sistem Tombol Seragam Kaca Cair

Berbasis token desain `Lg`, menyediakan tombol reguler, tombol aksi utama, tombol peringatan, tombol alat bulat, dan tombol ikon inline dengan spesifikasi seragam.

## Contoh Penggunaan

```js
const primary = $btn('Btn Main'),
  circle = $btn('BtnC')
```

## Penjelasan Kelas Gaya

- `.Btn`: tombol kapsul kaca reguler, mendukung modifikator `.Main` (biru utama), `.Err` (merah peringatan), dan `.Pill` (pil kaca cair membulat)
- `.BtnC`: tombol alat melayang bulat berukuran `44x44px`, mendukung `.Sm` (tombol bulat ringkas `28x28px`), dengan placeholder ikon `.Ico` bawaan
- `.BtnP`：Berbagi basis kapsul kaca yang sama dengan `.BtnC` untuk tombol pil berteks (tinggi `44px`, lebar menyesuaikan diri), `.A` menandakan item saat ini (bayangan cekung)
- `.BtnIco`: tombol ikon inline berukuran `32x32px` (otomatis mencegah penyempitan)
