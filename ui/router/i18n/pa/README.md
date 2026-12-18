# ਸ਼ੁੱਧ ਐਰੇ ਪ੍ਰੋਟੋਕੋਲ 'ਤੇ ਆਧਾਰਿਤ ਕਲਾਇੰਟ JSON ਇੰਕ੍ਰੀਮੈਂਟਲ ਰੂਟਰ

ਇੱਕੋ ਮੂਲ-ਡੋਮੇਨ ਵਾਲੀਆਂ ਸਾਈਟ-ਅੰਦਰੂਨੀ ਲਿੰਕਾਂ ਨੂੰ ਇੰਟਰਸੈਪਟ ਕਰਦਾ ਹੈ ਅਤੇ ਸ਼ੁੱਧ ਐਰੇ ਡਾਟਾ ਲੋਡ ਕਰਕੇ ਬਿਨਾਂ ਸਫ਼ਾ ਰਿਫ੍ਰੈਸ਼ ਕੀਤੇ ਪੰਨਾ ਬਦਲਦਾ ਹੈ। ਇਹ ਸਮਾਂਤਰ ਰੱਦੀਕਰਨ, ਮੈਮੋਰੀ ਕੈਸ਼, ਹੋਵਰ ਪ੍ਰੀਫੈਚ, ਸਕ੍ਰੋਲ ਸਥਿਤੀ ਯਾਦ ਰੱਖਣਾ, 404 ਮੌਕੇ 'ਤੇ ਸਵਿੱਚ ਅਤੇ ਲੋਡਿੰਗ ਪ੍ਰਗਤੀ ਹੁੱਕਾਂ ਦਾ ਸਮਰਥਨ ਕਰਦਾ ਹੈ।

## ਵਰਤੋਂ ਦਾ ਉਦਾਹਰਨ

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

## ਪੈਰਾਮੀਟਰ ਅਤੇ ਐਕਸਪੋਰਟ

- `routeInit(routeParse, pageLoad, viewLoad, viewSwap, opt = {})`：ਰੂਟਰ ਨੂੰ ਇਨੀਸ਼ੀਅਲਾਈਜ਼ ਕਰਦਾ ਹੈ ਅਤੇ `[go, curState, cacheClear, unmount]` ਵਾਪਸ ਕਰਦਾ ਹੈ
- ਵਿਕਲਪਿਕ ਕੌਨਫ਼ਿਗਰੇਸ਼ਨ：`main`（ਮੁੱਖ ਕੰਟੇਨਰ ਜਾਂ ਸਿਲੈਕਟਰ, ਡਿਫ਼ਾਲਟ `main.SiteMain`）、`skip_li`（ਪ੍ਰੀਫਿਕਸ ਸਕਿਪ ਕਰਨਾ）、`cache`、`prefetch`、`onSwap`、`onDone`、`onErr`、`initUn`、`onStart`
- ਸਟੇਟਸ ਕੋਡ：`RT_OK`（`0`）、`RT_NOT_FOUND`（`1`）、`RT_NET_ERR`（`2`）
- ਰੂਟਿੰਗ ਟੁਪਲ ਇੰਡੈਕਸ：`R_LANG`（`0`）、`R_OUT`（`1`）、`R_HASH`（`2`）、`R_CANON`（`3`）
- ਵਾਪਸੀ ਟੁਪਲ ਇੰਡੈਕਸ：`RT_GO`（`0`）、`RT_CUR`（`1`）、`RT_CLEAR`（`2`）、`RT_UNMOUNT`（`3`）
