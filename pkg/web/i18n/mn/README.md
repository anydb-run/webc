# @webc.site/web

Браузерын анхны DOM-д суурилсан хамгийн энгийн үйлдлийн суурь сан, виртуал DOM болон runtime загварын тайлбарлалын зардалгүй.

Бүх интерфейсүүд [Lynx](https://lynxjs.org/) бүтээлэглэх горимд [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild)-ээр автоматаар эквивалент [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) нөдрийн суурь үйлдлүүдэд шилжүүлэгдэнэ.

## Ашиглах

Демонстрац [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/web/examples/basic.js)-оос:

```js
import { $add, $attr, $b, $cls, $div, $on, $style, $txt } from '@webc.site/web'
import { clipWrite } from '@webc.site/web/clip.js'

const TEXT = 'https://webc.site'

// Кликлээд хуулбарлах үйлдэлтэй статусын мөр суулгаж, арилгах функцийг буцааж өгнө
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

## Интерфейс

### Төсөл бүтээх

Дараах функцүүд харгалзах тэгчийн элементийг бүтээж, `cls`-ийг хоосон биш утгаар дамжуулбал `className`-г тохируулна:

- `$new(tag, cls)`：Ямар ч тэмдгийн нэрээр элемент бүтээх
- `$div(cls)`、`$b(cls)`、`$span(cls)`、`$a(cls)`、`$img(cls)`：Ихэвчлэн хэрэглэгддэг семантик төслүүдий
- `$scroll(cls)`: гүйлгэх агуулагчийн элементийг бүтэнэ
- `$root()`: `document.body`-г буцаана

### Нөдрийн үйлдлүүд

- `$txt(el, text)`: `textContent`-ийг тохируулна; `null` эсвэл `undefined` дамжуулбал хоосон мөрөн хөрвүүнэ
- `$cls(el, cls)`: элементийн `className`-г дахин бичнэ
- `$attr(el, key, val)`: атрибутын утгыг бичнэ; `val` нь `true` үед хоосан атрибут бичнэ, `false`, `null` эсвэл `undefined` үед атрибутыг хасна
- `$style(el, style_obj)`: инлайн хэв маягийн текст эсвэл хэв маягийн объект шууд нэгтгэхийг дэмжнэ
- `$add(parent, ...child_li)`: эцэс рүү олон хүүхдийн нөдрийг нэмнэ
- `$ins(parent, child, ref)`: `ref` нөдрийн өмнө хүүхдийн нөдрийг оруулна (`ref`-г алгавал эцэс рүү нэмнэ)
- `$rm(parent, child)`: эцэг нөдөрнөөс заасан хүүхдийн нөдрийг хасна

### Үйл явдлын сонсогч

- `$on(el, evt, fn)`: үйл явдлын сонсогчийг холбосны дараа тайлсны функцийг буцаана; зөрүүг нэгтгэхийн тулд `tap` үйл явдлын нэр автоматаар браузерын `click` болгон шилжүүлэгдэнэ.
- `$esc(fn)`: `document.body` дээр `keyup`-ийн `Escape` товчийг сонсоно; хэрэв одоогийн фокус `INPUT` эсвэл `TEXTAREA` дотор байвал эхлээд фокусиас гарах үйлдлийг гүйцэтгэж, эсрэг тохиолдолд `fn()`-ийг идэвхжүүлж, тайлсны функцийг буцаана

### css болон cssLoad

`@webc.site/web/css.js`-ээс импортолж, тусдаа багслалт болон онлайн URL-ээр импортологдох олон хэсэгт автоматаар давхардлыг хасан хэв маягийг зүүхэд:

- `css(txt, root = document)`: текстийн агуулгаар `root`-д давхардлыг хасна, `CSSStyleSheet` болон `adoptedStyleSheets`-ээр шууд оруулахыг дэвшүүлдэг, дэмжигдэхгүй үед `<style>` нөдөр рүү бичнэ
- `cssLoad(url, doc = document)`: нормалчилсан URL-ээр давхардлыг хасаж, `document.head`-д `<link rel="stylesheet">` нэмнэ

### clipWrite

`@webc.site/web/clip.js`-ээс импортолж, браузерийн `navigator.clipboard.writeText(text)`-ийг дуудан текст бичнэ.

### scrollBind

`@webc.site/web/scroll.js`-ээс импортолж:

- `scrollBind(root, view, inner, bar, si, is_h = false)`: `view` болон `inner` дээр хулгай гүйлгэх виртуал скролл хэсэг `bar` / зэрүү `si`-ийг холбодог, `ResizeObserver` болон микро-үйлрэлээр хэмжээг автоматаар нэгдмэл болгодог, `[sync, unmount]` удирдлагын хосыг буцаана.
