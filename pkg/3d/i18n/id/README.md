# @webc.site/3d

Kompresor WGSL, loader Rspack, dan alat CLI benchmark validasi WebGPU untuk aset WebC 3D. Tanpa dependensi runtime, tidak perlu dekoding di browser.

Pratinjau komponen dan konstruksi situs berbagi logika kompresi shader yang sama. Titik masuk pratinjau dibuat di dalam memori tanpa menulis skrip sementara. Skrip menggunakan kompresor melalui ekspor default `import pack from '@webc.site/3d'`.

## Instalasi dan Kompresi Otomatis

Dipasang sebagai dependensi dev opsional:

```sh
bun i -D @webc.site/3d
```

Setelah proyek memasang `@webc.site/3d`, `@webc.site/rsbuild` akan secara otomatis menggunakan `@webc.site/3d/loader.js` untuk mengompresi semua file `*.wgsl.js` saat build produksi; situs yang tidak memasang paket ini sama sekali tidak terpengaruh.

## Baris Perintah

- `webc-3d mesh <direktori aset...>`：Periksa indeks yang dihasilkan, batas segmen, dan kompatibilitas Safari; tidak perlu membuka browser
- `webc-3d pack <shader.wgsl.js> [-o <out>]`: mengompresi shader dan menampilkan ukuran raw / gzip / Brotli beserta rasio kompresi
- `webc-3d check <shader.wgsl.js...>`: menggunakan `--browser chrome|webkit|safari|both|all` untuk memilih browser (default `chrome`, `both` adalah `chrome` headless dan `webkit` off-screen), mengompilasi mode terentang dan mode terkompresi secara bersamaan, keluar dengan status non-nol jika ada kesalahan atau peringatan
- `webc-3d bench <assetDir> [--browser chrome|webkit|safari] [--dpr 2,3] [--frames 30] [--dev] [-o <json>]`: membaca `bench.js` di dalam direktori aset, mengukur ukuran shader, inisialisasi, serta durasi CPU dan WebGPU
- `webc-3d shot <assetDir> [--browser chrome|webkit|safari] [-o <dir>] [--diff <baseDir>] [--dpr 2] [--dev]`: mengekspor tangkapan layar setiap tahap sesuai `bench.js`, menampilkan statistik kesalahan piksel saat `--diff` ditentukan
- `webc-3d preview <assetDir> [-p 3200]`: menjalankan layanan pratinjau real-time dengan pengalihan latar terang/gelap dan tampilan frame rate
- `webc-3d audit <target>`: memeriksa direktori build atau URL; default menggunakan `chrome` headless, bisa menggunakan `--browser webkit` untuk WebKit off-screen macOS dan `--browser both` untuk dual-engine headless; gunakan `--paths` untuk menentukan halaman, `--viewports` untuk menentukan viewport, `--wait` untuk menentukan durasi tunggu dalam milidetik setelah siap; beranda dengan judul 3D akan memverifikasi kontras glif setelah proses stroke selesai (mode URL tidak dapat menangkap kesalahan pada fase awal pemuatan)
- `webc-3d verify ui/Captcha3d -o /tmp/captcha-check` memverifikasi komponen secara langsung, melewati pembangunan situs dan audit halaman. Untuk melihat animasi secara terpisah, jalankan `webc-3d preview ui/Captcha3d`, klik layar untuk memutar ulang. `bench.js` komponen dapat menetapkan tinggi melalui `cssHeight`, menghasilkan byte contoh melalui `fixture()` di Bun, dan `poseMake(data)` di browser menerima contoh tersebut.
- `webc-3d verify <directori build> <directori aset...> -o <directori output>`: memeriksa mesh, shader, benchmark, keyframe, dan halaman nyata sebelum pengiriman; satu run menggunakan satu browser headless atau jendela otomasi Safari dan melepasnya saat selesai, error, atau menerima sinyal interupsi; default menggunakan dual-engine headless `both` (`chrome` + `webkit` off-screen), hanya membuka jendela Safari nyata jika secara eksplisit ditentukan `--browser safari` atau `all`, mendukung `WEBC_SAFARI_DRIVER=mcp` untuk memanggil driver MCP sistem dan `WEBC_SAFARI_DRIVER=tp` untuk memvalidasi tech preview secara terpisah, mengembalikan status non-nol saat gagal
- Source code driver `webkit` off-screen terletak di `native/webkit/`, pada eksekusi pertama otomatis menggunakan `zig cc` (fallback `/usr/bin/clang`) untuk mengompilasi dan menyimpan cache di `.cache/webkit-runner`
- Saat otomasi Safari belum diotorisasi, alat hanya mencoba otorisasi non-interaktif; jika izin kurang atau diminta memasukkan kata sandi, langsung menghasilkan error

## Kendala Shader

- Hanya gunakan identifier berbahasa Inggris, konstanta floating-point desimal, dan komentar per baris; komentar blok akan menyebabkan kegagalan kompresi
- Pertahankan nama entry point (`vertex`, `fragment`, `flatVertex`, `flatFragment`, `compute`), nama properti, dan komponen vektor
- Setelah memodifikasi aturan kompresi, gunakan `webc-3d check` dan `webc-3d shot --diff` untuk memvalidasi kesetaraan kompilasi dan tampilan
