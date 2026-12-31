# WebC · Kerangka Komponen Laman Web

Sistem komponen laman web fungsional tanpa rangka yang ringkas dan rantai alat pembina laman statik pelbagai bahasa.

Setiap modul disimpan dalam direktori bebas yang mengandungi kod sumber, gaya, frasa pelbagai bahasa dan titik masuk pratinjau; boleh dibina sebagai hasil ESM asli dengan sifar kebergantungan npm, boleh dimuat turun dan diubah suai terus atau diimport melalui alamat dalam talian.

Berdasarkan [oxc-parser](https://www.npmjs.com/package/oxc-parser), panggilan `$i18n` ditulis semula pada fasa pengompilan: semasa pembangunan, frasa diambil mengikut nama kekunci; semasa penerbitan, frasa diambil mengikut indeks; menukar bahasa membaiki teks antara muka pada tempat asal.

## Mula Segera

Pasang alat baris arahan global (perlu pasang [Bun](https://bun.sh/) dahulu):

```sh
bun i -g @webc.site/cli
```

Inisialisasi laman, cipta komponen, pratinjau setempat, import komponen awam mengikut keperluan dan bina laman statik:

```sh
# Inisialisasi laman baharu dalam direktori ruang kerja (klon/kemas kini webc dan skill secara serentak serta cipta pautan simbolik secara automatik)
webc init my-site

# Cipta rangka komponen baharu
webc new Alert

# Lancarkan laman paparan atau pratinjau komponen tunggal (lawat http://127.0.0.1:3000)
webc dev
webc dev Copy

# Muat turun komponen awam dan kebergantungannya ke ext/webc (tidak mengubah package.json)
webc add Copy Toast

# Bina pakej komponen bebas dalam dua langkah (dist/dl untuk muat turun kod sumber, dist/pub untuk import dalam talian dan pakej npm)
webc dl
webc pub

# Bina dan pratinjau laman statik
webc site --preview
```

Boleh juga import hasil bina langkah kedua terus dalam pelayar atau kod hadapan (komponen gaya tulen diimport hanya sebagai kesan sampingan):

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

Semasa membangunkan dalam repositori kod sumber WebC:

```sh
bun i
bun dev
bun test
```

## Navigasi Dokumen

Mula cepat:

- [Cipta & Bangun Laman](./start/init.md): pasang alat, inisialisasi laman, tanggungjawab direktori dan arahan pembangunan setempat
- [Konfigurasi & Susun Atur Dokumen Laman](./start/site.md): routing `site.nt`, pengumpulan `index.nt` dan `name.md` serta pendakilan templat
- [Pemulangan & Pengurusan Pautan Lembut Komponen](./start/add.md): memulihkan komponen awam dan kebergantungan transitif melalui pautan lembut `webc add`

Pembangunan Komponen:

- [Alur Pembangunan Komponen](./guide/dev.md): seni bina pemulangan empat lapisan, pencipta kerangka, penulisan logik dan alur penerimaan
- [Gaya & Reka Bentuk Tanpa Jahitan](./guide/styl.md): sistem asas `Lg`/`Bg`/`Btn`, pencegahan pertembungan nama kelas dan piawaian kaca cecair
- [Panduan Penulisan & Penyahpepijatan Demonstrasi](./guide/demo.md): pratinjau tanpa hujung belakang, pelbagai bahasa mengikut keperluan, kemas kini pantas dan senarai semakan pelayar
- [Piawaian Pelbagai Bahasa & Dokumentasi Fasa Pengompilan](./guide/i18n.md): format frasa, makro `$i18n`, kemas kini sumber data dinamik dan terjemahan automatik `webc tran`
- [Halaman Komponen](../../ui/): semak semua modul diterbitkan dan demonstrasi interaktif masa nyata

Pembinaan & Kolaborasi:

- [Pengedaran Dua Langkah & Import Dalam Talian Komponen](./ship/pack.md): `webc dl`, `webc pub`, import URL dalam talian dan pengompilan frasa bebas
- [Pembinaan & Pelancaran Laman Statik](./ship/deploy.md): tiga mod `page`, `s3`, `app`, penjanaan indeks dan gerbang pra-penghantaran
- [Kolaborasi AI & Piawaian Skill](./ship/skill.md): penyambungan automatik `webc.skill`, senarai piawaian dan gelung kolaborasi

## Struktur Pakej & Direktori

- [@webc.site/3d](../../pkg/3d/): pengampres penebat WGSL, pemuat Rspack dan alat pengesahan WebGPU, lihat [Dokumentasi Alat 3D](../../pkg/3d/i18n/zh/README.md)
- [@webc.site/cli](../../pkg/cli/): kerangka, penyahpepijatan, terjemahan, pengedaran dua langkah, muat turun komponen dan baris arahan pembinaan laman, lihat [Dokumentasi Baris Arahan](../../pkg/cli/i18n/zh/README.md)
- [@webc.site/compile](../../pkg/compile/): pengompil paksi sintaks `$i18n`, pemindai kebergantungan dan pengesah pakej bahasa `.nt`
- [@webc.site/pugc](../../pkg/pugc/): pengompil templat isomorfik Pug, menjana modul HTML pihak pelayan dan modul DOM inkremental pihak pelayar
- [@webc.site/rsbuild](../../pkg/rsbuild/): plug-in [Rsbuild](https://rsbuild.dev/) yang mengintegrasikan pengesahan Stylus, penjana bootstrap dan penukaran pengompilan `$i18n`
- [@webc.site/site](../../pkg/site/): enjin laman statik dan pakej bahagian pelbagai bahasa berasaskan Pug dan Markdown, lihat [Antara Muka Pembinaan Laman](../../pkg/site/i18n/zh/README.md)

Tanggungjawab Direktori:

- `ui/<nama_modul>/`: semua modul peringkat utama yang boleh dirujuk dan dimuat turun secara bebas, dibahagikan kepada alat JS tulen (penamaan camelCase kecil), gaya asas (camelCase besar, titik masuk kesan sampingan gaya tulen) dan komponen interaksi/susunan/3D (camelCase besar, mengandungi `demo/` dan `i18n/<bahasa>/`). Senarai penuh lihat [Halaman Komponen](../../ui/).
- `site/`: lapisan perangkai laman paparan, memasang rangka dan pulau interaktif laman penuh berdasarkan [site.nt](../../site/site.nt) dan templat Pug.

## Piawaian Skill untuk Kecerdasan Buatan

Repositori norma bersama `webc.skill` mengandungi peraturan padat untuk ejen pengaturcaraan; melaksanakan `webc init my-site` atau menjalankan `bun i` di laman hilir (mencetus `webc hook install`) akan mengklon/mengemas kini direktori ibu `../webc` dan `../skill` secara serentak serta mencipta pautan simbolik relatif secara automatik. Senarai norma penuh dan proses kolaborasi terdapat di [Norma Kolaborasi AI dan Skill](./ship/skill.md); sebelum memulakan pembangunan, boleh semak terus [Rujukan Pantas Komponen Terbina](../../skill/ls.md).

## Ujian dan pengesahan

Jalankan `bun test` dan `bun run check` di direktori akar repositori, merangkumi penulisan semula `$i18n` fasa pengompilan, pengasingan batas kebergantungan, masa laluan komponen tanpa kepala, parser Markdown/MathML, pembinaan pengedaran dua langkah dan pembinaan laman statik. Penggunaan terjemahan dan pelancaran lihat [Piawaian Pelbagai Bahasa & Dokumentasi Fasa Pengompilan](./guide/i18n.md), [Pembinaan & Pelancaran Laman Statik](./ship/deploy.md) dan [Dokumentasi Baris Arahan](../../pkg/cli/i18n/zh/README.md).
