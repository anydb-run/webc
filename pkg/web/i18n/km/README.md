# @webc.site/web

បណ្តាញឌីស្ត្រីប៊ូតដ៏សាមញ្ញបំផុតសម្រាប់ប្រតិបត្តិការ DOM ដោយផ្ទាល់នៅក្នុងកម្មវិធីរុករក ដោយគ្មានការប្រើ virtual DOM និងការវិភាគតែមប្លង់នៅពេលដំណើរការ។

អ៊ីនធឺហ្វេសទាំងអស់អាចត្រូវបានផ្គូផ្គងដោយស្វ័យប្រវត្តិទៅនឹងប្រូមីទីវនៃថ្នាក់ [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) ដែលស្របគ្នា តាមរយៈ [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild) ក្នុងរបៀបសង់ស្ថាបនា [Lynx](https://lynxjs.org/)។

## ប្រើ

ការបង្ហាញមកពី [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/web/examples/basic.js)៖

```js
import { $add, $attr, $b, $cls, $div, $on, $style, $txt } from '@webc.site/web'
import { clipWrite } from '@webc.site/web/clip.js'

const TEXT = 'https://webc.site'

// ភ្ជាប់របារស្ថានភាពដែលមានសកម្មភាពចុចដើម្បីចម្លង ហើយបង្ហាញមុខងារដោះចេញ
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

## ចំណុចប្រទាក់

### ការបង្កើតថ្នាំង

អនុគមន៍ខាងក្រោមបង្កើតធាតុស្លាកដែលត្រូវគ្នា ហើយកំណត់ `className` នៅពេលបញ្ជូន `cls` ដែលមិនមែនជាទិន្នន័យទទេ៖

- `$new(tag, cls)`៖ បង្កើតធាតុតាមឈ្មោះស្លាកណាមួយ
- `$div(cls)`、`$b(cls)`、`$span(cls)`、`$a(cls)`、`$img(cls)`៖ បង្កើតថ្នាំងសេម៉ង់ទិកដែលគេប្រើញឹកញាប់
- `$scroll(cls)`៖ បង្កើតធាតុធុងរំកិល
- `$root()`៖ ប្រគល់ត្រឡប់ `document.body`

### ប្រតិបត្តិការលើថ្នាំង

- `$txt(el, text)`៖ កំណត់ `textContent` ហើយប្រសិនបើបញ្ជូន `null` ឬ `undefined` នឹងកំណត់ជាខ្សែអក្សរទទេ
- `$cls(el, cls)`៖ ជំនួស `className` របស់ធាតុ
- `$attr(el, key, val)`：សរសេរតម្លៃលក្ខណៈសម្បត្តិ；បើ `val` ជា `true` នឹងសរសេរលក្ខណៈសម្បត្តិទទេ បើជា `false`、`null` ឬ `undefined` នឹងលុបលក្ខណៈសម្បត្តិនោះចេញ
- `$style(el, style_obj)`៖ គាំទ្រខ្សែស្ទ្រីងរចនាប័ទ្មបញ្ចូលផ្ទាល់ ឬរួមបញ្ចូលវត្ថុរចនាប័ទ្មដោយផ្ទាល់
- `$add(parent, ...child_li)`៖ បន្ថែមកូននូតជាច្រើនទៅចុងបញ្ជី
- $ins(parent, child, ref)៖ បញ្ចូលថ្នាំងកូននៅមុនថ្នាំង `ref` (បើលុប `ref` ចោល នឹងបន្ថែមទៅចុងបញ្ចប់)
- $rm(parent, child)៖ ដកចេញនូវកំពូលកូនដែលបានកំណត់ចេញពីកំពូលឪពុក

### ការស្តាប់ព្រឹត្តិការណ៍

- `$on(el, evt, fn)`៖ ភ្ជាប់ការស្តាប់ព្រឹត្តិការណ៍ និងទិញអនុគមន៍ដោះភ្ជាប់; ដើម្បីធានាការធ្វើឱ្យស្របគ្នាគ្រប់វេទិកា ឈ្មោះព្រឹត្តិការណ៍ `tap` ត្រូវបានផ្គូផ្គងដោយស្វ័យប្រវត្តិទៅ `click` នៅក្នុងកម្មវិធីរុករក
- `$esc(fn)`: ចាប់រកគ្រាប់ចុច `Escape` នៅព្រឹត្តិការណ៍ `keyup` របស់ `document.body`។ បើចំណុចផ្តោតបច្ចុប្បន្នស្ថិតនៅក្នុង `INPUT` ឬ `TEXTAREA` ធ្វើ blur មុន បើមិនមែន បញ្ចេញ `fn()` និងត្រឡប់អនុគមន៍ដកភ្ជាប់

### css និង cssLoad

នាំចូលពី `@webc.site/web/css.js` សម្រាប់សមាសភាពដេរ ការវាយកដាច់ដោយឡែក និងការនាំចូលតាម URL អនឡាញ ដើម្បីភ្ជាប់រចនាបថមិនឆ្លងគ្នាដោយស្វ័យប្រវែង៖

- `css(txt, root = document)`: ជៀសវាងការឆ្លងគ្នាតាមខ្លឹមសារអក្សរសម្រាប់ `root` អាទិភាពបញ្ចូលតាមរយៈ `CSSStyleSheet` និង `adoptedStyleSheets` បើមិនគាំទ្រ ធ្លាក់ចុះសរសេរចូល node `<style>`
- `cssLoad(url, doc = document)`: ជៀសវាងការឆ្លងគ្នាតាម URL ស្តង់ដារ បន្ថែម `<link rel="stylesheet">` ចូល `document.head`

### clipWrite

នាំចូលពី `@webc.site/web/clip.js` ហៅ `navigator.clipboard.writeText(text)` របស់ web browser ដើម្បីសរសេរអក្សរ។

### scrollBind

នាំចូលពី `@webc.site/web/scroll.js`៖

- `scrollBind(root, view, inner, bar, si, is_h = false)`: ភ្ជាប់ virtual scrollbar `bar` / slider `si` ដែលអាច hover រួចអូស នៅលើ `view` និង `inner` សមកាលទំហំដោយស្វ័យប្រវែងតាមរយៈ `ResizeObserver` និង microtask ត្រឡប់ tuple គ្រប់គ្រង `[sync, unmount]`។
