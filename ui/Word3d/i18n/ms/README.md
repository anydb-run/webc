# Kata 3D yang selari dengan ikon

Berkongsi peranti WebGPU, input penuding, dan kitaran bingkai dengan ikon utama. Penanda watak dan pengenalan dilukis serentak stroke demi stroke, mula-mula melapisi garisan condong pada draf 2D; draf kekal di tempat asal, papan penghubung lapisan tengah dan kerangka tiga dimensi lapisan atas yang lebih tinggi diangkat dengan rangka berongga, kemudian cecair disuntik perlahan secara berperingkat. Apabila entiti kembali ke kedudukan asal, draf pula pudar. Tetawar atau sentuhan ringan pada mana-mana baris menyebabkan dua baris pada kedudukan yang sama naik-turun bersama, dan ikon pula condong mengikut.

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

Hanya tetapkan `--hero-aspect` (nisbah aspek bingkai paparan) pada bekas induk. Sumber kod SVG penanda watak diimport ke JS melalui `?raw`, skema warna dan lebar garis disalurkan melalui parameter `theme`, tidak lagi menggunakan `--hero-word`. Susun atur tajuk dan pengenalan lihat [Hero](../../../Hero/i18n/zh/README.md).

- Syarat bentuk aksara SVG: semua huruf dari kiri ke kanan digabungkan ke dalam laluan tunggal, rongga aksara rapat mengikut kontur luar, hanya guna koordinat mutlak `M/L/H/V/Q/Z` dan ditutup, julat mendatar antara huruf tidak bertindih. Guna gradian menegak tiga warna pada 0%, 55%, 100%; `<use>` pertama guna `y` untuk menentukan ketebalan mampatan dan warna dinding sisi, kali kedua lukis permukaan aksara, semua warna dalam heksadesimal enam digit.
- Fungsi penyegerakan `track(out, pose)`: menulis pengesaran yang ditakrifkan dalam [Parameter bentuk huruf](../../../wgpu/draft/letter.js), dan mengembalikan kemajuan [Pengenalan 3D](../../../Text3d/i18n/zh/README.md) (0 hingga 1).
- [Kemajuan pembentukan](../../js/form.js) secara lalai memanggil `form(out, t)`, di mana `t` ialah kemajuan keseluruhan daripada 0 hingga 1. Apabila perlu mengikut pemasangan atau pelepasan ikon, panggil [Fungsi pemasangan](../../js/assembly.js) `stack(out, gap, spacer, layer, frame, fill)` dan `assembly(out, time, paper, face, written = 1)`. `assembly` mengembalikan `FORM`; hantarkan terus ke pengenalan untuk menyegerakan penulisan, dan `written` menetapkan saat penulisan selesai.
- `HATCH` mengawal kemajuan garisan selari pada kertas dasar, `GAP` dan `SPACER` mengawal jarak penyangga lapisan pertengahan serta suntikan cecair, `FRAME` mengawal ketebalan rangka berongga lapisan atas tanpa garisan selari, `FILL` mengawal paras cecair utama, dan `LAYER` mengawal jarak antara permukaan huruf dan kertas dasar. `CLEARANCE` dalam [Parameter unjuran](../../js/projection.js) hanya meningkatkan ketinggian terapung tajuk utama, dengan unit ketinggian huruf.
- `SWEEP` mengawal penyebaran permukaan penebat. `PULL`, `DUST`, dan `CLOCK` mengawal daya dan zarah pada sisi bersebelahan dengan ikon
- Penanda watak dan pengenalan tiga dimensi menyokong inisialisasi serentak; penghantaran dihentikan setelah parameter menstabil; apabila kesan dinamik dimatikan, keluar dari kawasan paparan, atau peranti hilang, glif tersembunyi dan pengenalan penuh dipulihkan.
