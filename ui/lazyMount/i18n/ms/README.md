# Pemuatan Modul Asinkron dan Pemuat Cubaan Semula

Alat pemasangan sandbox asinkron JS tulen, yang secara automatik memaparkan animasi pemuatan [Load](../Load/) berasaskan CSS tulen semasa pemasangan, serta mengendalikan pembatalan perlumbaan, penangkapan ralat, dan paparan butang cuba semula untuk `import()` dinamik; semasa nyahpasang, ia secara automatik mengitar semula kitaran hayat submodul.

## Contoh Penggunaan

```js
import lazyMount from './ui/lazyMount/_.js'

const unmount = lazyMount(
  demo_box,
  () => import('./demo.js'),
  () => {},
  () => 'Pemuatan gagal, klik untuk cuba semula'
)
```

## Parameter dan Nilai Pulangan

- `host`: nod bekas pemuatan
- `loader`: fungsi pemuatan modul yang mengembalikan Promise `() => import(...)`, perlu mengeksport secara lalai `(dom) => unmount`
- `onReady`: panggilan balik pilihan yang dicetuskan selepas pemuatan berjaya atau butang cuba semula dipaparkan
- `errTextGet`: fungsi pilihan untuk mendapatkan teks ralat `() => string`
- Mengembalikan fungsi pembersihan `unmount()` untuk membatalkan pemuatan yang belum selesai dan menyahpasang paparan sub yang telah dipasang
