# Komponen perender Markdown ringan dan aman

Merender teks Markdown menjadi node tata letak kanvas yang mulus, menyaring protokol tautan berbahaya, serta menyematkan blok kode `Code` dan tombol salin.

## Contoh penggunaan

```js
const [setMd, unmount] = Md(host, '# Judul\n\nIsi konten')
```

## Parameter dan ekspor

- Ekspor default `Md(dom, md_text)`: memasang kontainer dokumen dan mengembalikan `[setMd, unmount]`
- Ekspor bernama `mdSplit(md_text)`: mengekstrak baris pertama `# ` sebagai ringkasan, lalu mengembalikan `[brief, body]`
- Ekspor bernama `mdRender(host, md_text)`: langsung merender konten ke node yang ditentukan dan mengembalikan fungsi pembersihan
- Menamai ekspor `mdHydrate(root)`: secara otomatis membungkus blok kode `pre.MdCode` yang dirender secara statis dengan kontainer dan memasang tombol `Copy` untuk menyalin, lalu mengembalikan fungsi pelepasan
