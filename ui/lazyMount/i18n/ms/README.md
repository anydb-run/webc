# Pemuatan Modul Asinkron dan Pemuat Cubaan Semula

Semasa memuatkan, paparkan [Load](../Load/) serta-merta; jika gagal, paparkan butang cuba lagi. Selepas dinyahpasang, hasil yang tiba lewat akan diabaikan.

## Perkara penting integrasi

Parameter wajib ialah hos dan `loader(signal)`. Pemuat mengembalikan modul; fungsi lalai modul tersebut menerima hos dan boleh mengembalikan fungsi nyahpasang. Apabila pemuatan berjaya atau butang cuba lagi dipaparkan, `onReady()` pilihan akan dilaksanakan. `errTextGet()` menyediakan teks cuba lagi. Selepas fungsi nyahpasang dipanggil, modul yang tiba lewat tidak akan dipasang semula.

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

## Memuatkan modul dan data secara serentak

`lazyView(host, load, render, failed?, onReady?, target?)` memaparkan keadaan menunggu dalam kontena khusus. Setiap percubaan akan menghantar `AbortSignal` baharu kepada `load`. Setelah berjaya, `render(result)` akan dipanggil; ia boleh mengembalikan fungsi pembersihan. Untuk butang cuba lagi tersuai, hantar `failed(button, host)`. `target` menentukan nod yang menandakan keadaan sibuk.

Panggil `lazyDialog(card, load, render, failed?)` dalam pemanggil balik paparan [Box](../Box/); tetingkap timbul akan difokuskan serta-merta dan dilabelkan `aria-busy`. Serahkan fungsi pembersihan yang dikembalikan kepada tetingkap timbul untuk membatalkan permintaan apabila ditutup.

```js
const close = Box((card) =>
  lazyDialog(
    card,
    (signal) => Promise.all([import('./detail.js'), readDetail(signal)]),
    ([{ default: detail }, data]) => detail(card, data)
  )
)
```
