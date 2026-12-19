# Baca Markdown dalam tetingkap timbul

Jalankan `webc add BoxMd` untuk memaparkan perjanjian pengguna, dokumen bantuan dan halaman penjelasan. Semasa memanggil, masukkan alamat fail Markdown.

```js
import BoxMd from './ui/BoxMd/_.js'

await BoxMd('/legal/$LANG/terms.md')
```

`BoxMd(url, dom?)` menggunakan semula [Box](https://webc.site/zh/ui/Box) dan [Md](https://webc.site/zh/ui/Md). Secara lalai, ia dipasang pada nod akar halaman; apabila ditutup, fokus asal dipulihkan, dan `await BoxMd(url)` menghasilkan `false`. Tetingkap timbul ini hanya untuk bacaan; penutupannya tidak menghantar rekod persetujuan.

- Komponen menggunakan permintaan `GET` untuk meminta alamat dokumen; apabila pelayan berjaya, ia mengembalikan teks Markdown secara terus. Komponen membaca kandungan melalui `Response.text()`; ralat rangkaian atau respons bukan 2xx akan memaparkan butang cuba lagi.
- `$LANG` dalam alamat akan digantikan dengan bahasa semasa, contohnya `/legal/zh/terms.md`. Apabila bahasa ditukar dalam tetingkap timbul, kandungan dimuatkan semula dan permintaan sebelumnya dihentikan.
- Tajuk peringkat satu baris pertama dokumen dipaparkan di atas kandungan utama. Pautan relatif dan imej menggunakan direktori dokumen sebagai rujukan asas.
- Tetingkap timbul mengambil maksimum 76% ketinggian viewport, manakala kawasan tatalan kandungan mengambil maksimum 68%. Dokumen pendek mengecut mengikut kandungan; dokumen panjang ditatal menggunakan bar tatalan maya [Scroll](https://webc.site/zh/ui/Scroll), yang menyokong seretan, roda tatalan dan sentuhan.
- Apabila tetingkap timbul dibuka, [Load](https://webc.site/zh/ui/Load) dipaparkan serta-merta, sambil meminta dokumen dan memuatkan komponen paparan serta tatalan mengikut keperluan. Jika pemuatan gagal, boleh dicuba semula. Menekan `Esc` hanya menutup tetingkap timbul paling atas. Untuk penutupan manual, gunakan eksport bernama `mdDialog(url, dom?)` yang mengembalikan `[result, close]`. Panggil `close()` untuk menutup tetingkap timbul, dan `await result` untuk menunggu sehingga tetingkap timbul berakhir.
