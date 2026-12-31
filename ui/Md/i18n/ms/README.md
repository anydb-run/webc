# Komponen Pemaparan Markdown Ringan & Selamat

Memaparkan teks Markdown kepada nod susun atur kanvas yang lancar, menapis protokol pautan berbahaya serta menyepadukan blok kod `Code` dan butang salin.

## Perkara penting untuk integrasi

Hantar bekas dan teks Markdown untuk memaparkan kandungan utama; blok kod dan butang salin dipasang oleh komponen. Jika pihak pemanggil telah menjana HTML statik, gunakan `mdHydrate(root)` untuk mengambil alih blok kod bagi mengelakkan paparan semula kandungan utama.

## Contoh Penggunaan

```js
const [setMd, unmount] = Md(host, '# Tajuk\n\nKandungan utama')
```

Teks kod akan dipaparkan serta-merta. Apabila blok kod ditemui, `Code` dan `Copy` akan dimuatkan; sementara menunggu, `Load` bersaiz kecil akan dipaparkan di penjuru kanan atas. Jika pemuatan gagal, teks masih boleh dipilih secara manual. Cipta pilihan paparan melalui `mdOptions()` daripada [markdown](https://webc.site/zh/ui/markdown) dan hantarkannya sebagai parameter keempat. Panggil `setMd(next_md, next_opt)` untuk mengemas kini kandungan, dan panggil `unmount()` semasa nyahpasang.

## Beberapa carta alir dalam dokumen yang sama

Setiap carta ditulis berasingan dalam satu blok kod `mermaid`. Carta pertama mencetuskan muat turun renderer, manakala carta lain berkongsi muatan yang sama. Semasa menunggu, [Load](../Load/) akan dipaparkan di kedudukan setiap carta. Artikel tanpa carta alir tidak akan memuat turun renderer.

Sebagai contoh, dua carta di bawah boleh menggunakan nombor nod yang sama tanpa saling menjejaskan.

```mermaid
flowchart LR
  A[Edit artikel] ==>|Simpan| B[Jana halaman]
```

```mermaid
graph LR
  A[Buka halaman] ==>|Muat mengikut keperluan| B[Paparkan carta alir]
```

Apabila muat modul gagal, jenis carta tidak disokong, atau tiada nod dalam carta, kod sumber yang sepadan akan dikekalkan. Selepas mengemas kini kandungan utama atau menyahpasang komponen, tugasan muatan lama tidak akan mengubah kandungan baharu.

## Parameter dan Eksport

- Eksport lalai `Md(dom, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)`: memasang bekas dokumen dan mengembalikan `[setMd, unmount]`. `setMd(next_md, next_opt)` menggantikan kandungan utama dan pilihan.
- `codeMount(host, code, lang)` boleh digunakan untuk menyesuaikan blok kod secara khusus. `host` ialah nod penanda tempat blok kod, `code` ialah teks kod, dan `lang` ialah penanda bahasa pagar. Item kedua dalam nilai pulangan berfungsi sebagai fungsi nyahpasang. Menghantar paduan balik ini akan mengambil alih semua blok kod, termasuk carta alir.
- `opt` menerima pilihan paparan daripada [markdown](https://webc.site/zh/ui/markdown), termasuk `breaks`, `strip_h1`, `heading_ids`, `ext_blank`, `href_prefix`, `src_prefix`, `hrefResolve`, `mathRender` dan `font_url`.
- Panggilan balik pilihan `onTitle(title)` menerima tajuk aras pertama daripada baris pertama secara serentak semasa paparan awal dan setiap kali kandungan utama diganti. Jika tiada tajuk, rentetan kosong akan diterima. Ia boleh digunakan terus untuk mengemas kini tajuk tetingkap timbul.
- Jika hanya perlu membaca tajuk dan metadata, import `mdBrief` daripada `@webc.site/ui/markdown.js` untuk mengelakkan pemuatan gaya komponen.
- Eksport bernama `mdSplit(md_text = '')`: mengekstrak tajuk `# ` yang pertama sebagai ringkasan, dan mengembalikan `[brief, body, meta]`.
- Eksport bernama `mdRender(host, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)`: memaparkan kandungan terus ke nod yang ditentukan dan mengembalikan fungsi pembersihan.
- Eksport bernama `mdHydrate(root)`: memuatkan renderer dan butang salin secara berasingan untuk carta alir dan blok kod biasa dalam halaman statik. Fungsi nyahpasang yang dipulangkan akan memulihkan nod asal.
