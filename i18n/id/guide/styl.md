# Panduan Desain Gaya dan Tanpa Sambungan

Berbasis token desain [Lg](../../../ui/Lg/), kanvas tanpa sambungan [Bg](../../../ui/Bg/), dan sistem tombol [Btn](../../../ui/Btn/), jaga gaya tetap ringkas dan dapat digunakan kembali, jangan menulis ulang gradien dan dimensi secara manual.

## 1. Gunakan Kembali Komponen Gaya Dasar dan Token Variabel

- Parameter warna, gradasi, dan tata letak yang digunakan ulang di banyak tempat sebaiknya memprioritaskan variabel inti yang didefinisikan secara ringkas oleh `Lg` di `:root` (dengan nilai bawaan sebagai cadangan agar pratinjau independen komponen tunggal tetap berjalan); nilai visual lokal yang hanya dipakai oleh satu komponen ditulis langsung di dalam `_.styl` komponen tersebut:
  - Hierarki warna: `var(--c-ink, #111)`, `var(--c-txt, #333)`, `var(--c-sub, #666)`, `var(--c-meta, #86868b)`, `var(--c-line, #00000014)`
  - Penekanan dan umpan balik: `var(--c-main, #0071e3)`, `var(--c-ok, #0a7c50)`, `var(--c-err, #dc2626)`
  - Permukaan dan judul: `var(--bg-glass)`, `var(--bg-main)`, `var(--bg-head)`, `var(--sh-head)`
  - Ritme tata letak: `var(--w-max)`, `var(--pad-x)`, `var(--inset-x)`, `var(--sp-sec)`
- Gaya tombol diseragamkan melalui `import '../Btn/_.js'` di JS dan penggunaan kembali nama kelas; dilarang menulis ulang dimensi dan latar belakang tombol di komponen bisnis atau `demo/_.styl`:
  - `.Btn` / `.Btn.Main` / `.Btn.Err`: tombol biasa, tombol warna utama, dan tombol peringatan
  - `.BtnC`: tombol alat melayang berbentuk lingkaran `44x44px` (digunakan bersama oleh `Back`, `I18nBtn`, dan `SearchBtn`)
  - `.BtnIco`: tombol ikon inline `32x32px` (secara otomatis `flex-shrink: 0` agar tidak tertekan hingga pindah baris)
- Latar belakang pengujian halaman atau komponen tunggal diseragamkan melalui `import '../Bg/_.js'` di JS untuk menggunakan kembali kanvas sutra lembut tanpa sambungan, jangan menyalin-tempel latar belakang gradien.

## 2. Cakupan dan Pencegahan Konflik Nama Kelas

- Semua gaya ditulis di bawah nama kelas akar komponen itu sendiri (misalnya `.Card`, `.Tab`, `.Box`).
- Nama kelas elemen anak di dalam komponen dilarang sama dengan nama kelas akar komponen lain, untuk mencegah tumpang tindih gaya saat penggabungan:
  - Wadah konten pop-up `Box` menggunakan `.BoxCard`, agar tidak sama dengan `.Card` milik komponen `Card`
  - Bar tab `Tab` menggunakan `.TabNav`, agar tidak sama dengan `.Nav` milik komponen `Nav` (untuk menghindari pewarisan `pointer-events: none`)
  - Elemen demonstrasi `Scroll` menggunakan `.Item`, agar tidak sama dengan `.Card`
- Dilarang menggunakan `@import` lintas komponen di `_.styl` atau `demo/_.styl`; gaya yang bergantung harus disertakan secara otomatis melalui `import '../Other/_.js'` di JS.

## 3. Detail Desain Kaca Cair Tanpa Sambungan

- Hilangkan penumpukan kotak putih besar: tata letak konten langsung ditempatkan di atas kanvas cair `Bg`, hindari panel besar berlatar putih tebal dan bilah atas putih yang membentang penuh.
- Menu tarik-turun menggunakan lapisan mengambang kaca buram kustom `.SelMenu` dari [Select](../../../ui/Select/), agar menu `<select>` berbingkai hitam bawaan peramban tidak langsung muncul dan merusak kualitas tampilan.
- Detail seluler dan perataan:
  - Kontainer daftar `.CardLi` di dalam pop-up pencarian harus sejajar tanpa penyimpangan di sisi kiri dan kanan dengan kotak input atas `.SearchHead`
  - Pop-up pencarian pada perangkat seluler harus rata ke atas untuk menghindari keyboard lunak, ukuran font kotak input tidak boleh kurang dari `16px` agar tidak diperbesar secara otomatis oleh iOS
  - Grid pada layar sempit otomatis menyusut menjadi satu kolom, untuk memastikan `scrollWidth <= innerWidth` pada halaman

