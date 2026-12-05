# webc

Sistem komponen fungsional tanpa kerangka dan rantaian alat binaan merentasi Web dan Lynx.

Setiap komponen menyimpan kod sumber, gaya, entri pelbagai bahasa dan titik masuk pratonton dalam direktori bebas; fasa binaan menyokong output produk ESM asli dengan sifar kebergantungan npm yang boleh dimuat turun dan diubah suai secara langsung atau diimport melalui URL dalam talian.

Berdasarkan [oxc-parser](https://www.npmjs.com/package/oxc-parser), pada waktu kompa, panggil `$i18n` ditulis semula kepada akses pakej bahasa mengikut indeks kedudukan; apabila menukar bahasa, teks antaramuka diperbaharui di tempat asal tanpa perlu memuat semula halaman.

Semasa pembangunan, entri dimuatkan mengikut keperluan mengikut komponen dan menyokong kemas kini panas; pakej terbitan bebas memuatkan bahasa yang sepadan mengikut komponen secara berkehendak; binaan tapak penuh digabungkan mengikut bahasa kepada fail hash kandungan, boleh dimuat naik ke stor objek atau ditulis ke direktori setempat.

## Pemasangan

Pasang alat baris perintah secara global (perlukan pemasangan [Bun](https://bun.sh/) dahulu):

```sh
bun i -g @webc.site/cli
```

## Penggunaan

Cipta komponen, mula pratonton tapak paparan, bina pakej komponen bebas dalam dua langkah dan muat turun ke projek pengguna:

```sh
# Cipta skafolding komponen baharu
webc new Alert

# Mula pratonton tapak paparan semua komponen
webc dev

# Mula penyahsuaian terasing komponen tunggal (boleh aktifkan aliran penyahsuaian Lynx)
webc dev Copy --lynx

# Langkah 1: Bina komponen boleh muat turun yang boleh dibaca, sifar kebergantungan npm ke dist/dl
webc dl

# Langkah 2: Dari dist/dl, bina pakej dua lapisan untuk rujukan URL dalam talian dan terbitan npm ke dist/pub
webc pub

# Muat turun komponen dan kebergantunganannya dari CDN atau direktori setempat ke src/ui tanpa kebergantungan npm (tanpa mengubah package.json)
webc add Copy Toast -o src/ui

# Bina aset pengeluaran tapak penuh dan pakej bahasa hash kandungan
webc build --target all
```

Anda juga boleh terus import produk binaan langkah kedua melalui URL dalam talian dalam pelayar atau kod fronte:

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
```

## Struktur pakej

- [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli): alat baris perintah, mengintegrasikan skafolding, penyahsuaian, terjemahan, binaan dua langkah, muat turun sifar npm dan alur kerja pembungkusan tapak penuh
- [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile): pengumpil pepokok sintaks abstrak `$i18n`, pengimbas kebergantungan import dan pengesah kompilasi pakej bahasa `.nt`
- [@webc.site/i18n](https://www.npmjs.com/package/@webc.site/i18n): pengurusan keadaan pelbagai bahasa, bas rentas instans global, siar rentas tab dan pemuat masa laksana dua hujung
- [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild): plugin [Rsbuild](https://rsbuild.dev/) untuk konfigurasi binaan seragam Web dan [Lynx](https://lynxjs.org/) serta pemunggal pertengahan tapak paparan
- [@webc.site/web](https://www.npmjs.com/package/@webc.site/web): primitif operasi nod asli pelayar, injeksi gaya, pengikatan acara, papan klip dan bar skrol maya
- [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx): primitif nod selaras dua hujung berdasarkan Lynx Element PAPI dan jambatan dua thread utama-latar belakang
- [@webc.site/rx](https://www.npmjs.com/package/@webc.site/rx): bekas nilai responsif fungsi tulen minimalis dan primitif langganan terbitan

## Direktori komponen

Setiap komponen terletak di bawah `ui/<nama_komponen>/`, mengandungi semua sumber masa laksana dan dokumentasi:

- `_.js`: titik masuk utama komponen, mengeksport fungsi pemasangan `(dom, ...args) => unmount`
- `_.styl`: gaya [Stylus](https://stylus-lang.com/), ditulis di bawah skop nama kelas akar komponen, tiada `@import` rentas komponen
- `i18n/<bahasa>/_.nt`: entri kekunci-nilai rata satu lapisan, menyokong interpolasi templat [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)
- `i18n/<bahasa>/README.md`: dokumen penerangan komponen, tajuk baris pertama digunakan untuk ringkasan indeks tapak paparan
- `demo/`: titik masuk pratonton bebas, diabaikan secara automatik semasa membina pakej muat turun bebas

## Komponen terbina dalam

- [Box](https://atomgit.com/anydb/webc/tree/main/ui/Box): kad pembebas dengan label dan penerangan berbaris pelbagai
- [Copy](https://atomgit.com/anydb/webc/tree/main/ui/Copy): butang salin sekali klik, termasuk penunjuk status dan reset automatik
- [I18n](https://atomgit.com/anydb/webc/tree/main/ui/I18n): pemilih bahasa senarai susun
- [Scroll](https://atomgit.com/anydb/webc/tree/main/ui/Scroll): pembebas bar skrol terapung tersuai rentas platform
- [Tab](https://atomgit.com/anydb/webc/tree/main/ui/Tab): panel tab pertukaran status
- [Toast](https://atomgit.com/anydb/webc/tree/main/ui/Toast): notifikasi ringan di bahagian atas, menyokong tutup automatik, penggantian gilir dan tekan Esc untuk keluar

## Konfigurasi terjemahan

Semasa menjalankan `webc tran` atau memasukkan `--tran` dalam arahan binaan, terjemah entri `.nt` dan dokumentasi melalui [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

Contoh `i18n.nt` di direktori punca repositori:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: penanda gantian direktori yang perlu diimbas untuk terjemahan
- `from`: kod bahasa sumber
- `to`: senarai kod bahasa sasaran, jika dikecualikan akan diterjemah kepada semua bahasa sasaran terbina dalam alat

Penerangan antara muka setiap sub-pakej dan senarai parameter baris perintah penuh boleh dirujuk dalam dokumentasi [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli).
