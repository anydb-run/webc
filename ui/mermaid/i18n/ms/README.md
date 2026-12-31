# Menukar Grafik Aliran Mermaid kepada SVG

Alih antara cabang kamilan, percubaan semula bagi kegagalan, dan kumpulan perkhidmatan di kawasan demonstrasi, kemudian sunting kod sumber untuk pratonton. Setiap contoh mengekalkan pindaannya secara berasingan; tekan「Pulihkan Contoh」hanya untuk menetapkan semula contoh semasa.

Pelayar dan pelayan boleh menjana grafik aliran secara langsung tanpa perlu mengakses elemen halaman. Komponen Markdown `Md` hanya memuatkan penghentap apabila menemui blok kod `mermaid`.

```js
const svg = mermaid(`flowchart TD
  subgraph api["Lapisan Pemasukan"]
    direction LR
    A["Gerbang<br>9000"] --> B["Perkhidmatan"]
  end
  B ==>|Tulis| C[("Storan")])
```

- `mermaid(src)` mengembalikan rentetan SVG secara serentak. Apabila jenis carta tidak disokong atau tiada nod, fungsi mengembalikan rentetan kosong, dan `Md` mengekalkan blok kod asal.
- `isFlowchart(src)` hanya mengesahkan pengisytiharan `flowchart` atau `graph`, dan apabila dimuatkan secara berasingan, kod susun atur dan pelukisan tidak dimuatkan.
- Untuk membaca koordinat nod, panggil `parseFlow(src)`, `layoutGraph(parsed)`, dan `renderSvg(layout)` secara berurutan. Apabila penguraian gagal, `parseFlow` mengembalikan `null`.

## Susun Atur

- Menyokong `TD`, `TB`, `BT`, `LR`, `RL`. Kumpulan bersarang boleh menetapkan arah secara berasingan menggunakan `direction`.
- Tajuk kumpulan terletak di atas bingkai, dan garisan pendek di sebelah selaras dengan bingkai. Sambungan merentas lapisan dilayarkan di bahagian luar lapisan pertengahan. Pada skrin sempit, dapat digulung secara mendatar dalam carta `Md`.
- Ruang kosong di kedua-dua hujung garisan penghubung boleh dikhaskan, contohnya `A-->B`. Guna `A & B --> C` untuk menyambung cabang, dan `A -.->|percubaan semula| A` untuk melukis gelung diri.
- Nod boleh menggunakan `<br>`, `\n`, atau aksara baris baharu dalam tanda petik untuk membahagikan baris. Baris pertama memaparkan nama, manakala baris seterusnya memaparkan penerangan dalam saiz fon yang lebih kecil.
- Menyokong nod segi empat, segi empat bersudut bulat, kapsul, silinder, belah ketupat, bulatan dan subproses, serta garis tegas, garis putus, garis tebal dan anak panah dua hala.

Nod juga boleh ditulis sebagai `A@{ shape: cyl, label: "数据库" }`. Bentuk yang tidak disokong akan memaparkan label menggunakan segi empat tepat. Garisan penghubung boleh bernombor; animasi dan lengkok tersuai belum diproses buat masa ini.

## Penambahbaikan dan Pengesahan

- Apabila menambah sintaks nod, daftar penanda mulakan dan tamat serta nama bentuk dalam jadual bentuk pada `node.js`. Penanda mulakan yang lebih panjang diletakkan sebelum yang lebih pendek, contohnya sepadankan `[[` dahulu sebelum `[`.
- `scan.js` bertanggungjawab mengenal pasti sempadan ayat, atribut, dan label. Koma, titik koma, dan baris baharu dalam tanda petik semua dikekalkan; kurungan dalam nilai atribut boleh bersarang. Gaya masih disahkan secara berasingan oleh `style.js`.
- `rank.js` menyusuri nod menggunakan tumpukan eksplisit, dan hanya membuang garisan belakang serta garisan berulang semasa mengira pangkat. `route.js` memperuntukkan port mengikut garisan penghubung asal; lengkok disampelkan hanya apabila terdapat label penghubung dalam graf.
- Setelah mengubah suai sintaks atau susun atur, jalankan `bun test test/mermaid.test.js test/dist.test.js` untuk memeriksa struktur graf, koordinat, dan saiz import mengikut keperluan. Gunakan demonstrasi laman untuk meninjau cabang, gelung diri, dan kumpulan.

## Skema Warna

Kumpulan paling luar dan label sambungan adalah lutsinar, kumpulan bersarang berwarna kelabu pudar, dan nod mempunyai latar belakang putih. Sambungan terputus pada bingkai label bagi mengelakkan melalui teks. Bayang-bayang tidak digunakan secara lalai.

- `--mmd-border` mengawal bingkai kumpulan dan nod secara seragam.
- `--mmd-accent` mengawal garisan pendek tajuk, garis tebal dan labelnya; secara lalai mengikuti warna utama laman `--c-main`. `--mmd-line` mengawal sambungan biasa.
- `--mmd-fg` dan `--mmd-sub` mengawal teks utama dan teks penerangan masing-masing. Label sambungan menggunakan separuh tebal, bingkai sepadan dengan warna teks, kelebaran garis disesuaikan dengan ketebalan strok teks, label garis tebal menggunakan warna utama, dan label biasa menggunakan warna teks penerangan.
- `--mmd-group` mengawal warna latar kumpulan bersarang, `--mmd-card` mengawal warna latar nod. `--mmd-node` boleh menimpa warna latar nod.
- Warna nod yang ditentukan melalui `style` atau `classDef` dalam carta mempunyai keutamaan berbanding gaya lalai.
