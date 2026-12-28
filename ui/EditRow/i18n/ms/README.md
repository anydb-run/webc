# Sunting dan simpan pada baris asal

Sebelah kiri memaparkan nama medan dan nilai semasa; nilai kosong hanya memaparkan nama medan. Klik ikon pensel untuk mengembangkan borang, tekan Enter untuk menyimpan atau Esc untuk membatalkan. Pengesahan medan dikendalikan oleh [Input](https://webc.site/zh/ui/Input). Apabila penyerahan ditolak atau permintaan mengalami ralat, mesej akan dipaparkan di atas butang tindakan, dan draf akan dikekalkan untuk percubaan semula.

```js
const editor = (form, value) => {
    const [input, label, drop] = Input(form, value)
    label('Bandar')
    inputRequired(input)
    return [input, () => input.value.trim() || null, drop]
  },
  [init, start, unmount] = EditRow(dom, 'Lisbon', editor, onSaved)

init('Bandar semasa', 'Sila masukkan nama bandar')
```

- `EditRow(dom, value, editor, onSaved?, render?)` menerima rentetan semasa dan editor. Secara lalai, ia dipaparkan sebagai teks, tetapi anda juga boleh memaparkan avatar dan kandungan lain melalui `render(dom, value)`, serta mengembalikan fungsi pembersihan pilihan.
- `editor(form, value)` mengembalikan `[medan input pertama, submit, unmount]`. Semasa penyerahan, panggil `submit()`; jika berjaya, ia mengembalikan rentetan paparan baharu, jika ditolak, ia mengembalikan `null`, dan jika berlaku ralat, ia terus melontarkan pengecualian. Ia menyokong penyerahan asinkronus, dan input akan dikekalkan sekiranya gagal.
- `init(title, invalid?, action?)` mengemas kini nama medan, mesej penolakan, dan petunjuk ikon, sambil mengekalkan kandungan yang sedang disunting. Butang luaran juga boleh memanggil `start(button)` untuk memulakan penyuntingan.
- Selepas berjaya, panggil `onSaved(value)`. Panggil `unmount()` untuk membersihkan borang dan kandungan paparan; pemberitahuan kepada pemanggil untuk simpanan yang telah diserahkan tetap akan dibuat.

## Gunakan baris paparan dan borang secara berasingan

- `editLine(dom, onEdit, pos?)` mengembalikan baris paparan. Panggil `init(title, value, action)` untuk mengemas kini teks. `leading` di sebelah kiri boleh digunakan untuk meletakkan avatar, manakala `current` memaparkan nilai semasa. Ikon pensel menggunakan [Pop](https://webc.site/zh/ui/Pop) untuk memaparkan petunjuk tindakan, dengan kedudukan lalai di sebelah kiri. Klik ikon pensel untuk memanggil `onEdit`, dan apabila meninggalkan halaman, panggil `unmount()`.
- `editForm(dom, editor, value, onSaved, onCancel)` memasang borang dalam bekas yang ditentukan dan mengembalikan `[init, unmount]`. Panggil `init(invalid)` untuk menetapkan mesej penolakan. Editor boleh menerima parameter ketiga untuk butang simpan, dan tetapkan `disabled` sebelum kandungan sedia.
- Apabila hanya perlu mengubah suai satu baris teks pendek, anda boleh menggunakan [InlineEdit](https://webc.site/zh/ui/InlineEdit) secara terus.
