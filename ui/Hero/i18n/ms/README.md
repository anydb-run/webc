# Susun Atur Responsif Skrin Pertama Halaman Utama

Skrin lebar susun tajuk, pengenalan dan butang tindakan di sebelah kiri, logo di sebelah kanan. Skrin sempit meletakkan logo dan tajuk bersebelahan di tengah, pengenalan dan butang masing-masing menduduki satu baris. Apabila menukar susun atur, kekalkan nod asal dan kemajuan animasi.

## Contoh Pengintegrasian

```html
<section class="Hero">
  <div class="HeroRow">
    <img class="HeroMark" src="/logo.svg" alt="">
    <div class="H1 Start">
      <h1>WebC</h1>
      <div class="Brief">Paradigma baru pembangunan untuk kecerdasan buatan</div>
      <div class="BtnActions">
        <a class="Btn LgBtn Multiline Main" href="/zh/ui">Semua Komponen</a>
        <a class="Btn LgBtn Multiline" href="/zh/doc/dev">Dokumentasi</a>
      </div>
    </div>
  </div>
</section>
```

## Titik Penting Penggunaan

- Komponen hanya menyediakan gaya, tiada fungsi pemungutan yang perlu dipanggil. Logo boleh berupa imej atau kontena yang mengandungi kanvas. Interaksi dan pembersihan adalah tanggungjawab pihak pengguna.
- Kawasan pengenalan dan tindakan boleh dilangkau. Di skrin sempit, dua butang mempunyai lebar sama, manakala satu butang mengisi kawasan tindakan sepenuhnya. Teks panjang boleh dipalit.
- Tetapkan `--hero-title` dan `--hero-title-sm` pada nod akar untuk melaras saiz huruf tajuk di skrin lebar dan skrin sempit. Butang utama kekal menggunakan `--bg-main`.

## Gunakan logotip jenama

Tambah `Branded` pada nod akar, gunakan `<h1><span>nama jenama</span></h1>` untuk mengekalkan teks tajuk, dan tetapkan `--hero-aspect` kepada nisbah aspek logotype. Sumber SVG logotype diimport melalui `?raw` dalam JS dan dihantar kepada [Word3d](../../../Word3d/i18n/zh/README.md), `--hero-word` tidak lagi digunakan. Pada skrin sempit, tolak jarak daripada lebar keseluruhan, bahagikan dengan nisbah aspek logotype ditambah satu, untuk mendapatkan ketinggian bersama ikon dan logotype. Jika ikon mempunyai ruang lutsinar yang sama banyak di keempat-empat sisi, tentukan nisbah ruang lutsinar setiap sisi melalui `--hero-inset`. Ikon pada skrin lebar disusun mengikut ketinggian kandungan di sebelah kiri, dan saiznya dihadkan apabila ruang tidak mencukupi. Mod cetak dan mod warna paksa akan memaparkan tajuk asal.

`--hero-wide` dan `--hero-narrow` masing-masing mengawal lebar maksimum kawasan teks skrin lebar bahasa Cina dan kumpulan kandungan skrin sempit. Sinopsis menggunakan `--hero-ink` dan `--hero-edge` untuk mengawal warna permukaan teks dan tepi bawah. Templat menyediakan `--hero-chars` pada nod akar mengikut panjang terjemahan semasa sebagai nilai awal skrin pertama; apabila `heroView` diaktifkan, komponen skrip tulen [textFit](../../../textFit/i18n/zh/README.md) turut dipasang, yang mengira secara automatik nilai `--hero-size` paling sesuai dengan lebar bagi setiap bahasa melalui ukuran kanvas luar skrin dan pengaturcaraan dinamik. Karakter penuh bahasa Cina minimum 16 piksel, maksimum 22 piksel untuk skrin sempit, maksimum 26 piksel untuk skrin lebar; fraz pendek diselaraskan melalui jarak antara aksara.

Apabila pergerakan bersama ikon diperlukan, gunakan struktur tajuk dari [logotype 3D](../../../Word3d/i18n/zh/README.md). Imej sandaran statik dihantar oleh [Stage3d](../../../Stage3d/i18n/zh/README.md) melalui JS dan dipasang mengikut keperluan. [Teks 3D](../../../Text3d/i18n/zh/README.md) melukis garisan mengikut urutan bacaan, dengan pewarnaan selaras bersama logotype. Apabila kesan dinamik dimatikan, terjemahan asal dipaparkan.
