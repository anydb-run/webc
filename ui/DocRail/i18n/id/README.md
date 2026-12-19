# Sidebar yang menempel di atas dan menyesuaikan posisi serta tinggi sesuai navigasi atas

Tambahkan `.DocRail` pada sidebar agar tampil berdampingan dengan konten utama. Saat halaman digulir, sidebar akan tetap berada di bawah navigasi, dan jika kontennya terlalu panjang, sidebar dapat digulir secara terpisah.

```js
import './ui/DocRail/_.js'

const aside = $div('DocRail')
```

- `--nav-top` mengontrol posisi penempelan, dengan alokasi default 82px.
- `--rail-gap` mengontrol spasi kosong di bagian bawah, dengan alokasi default 20px. Tinggi maksimum dikurangi sebesar kedua jarak ini dari `100dvh`.
- [Menu](https://webc.site/zh/ui/Menu) dan [Timeline](https://webc.site/zh/ui/Timeline) sudah menyertakan gaya sidebar. Tata letak multi-kolom dapat digunakan bersama [DocGrid](https://webc.site/zh/ui/DocGrid).
