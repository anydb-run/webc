# Kanvas 3D dan Gambar Fallback Statis

Secara bawaan, WebGPU langsung diaktifkan tanpa merender gambar placeholder maupun mengatur batas waktu. Hanya saat efek dinamis dikurangi, WebGPU tidak tersedia, inisialisasi atau penggambaran gagal, serta perangkat hilang, JS akan mem-mount `<img class="StageFallback">` secara dinamis, yang otomatis dihapus setelah frame pertama pulih.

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

- `fallback_url`: Alamat SVG cadangan statis yang diimpor melalui `import` JS. CSS tidak lagi menggunakan `::before` atau `--stage-image`.

- `poseMake()`: Membuat status animasi untuk instance ini.
- `render(device, canvas, pose)`: Secara asinkron mengembalikan `[draw, stop, drop]`. Ketika tampilan tidak dapat dikirim, `draw(force, rect)` mengembalikan `false`; `drop()` dapat membebaskan tempelatan rendering sementara selama periode diam.
- `animate(host, pose, frame, hide, connect)`: Mengikatkan loop penggerak dan input, serta mengembalikan fungsi pembersih. Ketika `frame(force, rect, idle)` mengembalikan nilai palsu, frame saat ini mengembalikan `SKIP`; frame diam mengembalikan `STOP`; `hide?.()` digunakan untuk reset sinkron saat keluar viewport, menyembunyikan halaman, atau meredam efek dinamis.
- `companion`: Kanvas pendamping opsional (misalnya [Tanda kata 3D](../../../Word3d/i18n/zh/README.md)), menerima `(device, host, pose)` dan mengembalikan `[sync, release, reset, connect, rest]` (dua item terakhir dapat diabaikan). Kegagalan kanvas pendamping tidak memengaruhi kanvas utama untuk terus berjalan.
- Pada pemasangan pertama, jika efek dinamis diredam, komponen tidak meminta perangkat; inisialisasi ditunda hingga efek dinamis dipulihkan. Saat perangkat tidak tersedia, inisialisasi gagal, terjadi pengecualian penggambaran, atau perangkat hilang, gambar statis dipertahankan tanpa retry otomatis.
- Mengembalikan fungsi unmount idempoten `unmount()`; unmount selama inisialisasi asinkron tidak akan memulai ulang loop.

## Muat Skena Saat Dibutuhkan

Dalam tampilan beranda, impor `lazyStage` dari `Stage3d/lazy.js`. Letakkan impor perender, grid, dan shader ke dalam modul skena. Fungsi pemasangan yang diekspor secara default menerima kontainer dan mengembalikan fungsi unmount. Tampilan memuatkan gaya tata letak statis terlebih dahulu.

```js
const mount = lazyStage(() => import('./scene.js'), logo_url)
const unmount = mount(host)
```

Jika browser tidak menyediakan WebGPU atau pengguna mengaktifkan pengurangan efek dinamis, hanya tampilkan gambar cadangan. Setelah efek dinamis dipulihkan, mulai muat skena. Jika impor gagal, pertahankan gambar cadangan, impor yang selesai setelah unmount tidak akan memulai animasi.
