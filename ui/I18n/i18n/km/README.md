# ប៊ូតុងប្តូរភាសា និងបង្អួចបោះឆ្នោតជ្រើសរើសរុលវិច្ចរ

បញ្ចូលបញ្ជីភាសា `@i18n.site/lang` ដោយរួមបញ្ចូលជាមួយ `Box` និង `Scroll` ដើម្បីផ្តល់នូវបទពិសោធន៍ប្តូរភាសាដោយមិនចាំបាច់ផ្ទុំទំព័រឡើងវិញ។

## ឧទាហរណ៍ប្រើប្រាស់

```js
import { CODE } from '@i18n.site/lang/CODE.js'
import I18n, { i18nOpen } from './I18n/_.js'

const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## ការពិពណ៌នាអំពីអ៊ីនធឺហ្វេស៍

- ដោយធម្មតា នាំចេញ `I18n(dom, code_li, pop_dom, onPick)`៖ ភ្ជាប់ប៊ូតុងរូបតំណាងភាសា និងបង្ហាញ `unmount()`
- កំណត់ឈ្មោះនិងនាំចេញ `i18nOpen(pop_dom, code_li, onPick, onClose)`៖ បើកបង្ហាញបង្អួចជ្រើសរើសភាសាភ្លាមៗ
