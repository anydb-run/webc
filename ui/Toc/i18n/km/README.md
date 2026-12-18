# ផ្លូវនាំសម្រាប់ផែនទីមាតិកាអត្ថបទ

សមាសភាគផែនទីមាតិកាអណ្តែតនៅខាងស្តាំ ដែលផ្អែកលើការរួមបញ្ចូលគ្នារវាង `Menu` និង `scrollSpy` គាំទ្រការស្កេនដោយស្វ័យប្រវត្តិនូវចំណងជើងដែលមាន `id` ពីកុងតឺន័រអត្ថបទ ការសម្គាល់ឱ្យលេចធ្លោតាមការរំកិល និងការធ្វើហៃដ្រាតដោយផ្ទាល់ចំពោះផែនទីមាតិកាស្ថិតស្ថេររបស់ SSG។

## ឧទាហរណ៍ប្រើប្រាស់

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// CSR ការស្កេន និងរ៉ឺនឌ័រដោយស្វ័យប្រវត្តិ
const [setSource, setTitle, unmount] = Toc(aside, 'មាតិកា', spyScan(article_el))

// SSG ការធ្វើហៃដ្រាតស្ថិតស្ថេរ
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## ប៉ារ៉ាម៉ែត្រ និងការនាំចេញ

- នាំចេញជាលំនាំ `Toc(dom, title, src, scroll_view = window, offset = 110)`៖ `src` ត្រូវបានកំណត់ជាអារេ `[[id, label, level, el?], ...]` ដែលស្របតាមលទ្ធផលរបស់ `spyScan` ហើយត្រឡប់វិញ `[setSource, setTitle, unmount]`៖បើចាំបាច់ស្កេនពីកុងតឺន័រ ត្រូវហៅ `spyScan(container)` ជាមុន
- នាំចេញតាមឈ្មោះ `tocHydrate(root, scroll_view = window, offset = 110)`៖ ទទួលបន្តកំណត់ត្រា `.Menu.Toc` ដែលត្រូវបានរ៉ឺនឌ័រជាស្ថិតស្ថេរ និងភ្ជាប់ការសម្គាល់ឱ្យលេចធ្លោតាមការរំកិល ហើយបង្ហាញត្រឡប់អនុគមន៍ដោះចេញ
