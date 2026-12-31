# Edit dan simpan di baris asli

Sebelah kiri menampilkan nama kolom dan nilai saat ini; jika kosong, hanya nama kolom yang ditampilkan. Klik ikon pensil untuk membuka formulir, tekan Enter untuk menyimpan, atau Esc untuk membatalkan. Validasi kolom ditangani oleh [Input](https://webc.site/zh/ui/Input). Jika pengiriman ditolak atau terjadi pengecualian permintaan, pesan ditampilkan di atas tombol operasi, dan draf dipertahankan untuk percobaan ulang.

```js
const editor = (form, value) => {
    const [input, label, drop] = Input(form, value)
    label('Kota')
    inputRequired(input)
    return [input, () => input.value.trim() || null, drop]
  },
  [init, start, unmount] = EditRow(dom, 'Lisbon', editor, onSaved)

init('Kota saat ini', 'Silakan masukkan nama kota')
```

- `EditRow(dom, value, editor, onSaved?, render?)` menerima string saat ini dan editor. Secara default ditampilkan sebagai teks, tetapi dapat juga menampilkan avatar atau konten lain melalui `render(dom, value)`, yang mengembalikan fungsi pembersihan opsional.
- `editor(form, value)` mengembalikan `[input pertama, submit, unmount]`. Saat mengirim, panggil `submit()`; jika berhasil, mengembalikan string tampilan baru, jika ditolak, mengembalikan `null`, dan jika terjadi pengecualian, langsung dilempar. Mendukung pengiriman asinkron; jika gagal, input tetap dipertahankan.
- `init(title, invalid?, action?)` memperbarui nama kolom, pesan penolakan, dan petunjuk ikon, sambil mempertahankan konten yang sedang diedit. Tombol eksternal juga dapat memanggil `start(button)` untuk memulai pengeditan.
- Setelah berhasil, panggil `onSaved(value)`. Panggil `unmount()` untuk membersihkan formulir dan konten tampilan; penyimpanan yang telah dikirim tetap akan memberi tahu pemanggil.

## Menggunakan baris tampilan dan formulir secara terpisah

- `editLine(dom, onEdit, pos?)` mengembalikan baris tampilan. Panggil `init(title, value, action)` untuk memperbarui teks. `leading` di sebelah kiri dapat digunakan untuk memasang avatar, sedangkan `current` menampilkan nilai saat ini. Ikon pensil menggunakan [Pop](https://webc.site/zh/ui/Pop) untuk menampilkan petunjuk operasi, dengan posisi default di sebelah kiri. Mengklik ikon pensil memanggil `onEdit`, dan meninggalkan halaman memanggil `unmount()`.
- `editForm(dom, editor, value, onSaved, onCancel)` memasang formulir di dalam kontainer yang ditentukan dan mengembalikan `[init, unmount]`. Panggil `init(invalid)` untuk mengatur pesan penolakan. Editor dapat menerima parameter ketiga berupa tombol simpan, yang dapat diatur ke `disabled` sebelum konten siap.
- Jika hanya perlu mengubah satu baris teks pendek, Anda dapat langsung menggunakan [InlineEdit](https://webc.site/zh/ui/InlineEdit).
