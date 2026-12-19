# Sistem Tombol Seragam Kaca Cair

Berbasis token desain `Lg`, menyediakan tombol reguler, tombol aksi utama, tombol peringatan, tombol alat bulat, dan tombol ikon inline dengan spesifikasi seragam.

## Poin-poin integrasi

Di titik masuk komponen, impor `./ui/Btn/_.js`. Event tombol diikat oleh pemanggil. Saat permintaan dikirim, atur `button.disabled = true`, lalu pulihkan sesuai status bisnis setelah selesai. Tombol harus tetap dinonaktifkan selama hitung mundur kode verifikasi masih berjalan. Tombol ikon wajib menyertakan label yang dapat dibaca.

## Contoh Penggunaan

```js
const primary = $btn('Btn Main'),
  circle = $btn('BtnC')
```

## Penjelasan Kelas Gaya

- `.Btn`: tombol kapsul kaca reguler, mendukung modifikator `.Main` (biru utama), `.Err` (merah peringatan), dan `.Pill` (pil kaca cair membulat)
- `.Btn.Add` menampilkan tanda tambah di depan teks dengan warna yang mengikuti warna teks, dan tetap terlihat saat di-hover maupun ditekan. Dapat dikombinasikan dengan `.Main` dan `.LgBtn`.
- `.Btn.Multiline`: Teks panjang otomatis pindah baris, dan tinggi tombol menyesuaikan konten. Cocok untuk operasi berdampingan di layar sempit.
- `.BtnC`: tombol alat melayang bulat berukuran `44x44px`, mendukung `.Sm` (tombol bulat ringkas `28x28px`), dengan placeholder ikon `.Ico` bawaan
- `.BtnP`：Berbagi basis kapsul kaca yang sama dengan `.BtnC` untuk tombol pil berteks (tinggi `44px`, lebar menyesuaikan diri), `.A` menandakan item saat ini (bayangan cekung)
- `.BtnIco`: tombol ikon inline berukuran `32x32px` (otomatis mencegah penyempitan)
