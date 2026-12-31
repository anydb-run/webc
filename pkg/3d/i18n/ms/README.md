# @webc.site/3d

Alat baris perintah untuk pengempress WGSL, pemuat Rspack, dan kriteria pengesahan WebGPU bagi aset WebC 3D. Sifar dependensi masa laksana; pelayar tidak perlu menguraikan.

Pratonton komponen dan pembinaan tapak berkongsi logik pemampatan shader yang sama. Titik masuk pratonton dijana dalam memori tanpa menulis skrip sementara. Skrip menggunakan pemampat melalui eksport lalai `import pack from '@webc.site/3d'`.

## Pemasangan dan Pemampatan Automatik

Pasang sebagai dependensi pembangunan pilihan:

```sh
bun i -D @webc.site/3d
```

Selepas projek memasang `@webc.site/3d`, `@webc.site/rsbuild` akan secara automatik menggunakan `@webc.site/3d/loader.js` untuk mampatkan semua fail `*.wgsl.js` semasa binaan pengeluaran; laman web yang tidak memasang pakej tersebut tidak terjejas sama sekali.

## Baris Perintah

- `webc-3d mesh <direktori aset...>`: Semak indeks yang dijana, sempadan segmen dan kebolehserasian Safari, tanpa perlu membuka pelayar
- `webc-3d pack <shader.wgsl.js> [-o <out>]`：mampatkan pesh dan mengeluarkan saiz raw / gzip / Brotli serta nisbah pemampatan
- `webc-3d check <shader.wgsl.js...>`：Gunakan `--browser chrome|webkit|safari|both|all` untuk memilih pelayar (lalai: `chrome`; `both` ialah `chrome` tanpa kepala dan `webkit` luar skrin), gumpil bentuk dikembangkan dan bentuk dipadatkan serentak; keluar dengan status bukan sifar jika terdapat ralat atau amaran
- `webc-3d bench <assetDir> [--browser chrome|webkit|safari] [--dpr 2,3] [--frames 30] [--dev] [-o <json>]`：Membaca `bench.js` dalam direktori aset; mengukur saiz shader, masa inisialisasi, masa CPU dan masa WebGPU
- `webc-3d shot <assetDir> [--browser chrome|webkit|safari] [-o <dir>] [--diff <baseDir>] [--dpr 2] [--dev]`：Mengeluarkan tangkapan skrin setiap fasa mengikut `bench.js`; jika `--diff` dinyatakan, output statistik ralat piksel
- `webc-3d preview <assetDir> [-p 3200]`：melancarkan perkhidmatan pratonton masa nyata dengan penukaran latar cerah/gelap dan paparan kadar bingkai
- `webc-3d audit <target>`：Menyemak direktori bina atau URL; lalai menggunakan `chrome` tanpa kepala, boleh guna `--browser webkit` untuk WebKit luar skrin macOS, `--browser both` untuk dwi-enjin tanpa kepala; tetapkan halaman dengan `--paths`, paparan dengan `--viewports`, dan tempoh tunggu (ms) selepas sedia dengan `--wait`; halaman utama bertajuk 3D akan mengesahkan kontras glif selepas fasa garisan selesai (mod URL tidak dapat menangkap ralat awal pemuatan)
- `webc-3d verify ui/Captcha3d -o /tmp/captcha-check` mengesahkan komponen secara langsung, melangkau pembinaan tapak dan audit halaman. Untuk melihat animasi sahaja, jalankan `webc-3d preview ui/Captcha3d`, klik skrin untuk main semula. Fail `bench.js` komponen boleh menetapkan tinggi melalui `cssHeight`, menjana bait sampel melalui `fixture()` dalam Bun, dan `poseMake(data)` pelayar menerima sampel tersebut.
- `webc-3d verify <direktori bina> <direktori aset...> -o <direktori output>`：Menyemak jala, shader, penanda aras, bingkai utama dan halaman sebenar sebelum penghantaran; setiap giliran menggunakan semula satu pelayar tanpa kepala atau tetingkap automasi Safari, dan membebasannya pada akhir, ralat, atau penerimaan isyarat gangguan; lalai menggunakan dwi-enjin tanpa kepala `both` (`chrome` + `webkit` luar skrin), hanya lancarkan tetingkap Safari sebenar apabila `--browser safari` atau `all` dinyatakan secara eksplisit; sokongan `WEBC_SAFARI_DRIVER=mcp` untuk memanggil pemandu MCP sistem dan `WEBC_SAFARI_DRIVER=tp` untuk mengesahkan pratinjau teknikal secara berasingan; kembalikan status bukan sifar jika gagal
- Kod sumber pemandu `webkit` luar skrin terletak di `native/webkit/`; pada pelaksanan pertama, secara automatik menggunakan `zig cc` (sandaran: `/usr/bin/clang`) untuk menggumpil dan menyimpan dalam sandar di `.cache/webkit-runner`
- Apabila automasi Safari tidak diluluskan, alat hanya mencuba pengesahan tanpa interaksi; apabila hak akses tidak mencukupi atau kata laluan diperlukan, melapor ralat terus

## Sekatan Pesh

- Gunakan hanya pengenal pasti Inggeris, pemalar titik terapai perpuluhan, dan komen baris; komen blok akan menyebabkan pemampatan gagal
- Kekalkan nama pintu masuk (`vertex`, `fragment`, `flatVertex`, `flatFragment`, `compute`), nama atribut, dan komponen vektor
- Selepas mengubah peraturan pemampatan, gunakan `webc-3d check` dan `webc-3d shot --diff` untuk mengesahkan kesetaraan pengumpilan dan visual
