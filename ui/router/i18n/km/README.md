# ការកំណត់ផ្លូវអតិថិជន និងការប្ដូរទំព័រ

ចាប់ផ្ដើមការកំណត់ផ្លូវដោយអនុគមន៍ចាំបាច់ចំនួនបួន។ បន្ទាប់ពីកំណត់ប្រតិបត្តិកម្មជម្រើសរួច ហៅ `mount(main)` ដើម្បីភ្ជាប់កុងតឺន័រចម្បង និងចាប់ផ្ដើមរារាំងតំណភ្ជាប់ក្នុងគេហទំព័រ។

```js
import { init } from './ui/router/_.js'

const router = init(routeParse, pageLoad, viewLoad, viewSwap)
  .setPrefetch(false)
  .setOnError((url, err) => console.error(url, err)),
  main = document.querySelector('main.SiteMain'),
  [go, curState, cacheClear, unmount] = router.mount(main)
```

## អនុគមន៍ចាំបាច់ចំនួនបួន

- `routeParse(pathname, hash)` បង្ហាញ `[lang, out, hash, canonicalPath?]` ដែលជា ភាសា អត្តសញ្ញាណទំព័រ ចំណុចយោង និងផ្លូវស្តង់ដារ រៀងៗខ្លួន។
- `pageLoad(lang, out, signal)` ទាញយកទិន្នន័យទំព័រ បង្ហាញ `[RT_OK, page_li, side_li?]`។ បើរកមិនឃើញទំព័រ បង្ហាញ `[RT_NOT_FOUND, page_li]` បើបណ្ដាញបរាជ័យ បង្ហាញ `[RT_NET_ERR, err]`។
- `viewLoad(page_li, is_nf, signal)` ផ្ទុកម៉ូឌុលមើល ដែល `is_nf` បង្ហាញថាតើជាទំព័រ 404 ឬអត់។
- `viewSwap(main, view, page_li, side_li, route_li, is_nf)` ដំឡើងម៉ូឌុលមើល អាចបង្ហាញអនុគមន៍ដោះសម្រាប់ទំព័រនេះ។

## ប្រតិបត្តិកម្មជម្រើស

- `setKeepScroll(['ui/index'])` កំណត់បញ្ជីដែលត្រូវរក្សាទីតាំងរមូរ តាមអត្តសញ្ញាណទំព័រ។ នៅពេលចាកចេញ រក្សាទុកទីតាំងតាមផ្លូវ និងប៉ារ៉ាម៉ែត្រស្វែងរក ហើយពេលតំណភ្ជាប់ធម្មតាត្រឡប់មកវិញ ស្ដារទីតាំងភ្លាមៗបន្ទាប់ពីដំឡើងម៉ូឌុលមើល។ តំណភ្ជាប់ដែលមានចំណុចយោងមានអាទិភាពក្នុងការកំណត់ទៅកាន់គោលដៅ ខណៈដែលការបន្តទៅមុខ និងថយក្រោយរបស់កម្មវិធីរុករកនៅតែស្ដារទីតាំងពេលចាកចេញឡើងវិញ។
- `setSkip(prefix_li)` កំណត់បុរេផ្លូវដែលត្រូវលុបចោល។ `setHashRoute(true)` ប្រើសម្រាប់ការកំណត់ផ្លូវតាមចំណុចយោងក្រៅបណ្ដាញ។ `setCache(false)` និង `setPrefetch(false)` បិទការស្តុកទុកទំព័រ និងការទាញយកជាមុនពេលលើកទ្រនិច រៀងៗខ្លួន។
- `setOnStart(fn)` ដំណើរការ `fn(url)` មុនពេលស្នើសុំ អាចបង្ហាញអនុគមន៍បញ្ឈប់ការផ្ទុក។ `setInitialCleanup(fn)` ផ្ដល់តក្កវិជ្ជាដោះសម្រាប់ទំព័រដំបូង។
- `setOnSwap(fn)` ដំណើរការ `fn(page_li, side_li, route_li, is_nf, signal)` មុនពេលប្ដូរម៉ូឌុលមើល។ `setOnDone(fn)` ដំណើរការ `fn(url, canonicalPath, hash, is_nf)` បន្ទាប់ពីបញ្ចប់។ `setOnError(fn)` ទទួល `fn(url, err)`។

## ប្រតិបត្តិកម្មលើទំព័រ

`go(url, force?)` ចាប់ផ្ដើមការរុករក ខណៈ `curState()` អានទីតាំងបច្ចុប្បន្ន និង `cacheClear()` លុបកាសឱ្យស្អាត។ នៅពេលចាកចេញពីកម្មវិធី ហៅ `unmount()` ដើម្បីបញ្ឈប់សំណើដែលកំពុងដំណើរការ ដកការស្ដាប់ និងដោះទំព័របច្ចុប្បន្ន។
