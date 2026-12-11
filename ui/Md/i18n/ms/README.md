# Komponen Pemaparan Markdown Ringan & Selamat

Memaparkan teks Markdown kepada nod susun atur kanvas yang lancar, menapis protokol pautan berbahaya serta menyepadukan blok kod `Code` dan butang salin.

## Contoh Penggunaan

```js
const [setMd, unmount] = Md(host, '# Tajuk\n\nKandungan utama')
```

## Parameter dan Eksport

- Eksport lalai `Md(dom, md_text)`：memasang bekas dokumen dan mengembalikan `[setMd, unmount]`
- Eksport bernama `mdSplit(md_text)`：mengekstrak baris pertama `# ` sebagai ringkasan, dan mengembalikan `[brief, body]`
- Eksport bernama `mdRender(host, md_text)`：memaparkan kandungan terus ke nod yang ditentukan dan mengembalikan fungsi pembersihan
- Namakan dan eksport `mdHydrate(root)`: secara automatik membalut blok kod `pre.MdCode` yang dirender secara statik dengan bekas dan memasang butang salinan `Copy`, kemudian mengembalikan fungsi nyahpasang
