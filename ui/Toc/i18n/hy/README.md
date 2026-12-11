# Հոդվածի բովանդակության ուղեցույցի նավիգացիա

`Menu`-ի և `scrollSpy`-ի համադրության վրա հիմնված աջ կողմում լողացող բովանդակության բաղադրիչը, որը աջակցում է հոդվածի կոնտեյներից `id` ունեցող վերնագրերի ինքնաբերաբար սկանավորման, սահքի հետ կապված ընդգծման և SSG ստատիկ բովանդակության ուղղակի հիդրատացման։

## Օգտագործման օրինակ

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'

// CSR ինքնաբերաբար սկանավորմամբ պատկերում
const [setSource, setTitle, unmount] = Toc(aside, 'Բովանդակություն', article_el)

// SSG ստատիկ հիդրատացում
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Պարամետրեր և արտածումներ

- Դեֆոլտ արտածումը՝ `Toc(dom, title, src, scroll_view = window, offset = 110)`։ `src`-ը աջակցում է կոնտեյների տարր կամ `[[label, id, level], ...]` և վերադարձնում է `[setSource, setTitle, unmount]`
- Անվանակոչված արտածումը՝ `tocHydrate(root, scroll_view = window, offset = 110)`։ Ստանձնում է ստատիկ պատկերման `.Menu.Toc` հանգույցները և կապում սահքի ընդգծումը, վերադարձնում է ապամոնտաժման ֆունկցիա։