## 4. Persyaratan penulisan Stylus, font, dan aset

- Dilarang mengatur `font-family` di `.styl` komponen biasa maupun di `demo/`; font variabel daring untuk seluruh situs disuntikkan secara terpusat melalui field `css:` di [site.nt](../../../site/site.nt) (secara default memuat font sans-serif `t` dan font monospace `c` dari paket font `18s`), sedangkan [Bg](../../../ui/Bg/) melalui `@layer base` secara terpusat mengatur font global, pewarisan font pada kontrol formulir, serta kelas utilitas monospace `.Mono` (untuk tampilan atau input monospace, selalu tambahkan kelas `Mono` atau gunakan `<code>`/`<pre>`).
- Tulis atribut CSS standar, jangan menulis awalan `-webkit-` secara manual; semua satuan panjang gaya harus menggunakan `px` (satuan seperti `rem`, `em`, `pt`, `cm` dilarang, kecuali persentase `%` dan batasan viewport `dvh`/`vw`), ukuran piksel sebaiknya bilangan bulat; `bun i` secara otomatis menginstal hook git `pre-commit`, saat commit akan memeriksa file `.styl`/`.css` yang diubah dan memberikan peringatan untuk satuan yang melanggar.
- Stylus hanya menggunakan indentasi dasar dan variabel; fungsi kustom atau campuran kompleks dilarang.
- Ikon panah garis umum, tanda centang, dan hapus lingkaran disediakan oleh `Lg`, masing-masing menggunakan `var(--ico-chevron)`, `var(--ico-check)`, dan `var(--ico-clear)`. Sesuaikan arah, ukuran, dan warna melalui CSS. Panah secara default mengarah ke kanan; tombol kembali dan maju harus disesuaikan untuk tata letak dari kanan ke kiri.
- Ikon statis ditempatkan di `ui/<Comp>/svg/`, sedangkan ikon khusus demonstrasi ditempatkan di `demo/svg/`. Gaya merujuk file melalui `url('./svg/name.svg')`; ikon berwarna menggunakan `background-image`, sedangkan ikon yang warnanya mengikuti teks menggunakan `mask-image` dan `background-color currentColor`. JS hanya mengganti nama kelas atau parameter geometris secara dinamis.

## 5. Kompresi dan distribusi SVG

- Menjalankan `bun i` di repositori ini secara otomatis menginstal hook `pre-commit`. Saat commit, SVGO hanya mengompresi SVG yang sudah di-staging, dengan tetap mempertahankan ID elemen dan jalur independen. Jika file yang sama masih memiliki perubahan yang belum di-staging, hook hanya memperbarui area staging. SVGO tidak dieksekusi selama pengembangan, build, maupun saat runtime di browser.
- Rujuk file SVG secara langsung, tidak perlu menulis Base64 atau melakukan escaping secara manual. Alat build akan mengkodekan grafik inline menjadi Data URL teks, melakukan escaping pada karakter seperti `#` dalam warna dan `%` dalam ukuran, serta tetap mempertahankan `#id` setelah nama file.
- `webc dl` mempertahankan file SVG dan jalur relatifnya. `webc pub` menyematkan grafik yang hanya digunakan oleh satu komponen ke dalam gaya komponen tersebut. Jika beberapa komponen merujuk grafik yang sama, akan dibuat file bersama `svg/<hash>.js` yang diimpor oleh komponen terkait.
- Situs online secara default menyematkan SVG berukuran tidak lebih dari 4 KiB; grafik yang lebih besar akan dihasilkan secara terpisah. Grafik inline yang berulang digunakan kembali melalui variabel CSS. Aplikasi offline mengemas grafik ke dalam `app.js`.
