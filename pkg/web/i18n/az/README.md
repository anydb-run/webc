# @webc.site/web

Brauzerin nativ DOM-u üçün minimal əməliyyat primitivləri kitabxanası; virtual DOM və runtime şablonların parslanması xərcləri yoxdur.

Bütün interfeyslər [Lynx](https://lynxjs.org/) quraşdırma rejimində [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild) tərəfindən ekvivalent [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) düyün primitivlərinə avtomatik maplana bilər.

## İstifadə

Nümunə [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/web/examples/basic.js) faylından götürülüb:

```js
import { $add, $attr, $b, $cls, $div, $on, $style, $txt } from '@webc.site/web'
import { clipWrite } from '@webc.site/web/clip.js'

const TEXT = 'https://webc.site'

// Tıklama ilə kopyalama əməliyyatına malik vəziyyət panelini quraşdırır və silinmə funksiyasını qaytarır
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

## İnterfeyslər

### Düyünlərin yaradılması

Aşağıdakı funksiyalar müvafiq etiket elementlərini yaradır və `cls` boş olmayan halda `className` xassəsini təyin edir:

- `$new(tag, cls)`：istənilən etiket adına uyğun element yaradır
- `$div(cls)`、`$b(cls)`、`$span(cls)`、`$a(cls)`、`$img(cls)`：adi semantik düyünlər yaradır
- `$scroll(cls)`：sürüşdürmə konteyneri elementi yaradır
- `$root()`：`document.body` elementini qaytarır

### Düyün əməliyyatları

- `$txt(el, text)`：`textContent` xassəsini təyin edir; `null` və ya `undefined` ötürüldükdə mətni boş strinçə çevirir
- `$cls(el, cls)`：elementin `className` xassəsini əvəz edir
- `$attr(el, key, val)`：xassə dəyərini yazır; `val` `true` olduqda boş xassə yazır, `false`, `null` və ya `undefined` olduqda isə xassəni silir
- `$style(el, style_obj)`：sətir içi stil strinçini və ya birbaşa birləşdirilən stil obyektini dəstəkləyir
- `$add(parent, ...child_li)`：alt düyünləri axırda toplu şəkildə əlavə edir
- `$ins(parent, child, ref)`：`ref` düyünündən əvvəl alt düyün yerləşdirir (`ref` göstərilmədikdə axırda əlavə edir)
- `$rm(parent, child)`：alt düyünü ana düyündən çıxarır

### Hadisə dinləməsi

- `$on(el, evt, fn)`：hadisə dinləyicisini bağlayır və dinləyicini ayırma funksiyasını qaytarır; platformalararası vahidlik təmin etmək üçün `tap` hadisə adı avtomatik olaraq brauzerin `click` hadisəsinə maplanır
- `$esc(fn)`：`document.body` üzərində `keyup` hadisəsinin `Escape` düyməsini dinləyir; fokus hazırda `INPUT` və ya `TEXTAREA` daxilindədirsə əvvəlcə fokusun çıxarılmasını həyata keçirir, əks halda `fn()` funksiyasını işə salır və dinləyicini ayırma funksiyasını qaytarır

### CSS və cssLoad

`@webc.site/web/css.js` faylından idxal edilir; ayrıca qablaşdırılan və onlayn URL vasitəsilə idxal olunan komponentlər üçün təkrarlanmayan üslubların avtomatik quraşdırılmasını təmin edir:

- `css(txt, root = document)`：`root` elementində mətnə əsasən təkrarlanan üslubları aradan qaldırır; əvvəlcə `CSSStyleSheet` və `adoptedStyleSheets` vasitəsilə daxil edir, dəstəklənmədikdə isə `<style>` düyünündə yazır
- `cssLoad(url, doc = document)`：standartlaşdırılmış URL-yə əsasən təkrarlananları aradan qaldırır və `document.head` elementinə `<link rel="stylesheet">` əlavə edir

### clipWrite

`@webc.site/web/clip.js` faylından idxal edilir və brauzerin `navigator.clipboard.writeText(text)` metodunu çağıraraq mətni buferə yazır.

### scrollBind

`@webc.site/web/scroll.js` faylından idxal edilir:

- `scrollBind(root, view, inner, bar, si, is_h = false)`：`view` və `inner` elementlərinə siçan üstündən sürüşdürməli virtual sürüşdürmə çubuğu `bar` / sürüşdürmə qolu `si` bağlayır; `ResizeObserver` və mikrotapşırıqlar vasitəsilə ölçüləri avtomatik sinxronlaşdırır və `[sync, unmount]` idarəetmə demətini qaytarır.
