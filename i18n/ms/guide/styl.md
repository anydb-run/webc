# Spesifikasi Reka Bentuk Gaya dan Lancar

Berdasarkan token reka bentuk [Lg](../../../ui/Lg/), kanvas lancar [Bg](../../../ui/Bg/) dan sistem butang [Btn](../../../ui/Btn/), kekalkan gaya ringkas dan boleh guna semula, serta elakkan penulisan semula kecerunan dan saiz secara manual.

## 1. Guna Semula Komponen Gaya Asas dan Token Pemboleh Ubah

- Untuk parameter warna, kecerunan dan susun atur yang diguna semula di pelbagai tempat, utamakan pemboleh ubah teras yang ditakrifkan secara ringkas dalam `:root` menggunakan `Lg` (dengan nilai lalai sandaran untuk menyokong pratonton bebas komponen tunggal); nilai visual setempat yang hanya digunakan oleh satu komponen ditulis terus dalam `_.styl` komponen tersebut:
  - Hierarki warna: `var(--c-ink, #111)`、`var(--c-txt, #333)`、`var(--c-sub, #666)`、`var(--c-meta, #86868b)`、`var(--c-line, #00000014)`
  - Tekanan dan maklum balas: `var(--c-main, #0071e3)`, `var(--c-ok, #0a7c50)`, `var(--c-err, #dc2626)`
  - Permukaan dan tajuk: `var(--bg-glass)`、`var(--bg-main)`、`var(--bg-head)`、`var(--sh-head)`
  - Rentak susun atur: `var(--w-max)`、`var(--pad-x)`、`var(--inset-x)`、`var(--sp-sec)`
- Gaya butang diseragamkan melalui `import '../Btn/_.js'` dalam JS dan nama kelas digunakan semula; dilarang menulis semula saiz dan latar belakang butang dalam komponen perniagaan atau `demo/_.styl`:
  - `.Btn` / `.Btn.Main` / `.Btn.Err`: butang biasa, butang warna utama dan butang amaran
  - `.BtnC`: butang alat terapung bulat bersaiz `44x44px` (dikongsi oleh `Back`, `I18nBtn` dan `SearchBtn`)
  - `.BtnIco`: butang ikon selari `32x32px` (secara automatik `flex-shrink: 0` untuk mengelakkan mampat dan pusing baris)
- Latar belakang penyemakan rakaman halaman atau komponen tunggal digunakan secara seragam melalui JS `import '../Bg/_.js'` untuk menggunakan semula kanvas sutera licin bercahaya lembut tanpa jahitan, jangan salin-tempel latar belakang bergraden.

## 2. Skop dan pencegahan pertembungan nama kelas

- Semua gaya ditulis di bawah nama kelas akar komponen itu sendiri (seperti `.Card`, `.Tab`, `.Box`).
- Nama kelas elemen anak di dalam komponen dilarang sama nama dengan nama kelas akar komponen lain, untuk mengelakkan gangguan gaya semasa penggabungan pemasangan:
  - `Box` cangkerang kandungan tetingkap menggunakan `.BoxCard`, tidak sama nama dengan `.Card` komponen `Card`
  - `Tab` bar tab menggunakan `.TabNav`, tidak sama nama dengan `.Nav` komponen `Nav` (mengelakkan mewarisi `pointer-events: none`)
  - `Scroll` item demonstrasi menggunakan `.Item`, tidak sama nama dengan `.Card`
- Dilarang `@import` rentas komponen dalam `_.styl` atau `demo/_.styl`; gaya bergantung secara seragam melalui JS `import '../Other/_.js'` dimasukkan secara automatik.

## 3. Butiran reka bentuk kaca cecair tanpa jahitan

- Buang sarang petak putih besar: kandungan disusun terus di atas kanvas aliran `Bg`, mengelakkan panel besar bertukang putih tebal dan bar atas jalur putih penuh.
- Menu juntai bawah menggunakan lapisan kabur tersuai `.SelMenu` daripada [Select](../../../ui/Select/), elakkan memaparkan terus menu `<select>` hitam asli pelayar yang menjejaskan kualiti tekstur.
- Butiran mobail dan selarasan:
  - Becas senarai dalam tetingkap carian `.CardLi` dan kotak input atas `.SearchHead` mengekalkan selarasan garis tepi kiri-kanan tanpa sesalan
  - Tetingkap carian mobail selaraskan ke atas untuk mengelakkan papan kekunci lembut, saiz fon kotak input tidak kurang daripada `16px` untuk mengelakkan pembesaran automatik iOS
  - Grid skrin sempit secara automatik menjadi satu lajur, memastikan halaman `scrollWidth <= innerWidth`

