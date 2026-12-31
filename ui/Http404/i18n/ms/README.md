# Komponen halaman ralat 404

Komponen interaktif hantu kecil kaca cecair dengan mesej 404 di tengah, termasuk mata yang menjejaki pergerakan, tembakan laser kemarahan, serta easter egg letupan dan kelahiran semula apabila diklik; menyokong penukaran alamat sasaran dan bahasa secara setempat melalui `setHref` dan `$i18n`.

## Perkara Penting Penyepaduan

Untuk tapak statik, cukup hantar alamat halaman utama. Apabila aplikasi satu halaman perlu mengambil alih operasi pemulangan, sediakan `onHome(href, event)`. Selepas menukar bahasa, panggil `setHref(next)`; fungsi balik akan menerima alamat baharu. Apabila meninggalkan halaman ralat, panggil `unmount()`.

## Contoh penggunaan

```js
import Http404 from '@webc.site/ui/Http404.js'

const [setHref, unmount] = Http404(document.body, '/zh/', (href) => {
  history.pushState(null, '', href)
})
```

## Parameter dan nilai pulangan

- `dom`: Elemen bekas sasaran untuk pemasangan
- `home_href`: Alamat pautan ke halaman utama, lalai `'/'`
- `onHome(href, event)`: Panggilan balik pilihan untuk menyekat klik butang kembali (sering digunakan untuk laluan PJAX)
- Nilai pulangan `[setHref, unmount]`: `setHref(next_href)` mengemas kini pautan butang kembali, `unmount()` membersihkan gelung animasi, lapisan laser/kanvas, dan memusnahkan komponen
