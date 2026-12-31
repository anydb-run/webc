# Komponen perender Markdown ringan dan aman

Merender teks Markdown menjadi node tata letak kanvas yang mulus, menyaring protokol tautan berbahaya, serta menyematkan blok kode `Code` dan tombol salin.

## Poin-poin Integrasi

Teruskan kontainer dan teks Markdown untuk menampilkan isi utama; blok kode dan tombol salin akan dipasang oleh komponen. Jika pemanggil telah menghasilkan HTML statis, gunakan `mdHydrate(root)` untuk mengambil alih blok kode guna menghindari perenderan ulang isi utama.

## Contoh penggunaan

```js
const [setMd, unmount] = Md(host, '# Judul\n\nIsi konten')
```

Teks kode akan langsung ditampilkan. Saat menemui blok kode, `Code` dan `Copy` akan dimuat; selama menunggu, teks kecil `Load` ditampilkan di pojok kanan atas. Jika pemuatan gagal, pengguna tetap dapat memilih teks secara manual. Buat opsi perenderan melalui `mdOptions()` dari [markdown](https://webc.site/zh/ui/markdown), lalu teruskan sebagai parameter keempat. Panggil `setMd(next_md, next_opt)` untuk memperbarui konten, dan panggil `unmount()` saat melepas komponen.

## Beberapa diagram alir dalam satu dokumen yang sama

Setiap diagram ditulis terpisah dalam blok kode `mermaid`. Diagram pertama memicu pengunduhan renderer; diagram lainnya berbagi pemuatan yang sama. Selama menunggu, setiap posisi diagram menampilkan [Load](../Load/). Artikel tanpa diagram alir tidak akan mengunduh renderer.

Misalnya, dua diagram di bawah dapat menggunakan penomoran node yang sama tanpa saling memengaruhi.

```mermaid
flowchart LR
  A[Sunting artikel] ==>|Simpan| B[Hasilkan halaman]
```

```mermaid
graph LR
  A[Buka halaman] ==>|Muat saat diperlukan| B[Tampilkan diagram alir]
```

Jika pemuatan modul gagal, tipe diagram tidak didukung, atau diagram tidak memiliki node, kode sumber terkait akan dipertahankan. Setelah konten diperbarui atau komponen dilepas, tugas pemuatan lama tidak akan menimpa konten baru.

## Parameter dan ekspor

- Ekspor default `Md(dom, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)`: memasang kontainer dokumen dan mengembalikan `[setMd, unmount]`. `setMd(next_md, next_opt)` menggantikan isi utama dan opsi.
- `codeMount(host, code, lang)` dapat digunakan untuk menyesuaikan blok kode secara khusus. `host` adalah node placeholder blok kode, `code` adalah teks kode, dan `lang` adalah penanda bahasa pagar. Elemen kedua nilai balik berfungsi sebagai fungsi unmount. Meneruskan balikan ini akan mengambil alih semua blok kode, termasuk diagram alir.
- `opt` menerima opsi perenderan dari [markdown](https://webc.site/zh/ui/markdown), termasuk `breaks`, `strip_h1`, `heading_ids`, `ext_blank`, `href_prefix`, `src_prefix`, `hrefResolve`, `mathRender`, dan `font_url`.
- Callback opsional `onTitle(title)` akan menerima judul heading tingkat pertama secara sinkron saat perenderan pertama dan setiap kali isi utama diganti. Jika tidak ada judul, akan diterima string kosong. Callback ini dapat langsung digunakan untuk memperbarui judul pop-up.
- Jika hanya perlu membaca judul dan metadata, impor `mdBrief` dari `@webc.site/ui/markdown.js` untuk menghindari pemuatan gaya komponen.
- Ekspor bernama `mdSplit(md_text = '')`: mengekstrak judul `# ` pertama sebagai ringkasan, lalu mengembalikan `[brief, body, meta]`.
- Ekspor bernama `mdRender(host, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)`: langsung merender konten ke node yang ditentukan dan mengembalikan fungsi pembersihan.
- Ekspor bernama `mdHydrate(root)`: memuat renderer dan tombol salin secara terpisah untuk diagram alir dan blok kode biasa di halaman statis. Fungsi unmount yang dikembalikan akan memulihkan node asli.
