# Sunting teks sebaris secara setempat

Sesuai untuk teks pendek seperti nama pengguna dan nama samaran. Klik ikon pensel atau dwiklik pada nilai semasa, kotak input akan menggantikan baris paparan serta memilih teks asal. Tekan Enter atau klik tanda semak untuk menyimpan, tekan Esc atau klik tanda silang untuk membatalkan. Draf akan dikekalkan apabila fokus dialihkan.

```js
const [init, start, unmount] = InlineEdit(dom, 'Mira', rename, onSaved, 'nickname')
init('nama pengguna', 'Nama pengguna ini telah digunakan')
```

- `rename(value)` menerima teks yang ruang hujung telah dibuang. Jika berjaya disimpan, ia mengembalikan `1`; jika ditolak, mengembalikan `0`; ralat rangkaian dilontarkan secara langsung. Sokongan untuk pulangan asinkronus disediakan.
- Kandungan kosong tidak boleh dihantar. Jika kandungan tidak berubah, ia ditutup secara langsung. Jika penyimpanan gagal, input dikekalkan dan boleh dicuba semula selepas diubah suai. `onSaved(value)` pilihan hanya dipanggil apabila perubahan sebenar berjaya.
- Parameter terakhir ialah `autocomplete` kotak input asli, dengan nilai lalai `off`.
- `init(title, invalid?)` mengemas kini label dan mesej penolakan. Ia boleh dipanggil semula apabila menukar bahasa, manakala input semasa kekal tidak berubah.
- Butang luaran boleh memanggil `start()` untuk memulakan penyuntingan. Panggil `unmount()` apabila meninggalkan halaman.

Apabila beberapa kotak input dihantar serentak, `editForm` daripada [EditRow](https://webc.site/zh/ui/EditRow) boleh digunakan untuk memasang borang pada halaman berasingan.
