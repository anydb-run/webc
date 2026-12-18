# ڕاوتەری زیادەکاری JSONی کلایەنت، پشتبەستوو بە پرۆتۆکۆلی تەنها ئارەزا

بەستەرە ناوخۆییەکانی هەمان سەرچاوە دەگرێتەوە و بە بارکردنی داتای تەنها ئارەزا، گواستنەوەی پەڕە بەبێ نوێکردنەوە جێبەجێ دەکات؛ هەروەها هەڵوەشاندنەوەی هاوکات، کاشی بیرگە، پێش‌بارکردنی هاورێژە، بیرخستنەوەی شوێنی سکڕۆڵ، گواستنەوەی ناو جێی 404 و هۆکی پێشکەوتنی بارکردن پشتگیری دەکات.

## نموونەی بەکارهێنان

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

## پارامەتەرەکان و دەرچوونەکان

- `routeInit(routeParse, pageLoad, viewLoad, viewSwap, opt = {})`：ڕاوتەر دەستپێک دەکات و `[go, curState, cacheClear, unmount]` دەگەڕێنێتەوە
- ڕێکخستنە هەڵبژاردەییەکان: `main`（کۆنتەینەری سەرەکی یان هەڵبژێرەر، بە شێوەی بنەڕەتی `main.SiteMain`）、`skip_li`（پێشگرەکان پشتگوێ بخە）、`cache`、`prefetch`、`onSwap`、`onDone`、`onErr`、`initUn`、`onStart`
- کۆدی دۆخ: `RT_OK`（`0`）、`RT_NOT_FOUND`（`1`）、`RT_NET_ERR`（`2`）
- پێوەری تۆماری ڕاوت: `R_LANG`（`0`）、`R_OUT`（`1`）、`R_HASH`（`2`）、`R_CANON`（`3`）
- پێوەری تۆماری گەڕاندنەوە: `RT_GO`（`0`）、`RT_CUR`（`1`）、`RT_CLEAR`（`2`）、`RT_UNMOUNT`（`3`）
