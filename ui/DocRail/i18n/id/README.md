# Sidebar yang menempel di atas dan menyesuaikan posisi serta tinggi sesuai navigasi atas

Tambahkan `.DocRail` pada sidebar agar tampil berdampingan dengan konten utama. Saat halaman digulir, sidebar akan tetap berada di bawah navigasi, dan jika kontennya terlalu panjang, sidebar dapat digulir secara terpisah.

```js
import './ui/DocRail/_.js'

const aside = $div('DocRail')
```

- Dokumentasi navigasi, daftar isi artikel, dan lini masa blog menggunakan daftar gulir [Scroll](https://webc.site/zh/ui/Scroll), dengan judul dan bilah filter tetap berada di bagian atas. Ketika daftar melebihi tinggi yang tersedia, gulir atau gerakkan penunjuk ke area penggeser untuk melihat bilah gulir. Saat beralih artikel, item saat ini akan digulirkan ke area yang terlihat.
- `--nav-top` mengontrol posisi penempelan, dengan alokasi default 82px.
- `--rail-gap` mengontrol spasi kosong di bagian bawah, dengan alokasi default 20px. Tinggi maksimum dikurangi sebesar kedua jarak ini dari `100dvh`.
- [Menu](https://webc.site/zh/ui/Menu) dan [Timeline](https://webc.site/zh/ui/Timeline) sudah menyertakan gaya sidebar. Tata letak multi-kolom dapat digunakan bersama [DocGrid](https://webc.site/zh/ui/DocGrid).
