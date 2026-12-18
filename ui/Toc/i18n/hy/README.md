# Հոդվածի բովանդակության ուղեցույցի նավիգացիա

`Menu`-ի և `scrollSpy`-ի համադրության վրա հիմնված աջ կողմում լողացող բովանդակության բաղադրիչը, որը աջակցում է հոդվածի կոնտեյներից `id` ունեցող վերնագրերի ինքնաբերաբար սկանավորման, սահքի հետ կապված ընդգծման և SSG ստատիկ բովանդակության ուղղակի հիդրատացման։

## Օգտագործման օրինակ

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// CSR ինքնաբերաբար սկանավորմամբ պատկերում
const [setSource, setTitle, unmount] = Toc(aside, 'Բովանդակության ցանկ', spyScan(article_el))

// SSG ստատիկ հիդրատացում
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Պարամետրեր և արտածումներ

- Դեֆոլտային արտածում՝ `Toc(dom, title, src, scroll_view = window, offset = 110)`․ `src`-ը հաստատված է որպես `[[id, label, level, el?], ...]` զարգ, որը համապատասխանում է `spyScan`-ի ելքին և վերադարձնում է `[setSource, setTitle, unmount]`․ եթե պետք է սկանավորել կոնտեյները, նախ կանչել `spyScan(container)`-ը
- Անվանակոչված արտածումը՝ `tocHydrate(root, scroll_view = window, offset = 110)`։ Ստանձնում է ստատիկ պատկերման `.Menu.Toc` հանգույցները և կապում սահքի ընդգծումը, վերադարձնում է ապամոնտաժման ֆունկցիա։
