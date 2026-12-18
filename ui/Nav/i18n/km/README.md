# របារនាំផ្លូវថ្លា អណ្តែត ស្តីកខាងលើ

របារនាំផ្លូវដែលមានស្លតពីរខាង ថ្លា និងគ្មានស៊ុម ចែករំលែកថូខឹនប្លង់ `Lg` គឺ `--w-max` និង `--pad-x` ដើម្បីតម្រឹមឆ្វេង-ស្តាំជាមួយមាតិកាខាងក្រោម គាំទ្រការបង្រួមដោយស្វ័យប្រវត្តិនៅពេលកុងតឺន័ររមូររមូរចុះក្រោម និងលេចឡើងលើផ្ទៃនៅពេលរមូរឡើងលើ ព្រមទាំងនាំចេញ `[onNav, navEmit]` ដែលផ្អែកលើ `rx.hook(true)` សម្រាប់ឱ្យទូទាំងទំព័រតភ្ជាប់ជាមួយស្ថានភាពខាងក្រៅដូចជា `--nav-top`។

## ឧទាហរណ៍ការប្រើប្រាស់

```js
import Nav, { navBind, navEmit, onNav } from './ui/Nav/_.js'

const [left, right, unmount] = Nav(scroll_inner, scroll_view)
navBind(header_el, window, navEmit)
const un_sync = onNav((hide) => document.documentElement.classList.toggle('NavHide', hide))
```

## ប៉ារ៉ាម៉ែត្រ និងការនាំចេញ

- ការនាំចេញលំនាំដើម `Nav(dom, scroll_view, onState)`៖ ភ្ជាប់ស្លតឆ្វេង-ស្តាំ និងការស្តាប់តាមដានការបង្ហាញ/លាក់តាមការរមូរ ហើយត្រឡប់ `[left, right, unmount]`
- ការនាំចេញតាមឈ្មោះ `navBind(root, scroll_view, onState)`、`onNav(fn)`、`navEmit(hide, floated)`៖ ភ្ជាប់ថ្នាំងនាំផ្លូវដែលមានស្រាប់ និងចែករំលែកការជូនដំណឹងអំពីស្ថានភាពបង្ហាញ/លាក់
