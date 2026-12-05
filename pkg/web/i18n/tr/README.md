# @webc.site/web

Tarayıcı yerel DOM için minimal işlem primitifleri kütüphanesi; sanal DOM ve çalışma zamanı şablon ayrıştırma ek yükü içermez.

Tüm arayüzler, [Lynx](https://lynxjs.org/) derleme modunda [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild) tarafından eşdeğer [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) düğüm primitiflerine otomatik olarak eşlenebilir.

## Kullanım

Demo, [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/web/examples/basic.js) örneğinden alınmıştır:

```js
import { $add, $attr, $b, $cls, $div, $on, $style, $txt } from '@webc.site/web'
import { clipWrite } from '@webc.site/web/clip.js'

const TEXT = 'https://webc.site'

// Tıklanarak kopyalama eylemine sahip bir durum çubuğunu bağlar ve ayrılma işlevini döndürür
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

## Arayüzler

### Düğüm oluşturma

Aşağıdaki işlevler ilgili etiket öğelerini oluşturur ve boş olmayan bir `cls` değeri aktarıldığında `className` özelliğini ayarlar:

- `$new(tag, cls)`: Herhangi bir etiket adına göre bir öğe oluşturur
- `$div(cls)`, `$b(cls)`, `$span(cls)`, `$a(cls)`, `$img(cls)`: Yaygın anlamsal düğümleri oluşturur
- `$scroll(cls)`: Kaydırılabilir bir kapsayıcı öğesi oluşturur
- `$root()`: `document.body` öğesini döndürür

### Düğüm işlemleri

- `$txt(el, text)`: `textContent` özelliğini ayarlar; `null` veya `undefined` aktarıldığında değeri boş dizeye sıf
- `$cls(el, cls)`: öğenin `className` değerini yazar
- `$attr(el, key, val)`: özniteliğin değerini yazar; `val` `true` ise boş öznitelik eklenir, `false`, `null` veya `undefined` ise öznitelik kaldırılır
- `$style(el, style_obj)`: satır içi stil dizesi veya stil nesnesinin doğrudan birleştirilmesini destekler
- `$add(parent, ...child_li)`: alt düğümleri sona toplu olarak ekler
- `$ins(parent, child, ref)`: alt düğümü `ref` düğümünden önce ekler (`ref` atlandığında sona eklenir)
- `$rm(parent, child)`: belirtilen alt düğümü üst düğümden kaldırır

### Olay dinleyicileri

- `$on(el, evt, fn)`: olay dinleyicisini bağlar ve çözümleme fonksiyonu döndürür; uçlar arası tutarlılık sağlamak için `tap` olay adı tarayıcıda `click` olarak otomatik eşlenir
- `$esc(fn)`: `document.body` üzerinde `keyup` ile `Escape` tuşunu dinler; odak `INPUT` veya `TEXTAREA` içindiyse önce odağı kaldırır, aksi halde `fn()` çalıştırır ve çözümleme fonksiyonu döndürür

### css ve cssLoad

`@webc.site/web/css.js` modülünden içe aktarılır; bağımsız paketleme ile çevrimiçi URL içe aktarımı yapılan bileşenlerde stillerin otomatik eklenip yinelenenlerinin önlenmesi için:

- `css(txt, root = document)`: `root` üzerinde metin içeriğine göre yinelenenleri önler; öncelikli olarak `CSSStyleSheet` ve `adoptedStyleSheets` ile enjekte eder, desteklenmiyorsa `<style>` düğümüne yazar
- `cssLoad(url, doc = document)`: normalleştirilmiş URL'e göre yinelenenleri önler, `document.head` içine `<link rel="stylesheet">` ekler

### clipWrite

`@webc.site/web/clip.js` modülünden içe aktarılır; tarayıcının `navigator.clipboard.writeText(text)` yöntemiyle metin yazar.

### scrollBind

`@webc.site/web/scroll.js` modülünden içe aktarılır:

- `scrollBind(root, view, inner, bar, si, is_h = false)`: `view` ve `inner` üzerinde hover-sürükleme sanal kaydırma çubuğu `bar` / kayar `si` bağlar; `ResizeObserver` ve microtask ile boyutları otomatik olarak senkronize eder, `[sync, unmount]` kontrol demetini döndürür.
