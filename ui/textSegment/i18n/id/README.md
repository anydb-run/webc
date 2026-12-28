# Memecah Teks Berdasarkan Kata dan Grafem

Penataan huruf dan animasi per karakter bersama-sama menggunakan aturan segmentasi, serta mempertahankan spasi, tanda baca, dan posisi di dalam teks asli. Teks serangkai cocok ditampilkan per kata, sedangkan tanda diakritik penggabungan dan emoji cocok ditampilkan per grafem.

```js
import { word, grapheme } from '../textSegment/_.js'

const parts = word(text, lang)
const glyphs = grapheme(text, lang)
```

Kedua fungsi menerima teks asli dan label bahasa opsional, lalu mengembalikan hasil segmentasi yang dapat diiterasi. Setiap `segment` adalah potongan teks asli, dan `index` adalah posisi awal. Gunakan `index + segment.length` untuk mendapatkan posisi akhir, yang dapat langsung diberikan ke `Range` pada node teks. Pada segmentasi per kata, Anda juga dapat membaca `isWordLike` untuk menentukan apakah potongan tersebut berupa kata.

String kosong menghasilkan nol segmen. Jika label bahasa kosong atau tidak valid, gunakan bahasa bawaan lingkungan runtime. Jika lingkungan tidak memiliki `Intl.Segmenter`, kembalikan `undefined`; pemanggil menentukan perilaku cadangan. Misalnya, penyesuaian ukuran huruf melakukan perbaris berdasarkan code point, dan animasi per kata memecah berdasarkan spasi untuk menghindari memotong teks serangkai.

Setiap granularitas hanya menggunakan ulang segmenter dari satu bahasa terakhir yang digunakan. Mengganti bahasa tidak mengubah hasil yang sudah dikembalikan. Komponen tidak menyimpan teks asli, sehingga tidak perlu pembersihan.
