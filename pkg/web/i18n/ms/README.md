# @webc.site/web

Pustaka primitif operasi DOM asli pelayar yang ringkas, tanpa kos DOM maya atau penghuraian templat masa jalan.

Semua antara muka boleh dipetakan secara automatik kepada primitif nod [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) yang setara di bawah mod binaan [Lynx](https://lynxjs.org/) oleh [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild).

## Penggunaan

Demonstrasi diambil daripada [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/web/examples/basic.js):

```js
import { $add, $attr, $b, $cls, $div, $on, $style, $txt } from '@webc.site/web'
import { clipWrite } from '@webc.site/web/clip.js'

const TEXT = 'https://webc.site'

// Pasang bar status dengan tindakan salinan apabila diklik dan pulangkan fungsi nyahpasang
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

## Antara muka

### Penciptaan nod

Fungsi berikut mencipta elemen tag yang sepadan, dan menetapkan `className` apabila `cls` bukan kosong dihantar:

- `$new(tag, cls)`: Cipta elemen berdasarkan sebarang nama tag
- `$div(cls)`, `$b(cls)`, `$span(cls)`, `$a(cls)`, `$img(cls)`: Cipta nod semantik yang biasa digunakan
- `$scroll(cls)`: Cipta elemen bekas tatalan
- `$root()`: Pulangkan `document.body`

### Operasi nod

- `$txt(el, text)`: Tetapkan `textContent`; jika `null` atau `undefined` dihantar, ia akan ditetapkan kepada rentetan kosong
- `$cls(el, cls)`: Timpa `className` elemen
- `$attr(el, key, val)`: Tulis nilai atribut; jika `val` ialah `true`, atribut kosong akan ditulis; jika `false`, `null` atau `undefined`, atribut akan dialih keluar
- `$style(el, style_obj)`: Menyokong rentetan gaya dalam talian atau objek gaya yang digabungkan secara langsung
- `$add(parent, ...child_li)`: Tambah nod anak secara pukal ke hujung
- `$ins(parent, child, ref)`: Sisipkan nod anak sebelum nod `ref` (jika `ref` ditinggalkan, ia akan ditambah ke hujung)
- `$rm(parent, child)`: Alih keluar nod anak yang ditentukan daripada nod induk

### Pendengaran peristiwa

- `$on(el, evt, fn)`: Ikat pendengar peristiwa dan pulangkan fungsi nyahikat; untuk menyatukan pengalaman merentas platform, nama peristiwa `tap` dipetakan secara automatik kepada `click` pelayar
- `$esc(fn)`: Dengar kekunci `Escape` pada `keyup` di `document.body`; jika fokus semasa berada dalam `INPUT` atau `TEXTAREA`, ia akan mencetuskan kehilangan fokus terlebih dahulu, jika tidak, `fn()` akan dicetuskan, dan fungsi nyahikat akan dipulangkan

### CSS dan cssLoad

Import daripada `@webc.site/web/css.js` untuk memuatkan semula gaya secara automatik bagi komponen yang dibungkus secara bebas dan diimport melalui URL dalam talian:

- `css(txt, root = document)`: Alih keluar penduaan pada `root` berdasarkan kandungan teks, dengan keutamaan menyuntik melalui `CSSStyleSheet` dan `adoptedStyleSheets`; jika tidak disokong, ia akan beralih kepada penulisan ke nod `<style>`
- `cssLoad(url, doc = document)`: Alih keluar penduaan berdasarkan URL yang dinormalkan, dan tambah `<link rel="stylesheet">` ke `document.head`

### clipWrite

Import daripada `@webc.site/web/clip.js` untuk memanggil `navigator.clipboard.writeText(text)` pelayar bagi menulis teks.

### scrollBind

Import daripada `@webc.site/web/scroll.js`:

- `scrollBind(root, view, inner, bar, si, is_h = false)`: Ikat bar tatalan maya `bar` / peluncur `si` pada `view` dan `inner` semasa tetikus di atasnya, dan segerakkan saiz secara automatik melalui `ResizeObserver` serta tugas mikro; pulangkan tupel kawalan `[sync, unmount]`.
