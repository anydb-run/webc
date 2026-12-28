# Sekatan Tanpa Segar Semula dalam Tapak dan Pautan Luar dalam Tetingkap Baharu

Alat JS tulen untuk pengelasan pautan dan penyekatan klik di hujung pelayar; pautan HTML sumber sama diserahkan kepada penghala, manakala pautan luar secara automatik ditetapkan untuk dibuka dalam tetingkap baharu（hanya berkaitan hujung Web）.

## Perkara Penting Integrasi

Apabila terdapat beberapa pautan dinamik dalam bekas, hanya ikat `linkBind(root, onNav)` sekali sahaja. `onNav` menerima alamat sasaran, sama ada halaman yang sama, sauh, dan pautan asal. Halaman yang telah diuruskan oleh [Penghala](https://webc.site/zh/ui/router) tidak perlu diikat semula. Apabila bekas dinyahpasang, laksanakan fungsi nyahikat yang dikembalikan.

## Contoh Penggunaan

```js
import { linkBind } from './ui/link/_.js'

const bindLinks = (root, navigate) =>
  linkBind(root, (url, same_doc, hash) => {
    if (same_doc) location.hash = hash
    else navigate(url)
  })
```

## Antara Muka Eksport

- `selfLink(a, e, skip_li?, local?)`: Menghalang lompatan lalai bagi pautan HTML sumber sama dan mengembalikan `[url, same_doc, hash]`（pautan luar secara automatik dilengkapkan dengan `target="_blank"` dan `rel="noopener noreferrer"` serta mengembalikan `null`）
- `linkBind(root, onNav, skip_li?, local?)`: Mewakili peristiwa `click` pada bekas; tandatangan panggilan balik ialah `(url, same_doc, hash, link)`, dan ia mengembalikan fungsi nyahpasang
- `DEFAULT_SKIP_LI`: Senarai awalan sumber statik yang dilangkau secara lalai (`/static/`, `/ls/`, `/font/`, dsb.)
- `local` secara lalai ialah `false`. Apabila pratonton fail tempatan, hantar `true` untuk menyekat pautan laluan akar dan sauh dengan protokol yang sama.
