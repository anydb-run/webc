# Kanvas 3D dan Gambar Santu Statik

Lalai bermula terus WebGPU, tanpa melukis imej pegun dan tanpa menetapkan tempoh tamat tunggu. Hanya apabila kesan dinamik dikurangkan, WebGPU tidak tersedia, penginisialan atau pelukisan gagal, dan peranti hilang, JS akan menggantungkan `<img class="StageFallback">` secara dinamik, dan ia akan dibuang secara automatik selepas bingkai pertama pulih.

```html
<div class="Stage3d Mark" aria-hidden="true"><canvas></canvas></div>
```

```stylus
.Mark
  width 160px

  &>canvas
    inset 0
    width 100%
    height 100%
```

```js
import logo_url from './res/logo.svg'

const unmount = Stage3d(host, poseMake, render, animate, companion, logo_url)
```

- `fallback_url`: Alamat SVG cadangan statik yang dibawa masuk melalui `import` JS. CSS tidak lagi menggunakan `::before` atau `--stage-image`.

- `poseMake()`: Cipta keadaan animasi untuk instans ini.
- `render(device, canvas, pose)`: Memulangkan `[draw, stop, drop]` secara asinkron. Apabila skrin tidak dapat diserah, `draw(force, rect)` akan memulangkan `false`; `drop()` boleh melepas lampiran penggambaran sementara semasa tempoh rehat.
- `animate(host, pose, frame, hide, connect)`: Mengikatkan gelung pemacu dan input serta memulangkan fungsi pembersihan. Apabila `frame(force, rect, idle)` memulangkan nilai palsu, bingkai semasa memulangkan `SKIP`, dan bingkai rehat memulangkan `STOP`; `hide?.()` digunakan untuk set semula selari apabila keluar dari medan pandangan, halaman disembunyikan, atau kesan dinamik direduksi.
- `companion`: Kanvas pendamping pilihan (contohnya [wordmark 3D](../../../Word3d/i18n/zh/README.md)), menerima `(device, host, pose)` dan memulangkan `[sync, release, reset, connect, rest]` (dua item terakhir boleh dilepaskan). Kegagalan kanvas pendamping tidak menjejaskan kanvas utama untuk terus beroperasi.
- Pada pemasangan pertama, jika mod pengurangan pergerakan diaktifkan, komponen tidak meminta peranti dan hanya akan menginisiasi semula setelah mod tersebut dipulihkan. Apabila peranti tidak tersedia, penginisian gagal, penggambaran luar biasa, atau peranti hilang, gambar statik akan dipertahankan tanpa percubaan semula automatik.
- Memulangkan fungsi nyahpemasangan idempoten `unmount()`; nyahpemasangan semasa proses penginisian asinkron tidak akan memulakan gelung semula.

## Muatkan senario mengikut keperluan

Dalam paparan halaman utama, import `lazyStage` daripada `Stage3d/lazy.js`. Letakkan import perender, grid dan shader ke dalam modul senario; fungsi pautan dieksport secara lalai, menerima bekas dan mengembalikan fungsi nyahpasang. Paparan mengimport gaya susun atur statik lebih awal.

```js
const mount = lazyStage(() => import('./scene.js'), logo_url)
const unmount = mount(host)
```

Apabila pelayar tidak menyediakan WebGPU atau pengguna mengaktifkan mod mengurangkan kesan dinamik, hanya paparkan imej sandaran. Setelah kesan dinamik dipulihkan, mula memuatkan senario. Sekiranya import gagal, kekalkan imej sandaran; import yang selesai selepas nyahpasang tidak akan memulakan animasi.
