# Tata Letak Responsif Layar Pertama Beranda

Layar lebar: judul, deskripsi, dan tombol aksi diletakkan di sebelah kiri, logo di sebelah kanan. Layar sempit: logo dan judul sejajar rata tengah, deskripsi dan tombol masing-masing menempati satu baris. Saat beralih tata letak, simpul dan progres animasi yang sudah ada tetap dipertahankan.

## Contoh Penggunaan

```html
<section class="Hero">
  <div class="HeroRow">
    <img class="HeroMark" src="/logo.svg" alt="">
    <div class="H1 Start">
      <h1>WebC</h1>
      <div class="Brief">Paradigma pengembangan baru untuk kecerdasan buatan</div>
      <div class="BtnActions">
        <a class="Btn LgBtn Multiline Main" href="/zh/ui">Semua Komponen</a>
        <a class="Btn LgBtn Multiline" href="/zh/doc/dev">Dokumentasi</a>
      </div>
    </div>
  </div>
</section>
```

## Poin Penggunaan

- Komponen hanya menyediakan gaya, tanpa perlu memanggil fungsi mount. Logo bisa berupa gambar atau kontainer yang memuat kanvas. Interaksi dan pembersihan menjadi tanggung jawab pihak pengguna.
- Deskripsi dan area aksi sama-sama bisa dihilangkan. Di layar sempit, dua tombol memiliki lebar yang sama, satu tombol memenuhi area aksi. Teks panjang dapat diganti baris.
- Atur `--hero-title` dan `--hero-title-sm` pada simpul akar untuk menyesuaikan ukuran font judul di layar lebar dan layar sempit. Tombol utama tetap memakai `--bg-main`.

## Menggunakan Wordmark Merek

Tambahkan `Branded` pada node akar. Gunakan `<h1><span>NamaMerek</span></h1>` untuk mempertahankan teks judul, dan atur `--hero-aspect` ke rasio aspek wordmark. Sumber SVG wordmark diimpor via JS `?raw` dan diteruskan ke [Word3d](../../../Word3d/i18n/zh/README.md); `--hero-word` tidak lagi digunakan. Di layar sempit, kurangi jarak dari total lebar, bagi dengan rasio aspek wordmark ditambah satu, untuk memperoleh tinggi bersama ikon dan wordmark. Jika ikon memiliki margin transparan yang sama di keempat sisinya, tentukan proporsi margin per sisi dengan `--hero-inset`. Di layar lebar, ikon disusun berdasarkan tinggi konten di sisi kiri, dan ukurannya dibatasi saat ruang tidak cukup. Mode cetak dan mode warna paksa akan menampilkan judul aslinya.

`--hero-wide` dan `--hero-narrow` masing-masing mengontrol lebar maksimum area teks pada layar lebar dan seluruh kelompok konten pada layar sempit. Ringkasan menggunakan `--hero-ink` dan `--hero-edge` untuk mengontrol warna teks dan warna tepi bawah. Template menyediakan `--hero-chars` di node akar sebagai nilai awal layar pertama berdasarkan panjang terjemahan saat ini; saat `heroView` diaktifkan, komponen skrip murni [textFit](../../../textFit/i18n/zh/README.md) akan dipasang secara bersamaan, yang melalui pengukuran kanvas offscreen dan dynamic programming secara otomatis menghitung `--hero-size` yang paling pas dengan lebar untuk setiap bahasa. Karakter full-width bahasa Mandarin minimal 16 piksel, layar sempit maksimal 22 piksel, layar lebar maksimal 26 piksel, dan frasa pendek dirapikan melalui spasi antar karakter.

Jika perlu bergerak bersama ikon, gunakan struktur judul dari [Wordmark 3D](../../../Word3d/i18n/zh/README.md). Gambar cadangan statis diteruskan melalui JS oleh [Stage3d](../../../Stage3d/i18n/zh/README.md) dan dipasang sesuai kebutuhan. [Teks 3D](../../../Text3d/i18n/zh/README.md) menggambar garis sesuai urutan baca, dengan pengisian warna tersinkron dengan wordmark. Saat efek dinamis dimatikan, terjemahan aslinya yang ditampilkan.
