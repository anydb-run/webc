# ការផ្លាស់ទីទំព័រ SSG ដោយគ្មានការផ្ទុកឡើងវិញ និងវដ្តជីវិតរបស់អ៊ីស្លាន់

ម៉ាស៊ីន PJAX ដែលបង្កើនប្រសិទ្ធភាពបន្តិចម្តងៗ ដោយផ្អែកលើ `ui/link` និង Fetch + DOMParser (សម្រាប់តែផ្នែក Web ប៉ុណ្ណោះ)៖ ទាញយក HTML គោលដៅដែលស្ថិតក្នុងដែនដូចគ្នាដោយស្វ័យប្រវត្តិ សមកាលកម្មរចនាប័ទ្មផ្នែកខាងលើ និងស្គ្រីបម៉ូឌុលតាមតម្រូវ បំបាត់អ៊ីស្លាន់ទំព័រចាស់ និងដំឡើងអ៊ីស្លាន់ទំព័រថ្មី។

## ឧទាហរណ៍ប្រើប្រាស់

```js
import { PJAX_MAIN, PJAX_SWAP, pjaxHook, pjaxInit } from './ui/pjax/_.js'

pjaxInit([
  [PJAX_MAIN, 'main.SiteMain'],
  [PJAX_SWAP, (next_doc, url, path, hash) => syncHeader(next_doc)]
])

pjaxHook('doc', (main, url, path, hash) => mountDocIslands(main))
```

## អ៊ីនធឺហ្វេសនាំចេញ និងថេរកំណត់

- `pjaxInit(conf_li)`៖ បញ្ជូនការកំណត់តាមរយៈ `[[PJAX_XXX, val], ...]` (`PJAX_MAIN`、`PJAX_SKIP`、`PJAX_SWAP`、`PJAX_DONE`、`PJAX_CACHE`) ហើយត្រឡប់ `[go, unmount]`
- `pjaxHook(key, mountFn)`៖ កំណត់ការហៅត្រឡប់ដំឡើងអ៊ីស្លាន់ទំព័រ `mountFn(main, url, path, hash) => unmount` ឱ្យមានលក្ខណៈអ៊ីដេម៉ូតេ ទូទាំង Bundle ដែលមានចំណុចចូលច្រើន
- `pjaxGo(url)`៖ បង្កើតការផ្លាស់ទីក្នុងគេហទំព័រដោយគ្មានការផ្ទុកឡើងវិញ តាមវិធីសរសេរកូដ
