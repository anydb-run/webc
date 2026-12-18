# Զուտ զանգվածային արձանագրության վրա հիմնված հաճախորդային JSON-ի ինկրեմենտային երթուղիչ

Բլոկում է նույն ծագման կայքի ներքին հղումները և զուտ զանգվածային տվյալների բեռնման միջոցով իրականացնում է առանց թարմացման էջերի փոխանցումը։ Աջակցում է՝ համաժամանակյա չեղարկում, հիշողության կաշվածք, օձիքի նախաբեռնում, սահքի դիրքի պահժանկ, 404-ի դեպքում նույն տեղում փոխանցում և բեռնման ընթացքի հուշիչներ։

## Օգտագործման օրինակ

```js
const [go, curState, cacheClear, unmount] = routeInit(
  (pathname, hash) => ['zh', pathname.slice(1) || 'index', hash],
  async (lang, out, signal) => {
    const res = await fetch('/d/' + lang + '/' + out + '.json', { signal })
    if (res.status === 404) return [RT_NOT_FOUND, [5]]
    return [RT_OK, await res.json()]
  },
  async (page_li) => viewLoad(page_li[0]),
  (main_el, [tpl, mount], page_li) => mount(main_el, page_li),
  { main: 'main.SiteMain', prefetch: false }
)
```

## Պարամետրեր և արտահանումներ

- `routeInit(routeParse, pageLoad, viewLoad, viewSwap, opt = {})`․ նախաձեռնում է երթուղիչը և վերադարձնում է `[go, curState, cacheClear, unmount]`
- Ընտրովի կարգավորումներ՝ `main` (հիմնական կոնտեյներ կամ ընտրիչ, լռելյայն՝ `main.SiteMain`), `skip_li` (անտեսվող նախածանց), `cache`, `prefetch`, `onSwap`, `onDone`, `onErr`, `initUn`, `onStart`
- Դրության կոդեր՝ `RT_OK` (`0`), `RT_NOT_FOUND` (`1`), `RT_NET_ERR` (`2`)
- Երթուղման տուպլի ինդեքսներ՝ `R_LANG` (`0`), `R_OUT` (`1`), `R_HASH` (`2`), `R_CANON` (`3`)
- Վերադարձվող տուպլի ինդեքսներ՝ `RT_GO` (`0`), `RT_CUR` (`1`), `RT_CLEAR` (`2`), `RT_UNMOUNT` (`3`)
