# Logo 3D Beranda Situs Resmi

Mendukung outline kontur datar, penampang miring, pengisian cairan lapisan keramik, ekstrusi wireframe 3D, pengisian cairan bidang utama, serta logo 3D dengan efek masuk miring, hover memantul, dan replay saat diklik. Beralih antara gambar statis dan kanvas melalui [Stage3d](../../../Stage3d/i18n/zh/README.md), menggunakan [wgpu](../../../wgpu/i18n/zh/README.md) untuk rendering WebGPU; menampilkan SVG bawaan jika perangkat tidak tersedia atau efek pengurangan gerakan diaktifkan.

Kontainer harus mendeklarasikan `Stage3d` dan `Logo3d` secara bersamaan dengan kanvas sebagai elemen anak pertama, dan lebar kontainer ditentukan melalui styling. SVG cadangan dimasukkan ke [Stage3d](../../../Stage3d/i18n/zh/README.md) melalui `import` JS, dan hanya dimuat ketika efek dinamis dikurangi, WebGPU tidak tersedia, atau terjadi kesalahan.

```html
<div class="Stage3d Logo3d" aria-hidden="true"><canvas></canvas></div>
```

```js
import word_svg from '../Logo3d/res/wordmark.svg?raw'
import { WORD_THEME } from '../Logo3d/js/const.js'

const unmount = Logo3d(host)

// Opsional: menggerakkan logo teks 3D secara sinkron
const unmountWithWord = Logo3d(host, Word3d(track, word_svg, WORD_THEME))
```

- `Logo3d(host, companion)` — `host` adalah kontainer dengan kanvas; `companion` adalah komponen pendamping opsional (misalnya [Logo Teks 3D](../../../Word3d/i18n/zh/README.md)).
- Saat wordmark dimasukkan secara sinkron, judul utama dan deskripsi mulai ditulis bersamaan, dan garis dasar hollow diperpanjang mengikuti proses penulisan. Lapisan dasar diisi garis miring di posisi aslinya, kemudian spacer lapisan tengah yang lebih rendah diangkat bersama rangka hollow lapisan atas yang lebih tinggi tanpa garis miring, lalu pengisian cairan dilakukan secara bergantian dan kembali ke lapisan dasar. Klik ikon untuk memutar ulang. Total durasi teks diatur melalui `TITLE_DRAW` di [jadwal animasi](../../js/timing.js), tanpa mengubah kecepatan ikon masuk.
- Mengembalikan fungsi unmount idempoten `unmount()`; setelah dipanggil, loop dihentikan, pointer dilepas, dan sumber daya GPU dibebaskan.
