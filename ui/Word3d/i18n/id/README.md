# Logo kata 3D yang selaras dengan ikon

Berbagi perangkat WebGPU, input pointer, dan frame loop dengan ikon utama. Wordmark dan deskripsi digambar serentak garis demi garis; mula-mula diisi garis miring pada rancangan 2D; rancangan tetap di posisinya, sedangkan pelapis tengah dan kerangka 3D lapisan atas yang lebih tinggi terangkat sebagai rangka berongga, lalu cairan disuntikkan perlahan secara bergilir. Saat bentuk solid kembali ke posisi semula, rancangan 2D memudar. Saat kursor hovering atau menyentuh baris mana pun, dua baris di posisi yang sama berayun naik-turun bersamaan, dan ikon ikut miring.

```pug
.HeroRow
  .Stage3d.Logo3d.HeroMark(aria-hidden="true")
    canvas
  .H1
    h1.Stage3d.Word3d
      canvas(aria-hidden="true")
      span WebC
    .Brief= t.brief
```

```js
import word_svg from '../../ui/Logo3d/res/wordmark.svg?raw'
import { WORD_THEME } from '../../ui/Logo3d/js/const.js'

const unmount = Logo3d(mark, Word3d(track, word_svg, WORD_THEME))
```

Pada kontainer induk hanya disetel `--hero-aspect` (rasio aspek viewport). Sumber SVG wordmark diimpor ke JS melalui `?raw`, skema warna dan ketebalan garis diteruskan via parameter `theme`; `--hero-word` tidak lagi digunakan. Untuk tata letak judul dan deskripsi, lihat [Hero](../../../Hero/i18n/zh/README.md).

- Syarat glyph SVG: semua huruf digabungkan dari kiri ke kanan ke dalam satu path, counter menempel ketat pada outline eksternal, hanya menggunakan koordinat absolut `M/L/H/V/Q/Z` dan ditutup, rentang horizontal tidak saling tumpang tindih. Gunakan gradasi vertikal tiga warna di 0%, 55%, 100%; `<use>` pertama menggunakan `y` untuk menentukan ketebalan kompresi dan warna dinding samping, yang kedua menggambar face huruf, semua warna menggunakan heksadesimal enam digit.
- Fungsi sinkron `track(out, pose)`: menuliskan offset yang didefinisikan dalam [parameter glyph](../../../wgpu/draft/letter.js), mengembalikan progres [pengantar 3D](../../../Text3d/i18n/zh/README.md) (0 sampai 1).
- [Progres pembentukan](../../js/form.js) secara default memanggil `form(out, t)`, di mana `t` adalah progres total dari 0 sampai 1. Saat perlu mengikuti perakitan atau pembongkaran ikon, panggil [fungsi perakitan](../../js/assembly.js) `stack(out, gap, spacer, layer, frame, fill)` dan `assembly(out, time, paper, face, written = 1)`. `assembly` mengembalikan `FORM`, yang dapat langsung diteruskan ke pengantar untuk menuliskan secara sinkron; `written` menentukan waktu selesai menulis.
- `HATCH` mengontrol progres garis miring pada draf, `GAP` dan `SPACER` mengontrol jarak spasi serta injeksi cairan pada lapisan tengah, `FRAME` mengontrol ketebalan rangka berongga tanpa garis miring pada lapisan atas, `FILL` mengontrol permukaan cairan utama, dan `LAYER` mengontrol jarak antara permukaan huruf dan draf. `CLEARANCE` dalam [parameter proyeksi](../../js/projection.js) hanya menambah ketinggian melayang judul utama, dengan satuan tinggi huruf.
- `SWEEP` mengontrol propagasi lipatan. `PULL`, `DUST`, dan `CLOCK` mengontrol gaya dan partikel di sisi yang dekat ikon, dan kembali ke nol saat diam.
- Wordmark dan deskripsi 3D mendukung inisialisasi paralel; setelah parameter stabil, pengiriman dihentikan. Saat efek dinamis dimatikan, keluar viewport, atau perangkat hilang, glyph tersembunyi dan deskripsi penuh dikembalikan.