## 4. Keperluan penulisan Stylus, fon dan sumber

- Dilarang menetapkan `font-family` dalam fail `.styl` komponen biasa dan `demo/`; fon boleh ubah dalam talian untuk seluruh tapak disuntik secara seragam melalui medan `css:` dalam [site.nt](../../../site/site.nt) (secara lalai memuatkan fon sans-serif `t` dan fon monospaced `c` daripada pakej `18s`), [Bg](../../../ui/Bg/) menetapkan secara seragam fon global, pewarisan fon kawalan borang, dan kelas utiliti monospaced `.Mono` melalui `@layer base` (paparan atau input monospaced seragam ditambah kelas `Mono` atau gunakan `<code>`/`<pre>`).
- Tulis atribut CSS standard, jangan taip prefiks `-webkit-` secara manual; unit panjang gaya mestilah menggunakan `px` (unit `rem`, `em`, `pt`, `cm` dll. tidak dibenarkan, kecuali peratus `%` dan kekangan paparan `dvh`/`vw`), saiz piksel sebaiknya menggunakan nombor bulat; `bun i` akan memasang hook git `pre-commit` secara automatik, semasa commit ia akan memeriksa fail `.styl`/`.css` yang diubah dan memaklumkan unit yang melanggar.
- Stylus hanya gunakan belanjai asas dan pembolehubah, larang fungsi tersuai atau pencampuran kompleks.
- Ikon panah lipatan, centang dan bulat penghapus umum disediakan oleh `Lg`, masing-masing menggunakan `var(--ico-chevron)`, `var(--ico-check)` dan `var(--ico-clear)`. Gunakan CSS untuk melaraskan arah, saiz dan warna. Panah secara lalai menghadap ke kanan, butang undur dan maju perlu disepadukan dengan susun atur kanan-ke-kiri (RTL).
- Ikon statik diletakkan di `ui/<Comp>/svg/`, ikon khusus demonstrasi diletakkan di `demo/svg/`. Gaya merujuk fail melalui `url('./svg/name.svg')`, ikon berwarna menggunakan `background-image`, ikon yang menukar warna mengikut teks menggunakan `mask-image` dan `background-color currentColor`. JS hanya menukar nama kelas atau parameter geometri dinamik.

## 5. Pemampatan dan Pengagihan SVG

- Menjalankan `bun i` dalam repo ini akan memasang hook `pre-commit` secara automatik. Semasa commit, SVGO hanya memampatkan SVG yang berstatus staged, mengekalkan ID elemen dan laluan berasingan. Jika fail yang sama mempunyai perubahan yang belum distaged, hook hanya mengemas kini zon staged. SVGO tidak dilaksanakan semasa pembangunan, pembinaan, atau masa larian pelayar.
- Rujuk fail SVG secara langsung, tiada perlu taip Base64 atau escape secara manual. Alat pembinaan akan menkodekan grafik inline menjadi URL Data teks, mengescape watak `#` dalam warna, `%` dalam saiz dan lain-lain, mengekalkan `#id` selepas nama fail.
- `webc dl` mengekalkan fail SVG dan laluan relatif. `webc pub` akan meletakkan grafik yang hanya digunakan oleh satu komponen secara inline ke dalam gaya komponen tersebut. Apabila beberapa komponen merujuk grafik yang sama, satu fail `svg/<hash>.js` dikongsi akan dijana, dan diimport oleh komponen berkaitan.
- Laman web dalam talian secara lalai meletakkan SVG tidak lebih daripada 4 KiB secara inline, grafik yang lebih besar dikeluarkan secara berasingan. Grafik inline yang berulang dikitar semula melalui pemboleh ubah CSS. Aplikasi luar talian akan membungkus grafik ke dalam `app.js`.
