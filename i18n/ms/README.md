# webc

Sistem komponen web fungsional tanpa framework yang ringkas dan rentetan alat binaan.

Setiap komponen disimpan dalam direktori berasingan yang mengandungi kod sumber, gaya, entri multi-bahasa dan titik pratonton; peringkat binaan menyokong output artefak ESM asli dengan sifar dependensi npm, boleh dimuat turun dan diubahsuai terus atau diimport melalui URL dalam talian.

Berdasarkan [oxc-parser](https://www.npmjs.com/package/oxc-parser) untuk menulis semula panggilan `$i18n` pada fasa kompilasi, semasa pembangunan ambil perkataan mengikut nama kekunci, semasa penerbitan ambil mengikut indeks larik, dan apabila pertukaran bahasa, perbaharui teks antara muka pada tempatnya tanpa perlu memuat semula halaman.

Semasa pembangunan, entri dimuatkan mengikut permintaan per komponen dengan sokongan kemas kini pantas; pakej terbitan berasingan dan demo komponen masing-masing memuatkan pakej bahasa yang sepadan secara malas mengikut permintaan per komponen; teks utama seluruh tapak digabungkan mengikut bahasa ke dalam fail hash kandungan, dengan pilihan untuk dimuat naik ke stor objek atau ditulis ke direktori tempatan.

## Panduan Pembangunan

- [Aliran Pembangunan Komponen](./dev.md): arkitektur reskit empat lapisan, penciptaan rangka, penulisan logik dan aliran penerimaan
- [Gaya dan Spesifikasi Reka Bentuk Tanpa Sambung](./styl.md): sistem asas `Lg`/`Bg`/`Btn`, pencegahan konflik nama kelas dan spesifikasi kaca cecair
- [Panduan Penulisan Demo dan Penyihat](./demo.md): pratonton tanpa backend, multi-bahasa mengikut permintaan, kemas kini pantas dan senarai semak penerimaan pelayar
- [Spesifikasi Multi-Bahasa dan Dokumen pada Peringkat Kompilasi](./i18n.md): format entri, makro `$i18n`, penyegaran responsif sumber data dinamik dan terjemahan

## Pemasangan

Pasang alat baris perintah secara global (perlukan [Bun](https://bun.sh/) dipasang terlebih dahulu):

```sh
bun i -g @webc.site/cli
```

Semasa membangun kod sumber dalam repositori ini, setelah dependensi dipasang, boleh dijalankan pantas melalui skrip:

```sh
bun i
bun dev
bun test
```

## Penggunaan

Cipta komponen, mulakan pratonton tapak paparan, bina pakej komponen berasingan dalam dua langkah dan muat turun ke projek pengguna:

```sh
# Cipta rangka komponen baharu
webc new Alert

# Mulakan pratonton tapak paparan semua komponen (akses pelayar ke http://127.0.0.1:3000)
webc dev

# Mulakan penyihtan terkasing satu komponen (akses pelayar ke http://127.0.0.1:3000)
webc dev Copy

# Bina dan pratonton tempatan tapak paparan statik berasingan (HTML + Islands + pakej bahasa demo muatan malas)
webc site --preview

# Langkah 1: Bina komponen boleh muat turun yang boleh dibaca, sifar dependensi npm, ke dist/dl
webc dl

# Langkah 2: Bina pakej dua lapisan rujukan URL dalam talian dan terbitan npm dari dist/dl ke dist/pub
webc pub

# Muat turun komponen dan ketergantungannya dari CDN atau direktori setempat ke ext/webc tanpa npm (tanpa mengubah package.json)
webc add Copy Toast
```

Boleh juga mengimport artefak binaan langkah kedua secara langsung melalui URL dalam talian di pelayar atau kod depan (komponen gaya murni hanya diimport sebagai kesan sampingan):

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

## Struktur Pakej

- [@webc.site/3d](../../pkg/3d/)：Pemampat penebat WGSL, pemuat Rspack dan alat penanda aras pengesahan WebGPU, lihat [Dokumentasi Alat Tiga Dimensi](../../pkg/3d/i18n/zh/README.md)
- [@webc.site/cli](../../pkg/cli/): alat baris perintah, mengintegrasikan rangka, penyihtan, terjemahan, binaan dua langkah, muat turun tanpa npm dan aliran pembungkusan tapak statik
- [@webc.site/compile](../../pkg/compile/): pengkompilator AST `$i18n`, pengimbas dependensi import dan pengesah kompilasi pakej bahasa `.nt`
- [@webc.site/pugc](../../pkg/pugc/)：Kompilator templat Pug, menghasilkan fungsi pempaparan HTML pihak pelayan dan modul DOM inkremental pihak pelayar web
- [@webc.site/rsbuild](../../pkg/rsbuild/): pemalam [Rsbuild](https://rsbuild.dev/) yang mengintegrasikan pengesahan Stylus, penjana bootstrapping umum dan penukaran kompilasi `$i18n`
- [@webc.site/site](../../pkg/site/): Enjin pakej bawah untuk laman statik dan demo berasaskan Pug dan Markdown, lihat [Antara Muka Pembinaan Laman](../../pkg/site/i18n/zh/README.md)

## Direktori Komponen

- `ui/<nama_modul>/`: semua modul darjah pertama yang boleh dirujuk dan dimuat turun secara berasingan disusun rata di bawah [ui/](../../ui/):
  - Alat JS tulen (penamaan unta kecil, seperti [dom](../../ui/dom/), [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [router](../../ui/router/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/) dsb.): secara lalai hanya mengandungi `_.js` dan `i18n/<bahasa>/README.md` (modul yang memerlukan cubaan interaktif seperti `dom` juga boleh disertakan `demo/`), tiada `_.styl`
  - Komponen gaya teras (kelas `style`, penamaan PascalCase): hanya mengandungi `_.styl` dan titik masuk kesan sampingan `_.js` tanpa sebarang eksport JS (mengimport gaya sendiri serta gaya teras yang bergantung), dirujuk secara langsung melalui `import 'https://.../Load.js'`
  - Komponen interaktif dan tipografi (kelas `ui`, penamaan PascalCase): mengandungi `_.js`, `_.styl`, `i18n/<bahasa>/README.md` dan `demo/`, mengeksport paparan antara muka pemasangan fungsi murni
  - `i18n/<bahasa>/_.nt`: entri kekunci-nilai rata lapisan tunggal, menyokong interpolasi templat [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)
  - `demo/`: titik pratonton berasingan dan entri khusus demo `demo/i18n/<bahasa>/_.nt`, diasingkan secara automatik semasa membina pakej komponen `dl`/`pub` dan pakej bahasa tapak utama, tidak dibungkus ke halaman utama
- `site/`: lapisan pemasangan tapak paparan komponen, lihat [site/](../../site/), merangkai kerangka seluruh tapak dan pulau interaktif berdasarkan [site.nt](../../site/site.nt) dan templat Pug

## Komponen Bina Dalaman

### Gaya Asas

- [Badge](../../ui/Badge/): lencana kaca cecair
- [Bg](../../ui/Bg/): latar kanvas cahaya lembut sutera tanpa sambung
- [Btn](../../ui/Btn/): sistem butang kaca cecair seragam
- [DocGrid](../../ui/DocGrid/)：gaya susun atur grid dokumen dua lajur dan tiga lajur
- [Hero](../../ui/Hero/)：Gaya susun atur responsif untuk skrin utama beranda
- [Lg](../../ui/Lg/): bahan asas kaca cecair dan token reka bentuk
- [Load](../../ui/Load/): Animasi muatan bulatan CSS murni dan bekas gantian

### Komponen Interaktif

- [Bar](../../ui/Bar/) Bar kemajuan muat naik bahagian atas dengan paparan tertunda
- [Back](../../ui/Back/): butang pulang kaca kabur bulat
- [Box](../../ui/Box/): kotak modail (menyokong overlay, butang tutup dan tutup Esc)
- [BoxMd](../../ui/BoxMd/) Paparkan dokumen Markdown pelbagai bahasa dalam modals
- [Auth](../../ui/Auth/) Urus sesi pelbagai akaun, sambung e-mel, telefon, log masuk pihak ketiga, pendaftaran dan set semula kata laluan mengikut keperluan
- [Captcha](../../ui/Captcha/) Mengintegrasikan Captcha Penerbangan Nebula melalui callback, menyokong pembenaman, tetingkap timbul dan demonstrasi luar talian
- [Captcha3d](../../ui/Captcha3d/) Melukis bola kristal dan corak zarah dalam Captcha
- [Card](../../ui/Card/): kad dan senarai kaca kabur tanpa sambung
- [CmdTab](../../ui/CmdTab/)：bekas penukar tab antara baris perintah dan sumber pemasangan
- [Copy](../../ui/Copy/)：komponen butang ikon salin sekali klik (dengan petunjuk gelembung dan set semula automatik)
- [Http404](../../ui/Http404/) Sediakan halaman 404 interaktif dan pautan kembali
- [I18n](../../ui/I18n/)：butang penukaran pelbagai bahasa dan tetingkap timbul pilihan tatalan maya
- [Input](../../ui/Input/)：kotak input kaca cecair dengan label terapung (menyokong RTL dan keadaan ralat)
- [InputCode](../../ui/InputCode/) Hantar kod pengesahan dan urus kiraan detik penghantaran semula mengikut akaun
- [InputPassword](../../ui/InputPassword/) Kotak input kata laluan yang boleh bertukar antara paparan dan tersembunyi
- [Menu](../../ui/Menu/)：menu navigasi bar sisi kaca kabur
- [Nav](../../ui/Nav/)：bar navigasi lutsinar terapung yang melekat di atas
- [NavMenu](../../ui/NavMenu/)：bar navigasi atas responsif dan menu laci untuk peranti mudah alih
- [LinkMenu](../../ui/LinkMenu/) Menu pautan luaran bar atas, menyokong ikon platform dan pautan tunggal terus
- [Pop](../../ui/Pop/)：komponen petunjuk gelembung terapung ringan dengan gaya kaca
- [Scroll](../../ui/Scroll/)：bekas bar tatalan tindanan maya yang ringan
- [Search](../../ui/Search/)：komponen carian panel arahan global (menyokong kemas kini tanpa segaran semasa menukar bahasa)
- [DropMenu](../../ui/DropMenu/) Kembang tindakan dengan butang segitiga, menyokong navigasi papan kekunci dan bekas skrol
- [DropChoice](../../ui/DropChoice/) Menu turun pilih tunggal dengan anak panah kiri menandakan pilihan semasa
- [DropGrid](../../ui/DropGrid/) Kembang menu ikon susunan automatik dengan butang segitiga
- [DropBar](../../ui/DropBar/) Rapikan butang ikon yang tidak muat ke dalam menu mengikut lebar baris
- [Select](../../ui/Select/)：pemilih juntai bawah kaca cecair (menyokong penyegaran pilihan secara dinamik)
- [Side](../../ui/Side/)：panel laci kaca kabur yang tergelincir keluar dari kiri atau kanan
- [Tab](../../ui/Tab/)：komponen penukar tab (menyokong bucu lekuk lancar, kemas kini tab dan pemeliharaan data)
- [TagFilter](../../ui/TagFilter/) Tapis kad garis masa mengikut tag
- [Timeline](../../ui/Timeline/)：bar sisi garis masa blog berkumpulan mengikut tahun dan laci mudah alih
- [Toast](../../ui/Toast/)：bar petunjuk mesej ringan bertindan (menyokong keadaan biasa dan ralat)
- [Toc](../../ui/Toc/)：panel direktori terapung yang menjejaki tatalan kandungan dan menyerlahkan bahagian semasa

### Susun atur kandungan

- [Code](../../ui/Code/)：bekas paparan kod berwarna cerah dengan fungsi salin sekali klik
- [H1](../../ui/H1/)：tajuk utama dengan kecerunan logam dan kedudukan tengah
- [Md](../../ui/Md/)：komponen render Markdown ringan dan selamat (dengan butang salin untuk blok kod terhidrat)
- [O](../../ui/O/)：tajuk kecil pembahagi dalam bentuk bulatan biru

### Aset Tiga Dimensi

- [Logo3d](../../ui/Logo3d/)：Logo tiga dimensi beranda laman web rasmi, sokongan potongan masuk, hover pantulan dan main semula apabila diklik
- [Stage3d](../../ui/Stage3d/)：Kontena pertukaran antara kanvas tiga dimensi dan imej simpanan statik
- [Text3d](../../ui/Text3d/)：Paparan teks tiga dimensi pelbagai bahasa
- [TextReveal](../../ui/TextReveal/)：Animasi pendedahan huruf demi huruf dan perkataan demi perkataan
- [Word3d](../../ui/Word3d/)：Kata tiga dimensi yang tersinkron dengan ikon

### Alat JS tulen

- [$i18n](../../ui/$i18n/) Muat pakej bahasa, tukar bahasa dan langganan perubahan ayat, lihat [Runtuh Pelbagai Bahasa](../../ui/$i18n/i18n/zh/README.md).

- [dom](../../ui/dom/) Kitar semula nod, acara dan fungsi pelepasan
- [ease](../../ui/ease/)：Fungsi kemajuan animasi, interpolasi dan easing
- [key](../../ui/key/)：penentuan keadaan input papan kekunci dan pencetusan aksesibiliti
- [lazyMount](../../ui/lazyMount/)：pemasangan malas berdasarkan persilangan tetingkap paparan untuk demonstrasi atau modul berbeban tinggi
- [link](../../ui/link/)：sekat pautan sumber sama dan tandakan pautan luaran dengan `_blank`
- [markdown](../../ui/markdown/)：penurai Markdown mesin keadaan tanpa ekspresi nalar dan penapis keselamatan
- [math](../../ui/math/)：penyusun TeX ke MathML tanpa ekspresi nalar yang dimuatkan mengikut keperluan
- [net](../../ui/net/): Tetapkan awalan API laman, fungsi pengangkutan dan pemutus balik ralat HTTP
- [outTap](../../ui/outTap/)：pemantauan klik di luar elemen
- [router](../../ui/router/) Urus laluan klien, muat halaman dan pertukaran paparan
- [rx](../../ui/rx/)：bekas nilai responsif minimalis dengan langganan terbitan
- [scrollHide](../../ui/scrollHide/)：sembunyi apabila menatal ke bawah dan paparkan apabila menatal ke atas
- [scrollSpy](../../ui/scrollSpy/)：pemantauan tatalan untuk kedudukan tajuk dokumen
- [store](../../ui/store/)：baca dan tulis kunci-nilai yang disimpan secara kekal di tempatan
- [textFit](../../ui/textFit/)：Pengukuran kanvas luar skrin dan penyesuaian saiz fon melalui pengaturcaraan dinamik
- [textSegment](../../ui/textSegment/)：Pemisahan teks mengikut perkataan dan grafem
- [wgpu](../../ui/wgpu/)：Primitif masa pengendalian WebGPU ringan dan petikan penebat bersama

## Ujian dan pengesahan

Laksanakan `bun test` pada direktori akar repositori untuk menjalankan keseluruhan set ujian, meliputi：

- penulisan semula `$i18n` semasa kompilasi, imbasan kebergantungan, pengasingan sempadan entri `demo/` dan pengesahan `.nt`
- masa jalan komponen tanpa kepala, penurai Markdown/MathML tanpa ekspresi nalar dan penukaran pelbagai bahasa secara masa nyata
- pembinaan pengedaran dua langkah (`dl` -> `pub` -> `add`), aliran CLI dan pembinaan tapak paparan statik berasingan

## Konfigurasi terjemahan

Apabila melaksanakan `webc tran` atau menghantar `--tran` dalam arahan pembinaan, terjemah entri `.nt` dan dokumen melalui [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

Contoh [i18n.nt](../../i18n.nt) pada direktori akar repositori：

```nt
-
  dir: ./**/i18n
  from: zh
-
  dir: site/doc
  from: zh
```

- `dir`：wildcard untuk direktori yang akan diimbas bagi tujuan terjemahan
- `from`：kod bahasa sumber
- `to`：senarai kod bahasa sasaran; jika ditinggalkan, terjemahan akan dibuat ke semua bahasa sasaran terbina dalam alat

Untuk penjelasan antara muka setiap subpakej dan senarai lengkap parameter baris perintah, rujuk [Dokumentasi CLI](../../pkg/cli/i18n/zh/README.md).
