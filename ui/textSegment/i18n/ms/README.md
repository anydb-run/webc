# Segmen teks mengikut perkataan dan grafem

Pembarisan dan animasi per-huruf berkongsi peraturan pengsegregan, mengekalkan ruang kosong, tanda baca dan kedudukan dalam teks asal. Teks bertaut sesuai dipaparkan mengikut perkataan, sedangkan tanda fonetik gabungan dan emoj sesuai dipaparkan mengikut grafem.

```js
import { word, grapheme } from '../textSegment/_.js'

const parts = word(text, lang)
const glyphs = grapheme(text, lang)
```

Dua-dua fungsi menerima teks asal dan label bahasa pilihan, serta mengembalikan hasil pengsegregan yang boleh diulang. Setiap segmen mempunyai `segment` sebagai petikan teks asal dan `index` sebagai kedudukan permulaan. Dapatkan kedudukan akhir dengan `index + segment.length`, yang boleh terus diberikan kepada `Range` nod teks. Apabila mengsegregan mengikut perkataan, `isWordLike` juga boleh dibaca untuk menentukan sama ada ia merupakan perkataan.

Rentetan kosong menghasilkan sifar segmen. Apabila label bahasa kosong atau tidak sah, bahasa lalai persekitaran pelaksanaan digunakan. Sekiranya `Intl.Segmenter` tiada dalam persekitaran, `undefined` dikembalikan dan pihak pemanggil menentukan tindakan sandaran. Contohnya, penyesuaian saiz fon memenggal baris mengikut kod titik, dan animasi per-perkataan memotong mengikut ruang kosong bagi mengelakkan pemecahan teks bertaut.

Setiap tahap kehalusan hanya menggunakan semula pemotong perkataan bagi bahasa yang paling kebelakangan. Menukar bahasa tidak mengubah hasil yang telah dikembalikan. Komponen tidak menyimpan teks asal, jadi tiada pembersihan diperlukan.
