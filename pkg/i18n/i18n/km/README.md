# @webc.site/i18n

ក្រុមគ្រប់គ្រង state ពហុភាសា និង on-demand loader សម្រី សម្រាប់ Web និង [Lynx](https://lynxjs.org/)។

តាមរយៈ `globalThis[Symbol.for('webc:i18n')]` ចែករំលែក state bus ពេលវេលាជាក់ស្តែង ធានាឱ្យម៉ូឌុលដែលបាន import ឬ ឧបករណ៍ផ្តល់ម៉ូឌុលដែល hybrid load ច្រើន អាច ប្តូរភាសាពេលវេលាជាក់ស្តែង ក្នុង tab បច្ចុប្បន្ន ហើយអាច sync ទៅ tab ដទៃដែល same origin តាមរយៈ `BroadcastChannel`។

## ការប្រើប្រាស់

ការបង្ហាញមកពី [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/i18n/examples/basic.js)៖

```js
import {
  LANG,
  i18nReg,
  i18nReset,
  langConf,
  langSet,
  onLang
} from '@webc.site/i18n'

const PACKS = {
    zh: [['សូមស្វាគមន៍ ប្រើប្រាស់', ['សួស្តី，', 0]]],
    en: [['Welcome', ['Hello, ', 0]]]
  },
  tick = () => new Promise((done) => setTimeout(done, 0))

// កំណត់ភាសាដែលគាំទ្រ ភាសាដើម និង on-demand language pack loader
langConf({
  lang_li: ['zh', 'en'],
  lang: 'zh',
  prod_load: async (code) => PACKS[code]
})

const unWatch = onLang((code) => console.log('lang:', code)),
  unComp = i18nReg(0, ([title, greet]) => {
    console.log(LANG, '->', title, '|', greet('WebC'))
  })

await tick()
// បន្ទាប់ពីប្តូរភាសា រង្វាស់ language pack ដើម ហើយ ប្រើ callback ម៉ូឌុលដែលសកម្មម្តងទៀត
langSet('en')
await tick()

unComp()
unWatch()
i18nReset()
```

## API

### អថេរ state

- `LANG`៖ ចម្លើយនាំចេញ read-only កូដភាសាដែលមានប្រសិទ្ធភាពបច្ចុប្បន្ន
- `LANG_LI`៖ ចម្លើយនាំចេញ read-only បញ្ជីភាសាដែលអាចប្រើបានទាំងអស់ក្នុងកំណត់

### langConf

`langConf(opts)` ចាប់ផ្តើម ឬ ធ្វើបច្ចុប្បន្នភាព runtime កំណត់ យក វត្ថុដែលមានឈ្មោះកំណត់៖

- `lang_li`៖ array កូដភាសាដែលអាចប្រើបាន
- `lang`៖ ភាសាដើមដែលបានកំណត់ដោយចាំបាច់ បើបន្តិស្រព អាចអាន `localStorage.L` បន្ទាប់មក `lang_li[0]` ឬ ត្រឡប់ទៅ `'zh'`
- `from_lang`៖ កូដភាសាដើមដែលត្រឡប់
- `lang_map`៖ វត្ថុ map ពីកូដភាសាទៅ address ខ្លួនភាសា production
- `base`៖ prefix ផ្លូវដែលប៉ុន្មាន ខ្លួនភាសា production ដើម `'/'`
- `dev_base`៖ prefix ផ្លូវដែលប៉ុន្មាន រង្វាស់ម៉ូឌុល ក្នុងរបៀប development ដើម `'/_i18n/'`
- `prod_load` / `dev_load`៖ on-demand loader ឌីស្គូសដែលបានកំណត់ ឆ្លើយតប ដើម្បី cross-thread bridge ឬ ត្រួតពិនិត្យ memory

### langSet

`langSet(code)` ប្តូរភាសាបច្ចុប្បន្ន ធ្វើបច្ចុប្បន្នភាព local storage និង sync ទៅ tab ដទៃដែល same origin តាមរយៈ `BroadcastChannel('webc:lang')` បន្ទាប់មក ជំនួស subscribers ទាំងអស់។

### onLang

`onLang(fn)` ចុះឈ្មោះ global language change callback បើ `LANG` បានចាប់ផ្តើម វាប្រើម្តង ហើយ ត្រឡប់ unbind function។

### $i18n

ម៉ូឌុល placeholder សម្រាប់កាលបរិច្ឆេទ compile។ បើមិនបានកែតាម [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile) ហើយ ប្រើ ដោយផ្ទាល់ ក្នុងកាលបរិច្ឆេទ runtime វាប្រើ exception ចេញ។

### API runtime សម្រាប់ ផលប្រមាណ compile

ម៉ូឌុលខាងក្រោម ត្រូវបាន បង្កើត ហើយ ប្រើ ដោយ ដំណើរការ ដោយ compile plugin ឬ standalone component bundler៖

- `i18nComp(meta_url, from_lang, lang_li, base_rel, apply)`៖ ការភ្ជាប់ on-demand loading self-contained សម្រាប់ ម៉ូឌុល ដែលបាន export ឯករាជ្យ និង ម៉ូឌុល តាម URL online បើមិន បាន ប្រើ `langConf` ដោយ ច្បាស់ វា ត្រឡប់ ពី `localStorage.L` បន្ទាប់មក `navigator.language` និង `from_lang` ដើម្បី កំណត់ ភាសាដើម រង្វាស់ និង cache ខ្លួនភាសា តាម `new URL(base_rel + lang + '.js', meta_url)`
- `i18nReg(comp_id, apply)`៖ ភ្ជាប់ comp_id ក្នុងរបៀប production ម៉ូឌុលពេញ បន្ទាប់ពី រង្វាស់ ម៉ូឌុលពេញ ប្រើ `bundle_li[comp_id]` ដើម្បី ប្រើ `apply` មាន request sequence ឆ្លើយតប ការពារ concurrent out-of-order overwrite
- `i18nDev(comp_key, apply)`៖ ក្នុងរបៀប development រង្វាស់ ពាក្យ ម៉ូឌុល តាម `comp_key` និង ចុះឈ្មោះ version refresh hook
- `i18nDevDrop(comp_key)`៖ ក្នុងរបៀប development បង្កើន លេខ ម៉ូឌុល បំបាត់ cache ម៉ូឌុលនេះ និង រង្វាស់ ពាក្យ បច្ចុប្បន្ន ម្តងទៀត
- `devUrl(comp_key, code)`៖ គណនា URL សេរី development ដែលមាន cache-busting param `?v=`
- `i18nApply(code, bundle_li)`៖ Lynx main thread ទទួល ទិន្នន័យ ពី background បន្ទាប់មក ចាក់ production cache និង ប្រើ ភាសា
- `i18nReset()`៖ កំណត់ឡើងវិញ runtime cache បិទ `BroadcastChannel` និង បំបាត់ subscribers និង កំណត់ សម្រាប់ ប្រើ ក្នុង unit test ឯករាជ្យ

### tplBind

ចម្លើង ពី `@webc.site/i18n/tpl.js`៖

- `tplBind(entry_li)`៖ ភ្ជាប់ Lynx compact fragment array (លេខ ធម្មតា បង្ហាញ index ប៉ារ៉ាម៉ែតដើម interpolation  array ធាតុតែមួយ `[idx]` បង្ហាញ HTML-escaped interpolation) ជា string ដែលអាចប្រើបាន ឬ closure function។
