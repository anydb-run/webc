# Նուլ թարմացում ունեցող SSG էջերի փափուկ անցումներ և կղզիների կյանքի ցիկլ

Հիմնված `ui/link`-ի և Fetch + DOMParser-ի վրա՝ աստիճանական զնադվում PJAX շարժիչ (միայն Web կողմի

## Օգտագործման օրինակ

```js
import { PJAX_MAIN, PJAX_SWAP, pjaxHook, pjaxInit } from './ui/pjax/_.js'

pjaxInit([
  [PJAX_MAIN, 'main.SiteMain'],
  [PJAX_SWAP, (next_doc, url, path, hash) => syncHeader(next_doc)]
])

pjaxHook('doc', (main, url, path, hash) => mountDocIslands(main))
```

## Արտահանվող ինտերֆեյսներ և կարգավորման հաստատուններ

- `pjaxInit(conf_li)`․ `[[PJAX_XXX, val], ...]` ձևաչափով փոխանցում է կարգավորումը (`PJAX_MAIN`, `PJAX_SKIP`, `PJAX_SWAP`, `PJAX_DONE`, `PJAX_CACHE`) և վերադարձնում է `[go, unmount]`
- `pjaxHook(key, mountFn)`․ բազմաօրինական մուտքային Bundle-ների միջև այդեմպոտենտ կերպով գրանցում է մեկուսացված էջի կցման կոլբեք՝ `mountFn(main, url, path, hash) => unmount`
- `pjaxGo(url)`․ ծրագրային եղանակով գործարկում է կայքի ներսում առանց վերագրավման անցում
