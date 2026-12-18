# ساپ ماسسىۋا پروتوكولىغا ئاساسلانغان خېرىدار تەرەپتىكى JSON ئۆزگەرمە يول ئايرىغۇچي

ئوخشاش مەنبەلىك تور بېكىت ئىچىدىكى ئۇلانمىلارنى بۆگەپ، ساپ ماسسىۋا سانلىق مەلۇمات يۈكلەش ئارقىلىق بەت يېڭىلىماي بەت ئالماشتۇرۇشنى ئەمەلگە ئاشۇرىدۇ؛ بىرلىكتە ھەرىكەتنى بىكار قىلىش، خاتىرە ساقلىغۇچ، سىيرىپ تۇرغاندا ئالدىن يۈكلەش، سىيرىش ئورنىنى ئەستە ساقلاش، 404 خاتالىقتا شۇ يەردە ئالماشتۇرۇش ۋە يۈكلەش جەريانى دولقۇنىنى قوللايدۇ.

## ئىشلىتىش مىسالى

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

## پارامېتىرلار ۋە سىرتقا چىقىرىش

- `routeInit(routeParse, pageLoad, viewLoad, viewSwap, opt = {})`：يول ئايرىغۇچىنى دەسلەپلەشتۈرۈپ، `[go, curState, cacheClear, unmount]` نى قايتۇرىدۇ
- تاللاشلىق تەڭشەكلەر: `main`（ئاساسىي قاپ ياكى تاللىغۇچ، كۆڭۈلدىكى قىممىتى `main.SiteMain`）、`skip_li`（ئالدىقى قوشۇمچىنى تاشلىۋېتىش）、`cache`、`prefetch`、`onSwap`、`onDone`、`onErr`、`initUn`、`onStart`
- ھالەت كودلىرى: `RT_OK`（`0`）、`RT_NOT_FOUND`（`1`）、`RT_NET_ERR`（`2`）
- يول ماسسىۋىسىنىڭ ئىندېكسلىرى: `R_LANG`（`0`）、`R_OUT`（`1`）、`R_HASH`（`2`）、`R_CANON`（`3`）
- قايتۇرۇلغان ماسسىۋىسىنىڭ ئىندېكسلىرى: `RT_GO`（`0`）、`RT_CUR`（`1`）、`RT_CLEAR`（`2`）、`RT_UNMOUNT`（`3`）
