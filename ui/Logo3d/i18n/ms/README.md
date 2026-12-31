# Logo 3D Laman Utama Laman Web Rasmi

Menyokong garisan kontur satah, keratan diagonal, pengepulan cecair lapisan seramik, penulur rangka wayar 3D, pengepulan cecair permukaan utama, serta logo 3D dengan kesan kemunculan keratan,

Kontena mesti menyatakan `Stage3d` dan `Logo3d` secara serentak, dengan kanvas sebagai elemen anak pertama, dan lebar kontena dinyatakan melalui gaya. SVG sandaran dihantar ke [Stage3d](../../../Stage3d/i18n/zh/README.md) melalui `import` JS, dan hanya dimuatkan apabila kesan dinamik dikurangkan, WebGPU tidak tersedia, atau ralat berlaku.

```html
<div class="Stage3d Logo3d" aria-hidden="true"><canvas></canvas></div>
```

```js
import word_svg from '../Logo3d/res/wordmark.svg?raw'
import { WORD_THEME } from '../Logo3d/js/const.js'

const unmount = Logo3d(host)

// Opsional: memacu teks 3D secara selaras
const unmountWithWord = Logo3d(host, Word3d(track, word_svg, WORD_THEME))
```

- `Logo3d(host, companion)`: `host` ialah kontena yang mengandungi kanvas, manakala `companion` ialah komponen pengiring yang boleh dipilih (contohnya [Teks 3D](../../../Word3d/i18n/zh/README.md)).
- Apabila logo teks dimasukkan pada saat yang sama, tajuk utama dan pengenalan memulakan penulisan secara serentak, dan garisan asas berongga memanjang mengikuti penulisan. Sketsa asal mengoles garis miring pada tempat asalnya, kemudian angkat penyepen tengah yang lebih rendah dan rangka atas berongga tanpa garis miring yang lebih tinggi, serta masukkan cecair secara berselang sebelum turun kembali ke sketsa asal. Klik ikon untuk main semula. Jangka masa keseluruhan teks disesuaikan pada `TITLE_DRAW` dalam [jadual animasi](../../js/timing.js), tanpa mengubah halaju masuk ikon.
- Mengembalikan fungsi nyahpemasangan idempoten `unmount()`; selepas dipanggil, kitaran dihentikan, penunjuk dipecahkan, dan sumber GPU dibebaskan.
