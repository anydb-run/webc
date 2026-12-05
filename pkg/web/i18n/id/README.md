# @webc.site/web

Pustaka primitif operasi DOM bawaan browser yang minimalis, tanpa overhead virtual DOM maupun parsing templat saat runtime.

Semua antarmuka dalam mode build [Lynx](https://lynxjs.org/) dapat dipetakan secara otomatis oleh [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild) ke primitif node [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) yang setara.

## Penggunaan

Demo berasal dari [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/web/examples/basic.js):

```js
import { $add, $attr, $b, $cls, $div, $on, $style, $txt } from '@webc.site/web'
import { clipWrite } from '@webc.site/web/clip.js'

const TEXT = 'https://webc.site'

// Pasang bilah status dengan aksi salin saat diklik dan kembalikan fungsi pelepasan
const mount = (dom) => {
  const root = $div('Copy'),
    btn = $b('Btn'),
    status = $div('Status')

  $txt(btn, 'Copy URL')
  $txt(status, 'Idle')
  $attr(btn, 'role', 'button')
  $style(root, { display: 'flex', gap: '8px' })
  $add(root, btn, status)
  $add(dom, root)

  const unTap = $on(btn, 'tap', async () => {
    await clipWrite(TEXT)
    $cls(root, 'Copy Done')
    $txt(status, 'Copied')
  })

  return () => {
    unTap()
    root.parentNode?.removeChild(root)
  }
}

export default mount
```

## Antarmuka

### Pembuatan Node

Fungsi-fungsi berikut membuat elemen dengan tag yang sesuai, dan mengatur `className` jika `cls` yang dimasukkan tidak kosong:

- `$new(tag, cls)`: Membuat elemen berdasarkan nama tag apa pun
- `$div(cls)`, `$b(cls)`, `$span(cls)`, `$a(cls)`, `$img(cls)`: Membuat node semantik yang umum digunakan
- `$scroll(cls)`: Membuat elemen wadah gulir
- `$root()`: Mengembalikan `document.body`

### Operasi Node

- `$txt(el, text)`: Mengatur `textContent`; jika `null` atau `undefined` yang dimasukkan, nilainya diatur ke string kosong
- `$cls(el, cls)`: Menimpa `className` elemen
- `$attr(el, key, val)`: Menulis nilai atribut; jika `val` adalah `true`, atribut kosong ditulis, sedangkan jika `false`, `null`, atau `undefined`, atribut dihapus
- `$style(el, style_obj)`: Mendukung string gaya inline atau objek gaya yang digabungkan secara langsung
- `$add(parent, ...child_li)`: Menambahkan beberapa node anak secara massal ke akhir
- `$ins(parent, child, ref)`: Menyisipkan node anak sebelum node `ref` (jika `ref` dihilangkan, node akan ditambahkan ke akhir)
- `$rm(parent, child)`: Menghapus node anak tertentu dari node induk

### Pendengaran Event

- `$on(el, evt, fn)`: Mengikat pendengar event dan mengembalikan fungsi pelepasan; untuk menyatukan pengalaman lintas platform, nama event `tap` secara otomatis dipetakan ke `click` pada browser
- `$esc(fn)`: Mendengarkan tombol `Escape` pada event `keyup` di `document.body`; jika fokus saat ini berada di dalam `INPUT` atau `TEXTAREA`, event blur akan dieksekusi terlebih dahulu, jika tidak, `fn()` akan dipicu, dan fungsi pelepasan akan dikembalikan

### CSS dan cssLoad

Impor dari `@webc.site/web/css.js`, digunakan untuk memuat dan menghilangkan duplikat gaya secara otomatis pada komponen yang di-package secara terpisah atau diimpor melalui URL daring:

- `css(txt, root = document)`: Menghilangkan duplikat pada `root` berdasarkan konten teks, dengan prioritas penyuntikan melalui `CSSStyleSheet` dan `adoptedStyleSheets`; jika tidak didukung, akan diturunkan ke penulisan ke node `<style>`
- `cssLoad(url, doc = document)`: Menghilangkan duplikat berdasarkan URL yang dinormalisasi, lalu menambahkan `<link rel="stylesheet">` ke `document.head`

### clipWrite

Impor dari `@webc.site/web/clip.js`, memanggil `navigator.clipboard.writeText(text)` browser untuk menulis teks.

### scrollBind

Impor dari `@webc.site/web/scroll.js`:

- `scrollBind(root, view, inner, bar, si, is_h = false)`: Mengikat bilah gulir virtual `bar` / penggeser `si` saat kursor diarahkan pada `view` dan `inner`, dengan ukuran yang disinkronkan secara otomatis melalui `ResizeObserver` dan microtask, serta mengembalikan tuple kontrol `[sync, unmount]`.
