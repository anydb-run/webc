# បណ្ណាល័យ DOM Primitives ដើមសាមញ្ញបំផុតសម្រាប់ Web

ឈុតឧបករណ៍សម្រាប់ប្រតិបត្តិការ DOM ដើមរបស់កម្មវិធីរុករក ការចងភ្ជាប់ព្រឹត្តិការណ៍ និងការសម្អាតបែប idempotent ដោយគ្មានការពឹងផ្អែកលើភាគីទីបី ជំនួសកូដ boilerplate ដែលសរសេរដោយដៃ និងឆបគ្នានឹងការធ្វើតេស្ត headless DOM។

## ឧទាហរណ៍ប្រើប្រាស់

```js
import { $add, $btn, $div, $on, $rm, $txt, $un } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'បញ្ជាក់')
$add(box, btn)
$add(dom, box)

const unmount = $un([$on(btn, 'tap', () => {})], () => $rm(dom, box))
```

## ចំណុចប្រទាក់ដែលនាំចេញ

- ការបង្កើតណូត៖ `$new(tag, cls)`、`$div(cls)`、`$b(cls)`、`$btn(cls)`（កំណត់ `type="button"` ដោយស្វ័យប្រវត្តិ）、`$span(cls)`、`$a(cls)`、`$img(cls)`、`$scroll(cls)`
- ការអាន និងសរសេរណូត៖ `$txt(el, text)`、`$cls(el, cls)`、`$toggle(el, cls, on)`、`$attr(el, key, val)`、`$get(el, key)`、`$has(el, cls)`、`$find(root, cls)`、`$style(el, obj)`
- ប្រតិបត្តិការលើរចនាសម្ព័ន្ធដើមឈើ៖ `$add(parent, ...children)`、`$ins(parent, child, ref)`、`$rm(parent, child)`、`$clear(el)`、`$root()`
- ព្រឹត្តិការណ៍ និងការសម្អាត៖ `$on(el, evt, fn, opt)`（គាំទ្រការផ្គូផ្គង `tap -> click` និងការស្តាប់ការរំកិលបែប passive）、`$hub(target, evt, fn)`（ផ្អែកលើ `WeakMap + Set` ដើម្បីចែករំលែក listener ដើមតែមួយតាមព្រឹត្តិការណ៍របស់គោលដៅ និងដោះការចងភ្ជាប់ដោយស្វ័យប្រវត្តិនៅពេលចំនួនរាប់ថយដល់សូន្យ）、`$esc(fn)`、`un = $un(un_li, onDone)`
