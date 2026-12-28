# Membaca Markdown dalam pop-up

Jalankan `webc add BoxMd` untuk menampilkan perjanjian pengguna, dokumen bantuan, dan halaman penjelasan. Saat memanggil, teruskan alamat file Markdown.

```js
import BoxMd from './ui/BoxMd/_.js'

await BoxMd('/legal/$LANG/terms.md')
```

`BoxMd(url, dom?)` menggunakan kembali [Box](https://webc.site/zh/ui/Box) dan [Md](https://webc.site/zh/ui/Md). Secara default, komponen ini dipasang ke akar halaman. Saat ditutup, fokus dikembalikan ke posisi semula, dan `await BoxMd(url)` mengembalikan `false`. Pop-up ini hanya untuk membaca; penutupannya tidak akan mengirimkan catatan persetujuan.

- Komponen ini menggunakan permintaan `GET` untuk mengambil alamat dokumen. Jika server berhasil, teks Markdown akan langsung dikembalikan. Komponen membaca isi utama melalui `Response.text()`. Jika terjadi gangguan jaringan atau respons bukan 2xx, tombol coba lagi akan ditampilkan.
- `$LANG` dalam alamat akan diganti dengan bahasa saat ini, misalnya `/legal/zh/terms.md`. Saat bahasa diubah di dalam pop-up, halaman akan dimuat ulang dan permintaan sebelumnya akan dibatalkan.
- Judul tingkat pertama di baris pertama dokumen ditampilkan di atas isi utama. Tautan relatif dan gambar menggunakan direktori dokumen sebagai acuan.
- Pop-up menempati maksimal 76% dari tinggi viewport, sedangkan area gulir isi utama menempati maksimal 68%. Dokumen pendek menyusut sesuai konten, sedangkan dokumen panjang digulir melalui bilah gulir virtual [Scroll](https://webc.site/zh/ui/Scroll) yang mendukung seretan, roda gulir, dan sentuhan.
- Saat pop-up dibuka, [Load](https://webc.site/zh/ui/Load) langsung ditampilkan, sementara dokumen diminta dan komponen perenderan serta gulir dimuat sesuai kebutuhan. Jika pemuatan gagal, pengguna dapat mencobanya lagi. Menekan `Esc` hanya akan menutup pop-up paling atas. Jika perlu menutup secara manual, gunakan ekspor bernama `mdDialog(url, dom?)` yang mengembalikan `[result, close]`. Panggil `close()` untuk menutup pop-up, dan gunakan `await result` untuk menunggu hingga pop-up selesai.
