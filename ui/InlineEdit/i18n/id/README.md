# Mengedit teks satu baris di tempat

Cocok untuk teks pendek seperti nama pengguna dan nama panggilan. Klik ikon pensil atau klik ganda nilai saat ini; kotak input akan menggantikan baris tampilan dan menyorot teks asli. Tekan Enter atau klik centang untuk menyimpan, tekan Esc atau klik silang untuk membatalkan. Fokus yang berpindah akan tetap menyimpan draf.

```js
const [init, start, unmount] = InlineEdit(dom, 'Mira', rename, onSaved, 'nickname')
init('Nama Pengguna', 'Nama pengguna ini sudah digunakan')
```

- `rename(value)` menerima teks yang sudah dihapus spasi di awal dan akhir. Jika berhasil disimpan, mengembalikan `1`; jika ditolak, mengembalikan `0`; error jaringan langsung dilempar. Mendukung pengembalian asinkron.
- Konten kosong tidak dapat dikirim. Jika konten tidak berubah, input langsung ditutup. Kegagalan penyimpanan akan mempertahankan input; setelah diubah, dapat dicoba lagi. `onSaved(value)` opsional hanya dipanggil jika perubahan benar-benar berhasil.
- Parameter terakhir adalah atribut `autocomplete` pada kotak input asli, dengan nilai default `off`.
- `init(title, invalid?)` memperbarui label dan pesan penolakan. Dapat dipanggil lagi saat mengubah bahasa; input saat ini tetap dipertahankan.
- Tombol eksternal dapat memanggil `start()` untuk memulai pengeditan. Panggil `unmount()` saat meninggalkan halaman.

Saat mengirim beberapa kotak input secara bersamaan, gunakan `editForm` dari [EditRow](https://webc.site/zh/ui/EditRow) untuk memasang formulir di halaman terpisah.
