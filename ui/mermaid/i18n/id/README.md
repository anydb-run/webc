# Mengkonversi Diagram Alur Mermaid ke SVG

Di area demonstrasi, beralih di antara cabang cache, percobaan ulang kegagalan, dan pengelompokan layanan; edit sumber kode untuk melihat pratinjau. Setiap contoh mempertahankan perubahannya secara terpisah; klik 「Kembalikan contoh」 hanya mengatur ulang contoh saat ini.

Peramban dan sisi server sama-sama dapat langsung menghasilkan diagram alur tanpa perlu mengakses elemen halaman. Komponen Markdown `Md` hanya memuat renderer ketika menemukan blok kode `mermaid`.

```js
const svg = mermaid(`flowchart TD
  subgraph api["Lapisan Akses"]
    direction LR
    A["Gateway<br>9000"] --> B["Layanan"]
  end
  B ==>|Tulis| C[("Penyimpanan")]`)
```

- `mermaid(src)` secara sinkron mengembalikan string SVG. Jika tipe diagram tidak didukung atau tidak ada node, mengembalikan string kosong; `Md` mempertahankan blok kode aslinya.
- `isFlowchart(src)` hanya memeriksa deklarasi `flowchart` atau `graph`; saat diimpor secara standalone, tidak memuat kode layout dan penggambaran.
- Untuk membaca koordinat node, panggil secara berurutan `parseFlow(src)`, `layoutGraph(parsed)`, dan `renderSvg(layout)`. Saat parsing gagal, `parseFlow` mengembalikan `null`.

## Tata Letak

- Mendukung `TD`, `TB`, `BT`, `LR`, `RL`. Grup bersarang dapat menentukan arah secara individual menggunakan `direction`.
- Judul grup terletak di atas bingkai, garis pendek di sisi kiri sejajar dengan bingkai. Koneksi antar-lapisan melintas di sisi luar lapisan tengah. Di layar sempit, gulir horizontal tersedia di dalam diagram `Md`.
- Ruang di kedua sisi penghubung dapat dihilangkan, misalnya `A-->B`. Gunakan `A & B --> C` untuk menggabungkan cabang, dan gunakan `A -.->|percobaan ulang| A` untuk menggambar loop sendiri.
- Node dapat menggunakan `<br>`, `\n`, atau karakter baris baru dalam tanda kutip untuk membagi baris. Baris pertama menampilkan nama, dan baris berikutnya menampilkan penjelasan dengan ukuran huruf lebih kecil.
- Mendukung node persegi, persegi tirus, kapsul, silinder, belah ketupat, lingkaran, dan subproses, serta garis solid, garis putus-putus, garis tebal, dan panah dua arah.

Node juga dapat ditulis sebagai `A@{ shape: cyl, label: "数据库" }`. Bentuk yang tidak didukung menampilkan label sebagai persegi panjang. Penghubung dapat diberi nomor; animasi dan kurva kustom belum ditangani untuk saat ini.

## Ekstensi dan Validasi

- Saat menambah sintaks node, daftarkan penanda awal/akhir dan nama bentuk di tabel bentuk `node.js`. Penanda awal yang panjang ditempatkan sebelum penanda awal yang pendek, misalnya cocokkan `[[` sebelum `[`.
- `scan.js` bertanggung jawab menentukan batas pernyataan, atribut, dan label. Koma, titik koma, dan baris baru dalam tanda kutip tetap dipertahankan, dan kurung dalam nilai atribut dapat bersarang. Gaya masih divalidasi secara terpisah oleh `style.js`.
- `rank.js` menelusuri node dengan tumpukan eksplisit, dan hanya membuang edge balik serta edge berulang saat menghitung level. `route.js` mendistribusikan port berdasarkan penghubung asli; kurva hanya diambil contoh jika diagram memiliki label penghubung.
- Setelah mengubah sintaks atau tata letak, jalankan `bun test test/mermaid.test.js test/dist.test.js` untuk memeriksa struktur diagram, koordinat, dan ukuran impor sesuai permintaan. Gunakan demonstrasi halaman untuk meninjau ulang cabang, loop sendiri, dan pengelompokan.

## Skema Warna

Grup terluar dan label koneksi bersifat transparan, grup bersarang abu-abu muda, node latar putih. Koneksi terputus di bingkai label untuk menghindari memotong teks. Bayangan tidak digunakan secara default.

- `--mmd-border` secara konsisten mengontrol bingkai grup dan node.
- `--mmd-accent` mengontrol garis pendek judul, garis tebal beserta labelnya, secara default mengikuti warna utama situs `--c-main`. `--mmd-line` mengontrol koneksi biasa.
- `--mmd-fg` dan `--mmd-sub` masing-masing mengontrol teks utama dan teks deskripsi. Label koneksi menggunakan semi-bold, bingkai berwarna sama dengan teks, tebal garis mengikuti ketebalan stroke teks, label garis tebal menggunakan warna utama, label biasa menggunakan warna teks deskripsi.
- `--mmd-group` mengontrol warna latar grup bersarang, `--mmd-card` mengontrol warna latar node. `--mmd-node` dapat menimpa warna latar node.
- Warna node yang ditentukan menggunakan `style` atau `classDef` dalam diagram memiliki prioritas lebih tinggi daripada gaya default.
