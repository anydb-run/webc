# CAPTCHA ជ្រើសរើសចុចពន្លឺរលើក

តាមលំដាប់ដែលបានបង្ហាញខាងលើ ចុចគំូរស៊ីម័យសាបចំនួនបីតាមដងនៅក្នុងអព្ភឡ័យហ្វឺម៉ែរដែលកំពុងធ្លាយ។ ការចុចលើលេខដែលបានសម្គាល់រួចអាចលុបមូលដ្ឋាននោះ និងការចុចបន្ទាប់ ចុចប៊ូតុងធ្វើឡើងវិញដើម្បីផ្លាស់ប្តូរសំណួរ។

ដំណើរការ `webc add Captcha` ដើម្បីដំឡើងកម្មវិធី ដោយផ្តល់សំណួរ និងលទ្ធផលផ្ទៀងផ្ទាត់តាមរយៈ callback។ ពេលប្រើ [hix](https://crates.io/crates/hix) ជា backend ដំណើរការ `webc add Captcha.hix` ដោយផ្ទាល់ មើល[ការបញ្ចូល CAPTCHA](https://webc.site/zh/ui/Captcha.hix)។

## ការបញ្ចូលតាមលំនាំដើម

បន្ទាប់ពីប្រើ [api](https://webc.site/zh/ui/api) ដើម្បី initialize សំណើទាំងមូលមួយ `Captcha.hix/default.js` នឹងយកសំណួរដោយស្វ័យប្រវត្តិ បើក [Box](https://webc.site/zh/ui/Box) ហើយព្យាយាមសំណើដើមម្តងទៀតដោយប្រើចម្លើយ។ ទំព័រមិនចាំបាច់បង្កើត popup ឬចុះបញ្ជី submit function ម្តងទៀតទេ។

## ការបញ្ចូលដាច់ដោយឡែក

ការយកសំណួរ និងការ submit ជាប្រតិបត្តិការចាំបាច់ ការផ្ទៀងផ្ទាត់នីមួយៗ initialize ឡើងវិញដោយឯករាជ្ជិក។

```js
import { init } from './ui/Captcha/_.js'

const [mount, open] = init(load, submit),
  passed = await open()
```

## តម្លៃត្រឡប់មកវិញសម្រាប់ការយកសំណួរ និងការផ្ទៀងផ្ទាត់

callback ទាំងពីរអាចត្រឡប់មកវិញជា array ដោយផ្ទាល់ ឬត្រឡប់មកវិញជា array ដូចគ្នាដោយ async បាន។ ថេរត្រូវបាន import ពី `./ui/Captcha/_.js`។

- `load(signal)` ត្រឡប់មកវិញមួយសំណួរ `[seed, round_li, width, height]`។ `seed` ជាអត្តសញ្ញាណសំណួរដែលដាក់ត្រឡប់មកវិញដូចដើមពេល submit ទំហំ width/height ប្រើភិកសែលដើម។
- ក្នុង `round_li` រ៉ោននីមួយៗជា `[kind, hint_li, image]`។ សម្រាប់ប្រភេទចុចជ្រើស `kind` គឺ `KIND_ICON` (លេខ 1)។ `hint_li` រៀបតាមលំដាប់ការចុចជា SVG Blob ចំនួនលើកចុចគឺ `hint_li.length`។ `image` ជា animated WebP Blob។
- `submit(seed, click_li, signal)` ទទួលកូអរដោនេដើមរួបរួមតាមរ៉ោន `[[x, y], ...]`។ ឆ្លងក្នុងត្រឡប់ `[PASS]`។ ចម្លើយខុសត្រឡប់ `[RETRY]` ពេលនោះកម្មវិធីអ៊ីងស្កែរនឹងហៅ `load` ម្តងទៀត បើត្រឡប់ `[RETRY, next]` នឹងបង្ហាញសំណួរបន្ទាប់ដោយផ្ទាល់។ `next` មានទម្រង់ត្រឡប់មកវិញដូច `load`។
- ពេលសំណើមានវិបត្តិ នឹង throw កំហុស កម្មវិធីដែលនៅតែ mount នឹងរាប់ថយក្រោយ 3 វិនាទីមុនយកសំណួរម្តងទៀត។ callback ទាំងពីរទទួល `AbortSignal` ពេល unmount នឹង abort សំណើបច្ចុប្បន្ន។

## ការ Mount និង Popup

- `mount(dom, onDone?, challenge?)` ត្រឡប់មកវិញ unmount function។ បន្ទាប់ពីឆ្លងក្នុង នឹងហៅ `onDone()`។
- `open(signal?, challenge?, dom?)` បើក popup ដែលបាន bind រួច ឆ្លងក្នុងត្រឡប់ `true` បិទឬ abort ត្រឡប់ `false`។ អាច pass ចូលសំណួរដែលមានរួច ហើយ popup container ដែលបានកំណត់។
- ពេល embed នៅក្នុង ប្រើ `const unmount = mount(dom, onDone)` ពេលចាកចេញពីទំព័រ ហៅ `unmount()`។
- បើត្រាត់តែ embed ក៏អាចប្រើ default export `Captcha(dom, load, submit, onDone?, challenge?)` បាន ដោយ pass ចូល load និង submit function តាមទីតាំងដូចគ្នា។
- ការ pass ចូល `challenge` ដែលបាន decode រួច អាច skip ការយកសំណួរដំបូងបាន។

## Demo តាមមូលដ្ឋាន

Demo ផ្ទុកឯកសារ static ពី directory `/captcha/` របស់វេបសាយ ហើយដំណើរការកូដ Rust ដែលចែករំលងជាមួយ server ក្នុង Web Worker។ ការរៀបចំ layout ការគូរ particle ការ encode វីដេអូ WebP និងការផ្ទៀងផ្ទាត់ចុចជ្រើស ធ្វើស្រេចនៅក្នុង browser មិនចាំបាច់ប្រើ business API ទេ។

Embed និង popup រក្សាសំណួរបច្ចុប្បន្នដាច់ដោយឡែកពីគ្នា។ Refresh ជំនួសសំណួរចាស់ ចម្លើយខុសឬដកហើយ បង្កើតសំណួរថ្មី។ បិទ popup ឬ unmount កម្មវិធី នឹង stop Worker ដែលត្រូវគ្នា។

ពេល update demo ដំណើរការ `./wasm.sh` និង `bun tests/wasm.js` នៅក្នុង directory `captcha_verify` រួច copy `captcha_verify.js` និង `captcha_verify_bg.wasm` ពី `npm/` មកទុកនៅ `public/captcha/` របស់វេបសាយនេះ។

ពេលប្រើជាផ្លូវការ server ជាអ្នកបង្កើតសំណួរ និងផ្ទៀងផ្ទាត់ចម្លើយ browser ប្រើវីដេអូដែលទទួលបានដោយផ្ទាល់។ កម្មវិធីគណនាត្រឹមតែកូអរដោនេដើមតាម region របស់រូបសំណួរ ការ scale ឬ wrap មិនរាប់ hint bar ជាទីតាំងចុចទេ។
