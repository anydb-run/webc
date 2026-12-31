# ਕਲਾਇੰਟ ਰੂਟਿੰਗ ਅਤੇ ਪੰਨਾ ਬਦਲਾਈ

ਚਾਰ ਲਾਜ਼ਮੀ ਫੰਕਸ਼ਨਾਂ ਨਾਲ ਰੂਟਿੰਗ ਸ਼ੁਰੂ ਕਰੋ। ਵਿਕਲਪਿਕ ਵਿਹਾਰ ਕੌਂਫਿਗਰ ਕਰਨ ਤੋਂ ਬਾਅਦ, ਮੁੱਖ ਕੰਟੇਨਰ ਨੂੰ ਬਾਈਂਡ ਕਰਨ ਅਤੇ ਸਾਈਟ-ਅੰਦਰੂਨੀ ਲਿੰਕਾਂ ਨੂੰ ਇੰਟਰਸੈਪਟ ਕਰਨਾ ਸ਼ੁਰੂ ਕਰਨ ਲਈ `mount(main)` ਕਾਲ ਕਰੋ।

```js
import { init } from './ui/router/_.js'

const router = init(routeParse, pageLoad, viewLoad, viewSwap)
  .setPrefetch(false)
  .setOnError((url, err) => console.error(url, err)),
  main = document.querySelector('main.SiteMain'),
  [go, curState, cacheClear, unmount] = router.mount(main)
```

## ਚਾਰ ਲਾਜ਼ਮੀ ਫੰਕਸ਼ਨ

- `routeParse(pathname, hash)` `[lang, out, hash, canonicalPath?]` ਵਾਪਸ ਕਰਦਾ ਹੈ, ਜੋ ਕ੍ਰਮਵਾਰ ਭਾਸ਼ਾ, ਪੰਨਾ ਪਛਾਣ, ਐਂਕਰ ਅਤੇ ਕੈਨੋਨਿਕਲ ਪਾਥ ਹਨ।
- `pageLoad(lang, out, signal)` ਪੰਨੇ ਦਾ ਡਾਟਾ ਪ੍ਰਾਪਤ ਕਰਦਾ ਹੈ ਅਤੇ `[RT_OK, page_li, side_li?]` ਵਾਪਸ ਕਰਦਾ ਹੈ। ਪੰਨਾ ਨਾ ਮਿਲਣ 'ਤੇ `[RT_NOT_FOUND, page_li]` ਅਤੇ ਨੈੱਟਵਰਕ ਫੇਲ੍ਹ ਹੋਣ 'ਤੇ `[RT_NET_ERR, err]` ਵਾਪਸ ਕਰਦਾ ਹੈ।
- `viewLoad(page_li, is_nf, signal)` ਵਿਊ ਮੋਡਿਊਲ ਲੋਡ ਕਰਦਾ ਹੈ, ਜਿੱਥੇ `is_nf` ਦਰਸਾਉਂਦਾ ਹੈ ਕਿ ਇਹ 404 ਪੰਨਾ ਹੈ ਜਾਂ ਨਹੀਂ।
- `viewSwap(main, view, page_li, side_li, route_li, is_nf)` ਵਿਊ ਨੂੰ ਮਾਊਂਟ ਕਰਦਾ ਹੈ ਅਤੇ ਮੌਜੂਦਾ ਪੰਨੇ ਦੇ ਅਨਮਾਊਂਟ ਫੰਕਸ਼ਨ ਵਾਪਸ ਕਰ ਸਕਦਾ ਹੈ।

## ਵਿਕਲਪਿਕ ਵਿਹਾਰ

- `setKeepScroll(['ui/index'])` ਪੰਨਾ ਪਛਾਣ ਦੇ ਆਧਾਰ 'ਤੇ ਉਹ ਸੂਚੀ ਨਿਰਧਾਰਤ ਕਰਦਾ ਹੈ ਜਿਨ੍ਹਾਂ ਲਈ ਸਕ੍ਰੋਲ ਪੋਜ਼ੀਸ਼ਨ ਯਾਦ ਰੱਖਣੀ ਹੈ। ਪੰਨੇ ਤੋਂ ਜਾਣ 'ਤੇ ਪਾਥ ਅਤੇ ਕਵੇਰੀ ਪੈਰਾਮੀਟਰਾਂ ਅਨੁਸਾਰ ਪੋਜ਼ੀਸ਼ਨ ਸੇਵ ਕੀਤੀ ਜਾਂਦੀ ਹੈ; ਆਮ ਲਿੰਕ ਨਾਲ ਵਾਪਸ ਆਉਣ 'ਤੇ ਵਿਊ ਮਾਊਂਟ ਹੁੰਦੇ ਹੀ ਤੁਰੰਤ ਮੁੜ ਬਹਾਲ ਕੀਤੀ ਜਾਂਦੀ ਹੈ। ਐਂਕਰ ਵਾਲੇ ਲਿੰਕ ਪਹਿਲਾਂ ਨਿਸ਼ਾਨੇ ਉੱਤੇ ਜਾਂਦੇ ਹਨ, ਬ੍ਰਾਊਜ਼ਰ ਦੇ ਅੱਗੇ-ਪਿੱਛੇ ਜਾਣ 'ਤੇ ਆਪਣੀ ਪੁਰਾਣੀ ਪੋਜ਼ੀਸ਼ਨ ਮੁੜ ਬਹਾਲ ਹੁੰਦੀ ਹੈ।
- `setSkip(prefix_li)` ਸਕਿੱਪ ਕਰਨ ਲਈ ਪਾਥ ਪ੍ਰੀਫਿਕਸ ਸੈੱਟ ਕਰਦਾ ਹੈ। `setHashRoute(true)` ਆਫ਼ਲਾਈਨ ਐਂਕਰ ਰੂਟਿੰਗ ਲਈ ਵਰਤਿਆ ਜਾਂਦਾ ਹੈ। `setCache(false)` ਅਤੇ `setPrefetch(false)` ਕ੍ਰਮਵਾਰ ਪੰਨਾ ਕੈਸ਼ ਅਤੇ ਹੋਵਰ ਪ੍ਰੀਫੈੱਚ ਬੰਦ ਕਰਦੇ ਹਨ।
- `setOnStart(fn)` ਰਿਕਵੈਸ਼ਨ ਤੋਂ ਪਹਿਲਾਂ `fn(url)` ਚਲਾਉਂਦਾ ਹੈ, ਜੋ ਲੋਡ ਬੰਦ ਕਰਨ ਦਾ ਸੰਕੇਤ ਦੇਣ ਵਾਲਾ ਫੰਕਸ਼ਨ ਵਾਪਸ ਕਰ ਸਕਦਾ ਹੈ। `setInitialCleanup(fn)` ਸ਼ੁਰੂਆਤੀ ਪੰਨੇ ਲਈ ਅਨਮਾਊਂਟ ਲਾਜਿਕ ਪ੍ਰਦਾਨ ਕਰਦਾ ਹੈ।
- `setOnSwap(fn)` ਵਿਊ ਬਦਲੇ ਜਾਣ ਤੋਂ ਪਹਿਲਾਂ `fn(page_li, side_li, route_li, is_nf, signal)` ਚਲਾਉਂਦਾ ਹੈ। `setOnDone(fn)` ਪੂਰਾ ਹੋਣ 'ਤੇ `fn(url, canonicalPath, hash, is_nf)` ਚਲਾਉਂਦਾ ਹੈ। `setOnError(fn)` `fn(url, err)` ਪ੍ਰਾਪਤ ਕਰਦਾ ਹੈ।

## ਪੰਨਾ ਕਾਰਵਾਈਆਂ

`go(url, force?)` ਨੈਵਿਗੇਸ਼ਨ ਸ਼ੁਰੂ ਕਰਦਾ ਹੈ, `curState()` ਮੌਜੂਦਾ ਸਥਿਤੀ ਪੜ੍ਹਦਾ ਹੈ, ਅਤੇ `cacheClear()` ਕੈਸ਼ ਸਾਫ਼ ਕਰਦਾ ਹੈ। ਐਪ ਤੋਂ ਜਾਣ 'ਤੇ `unmount()` ਕਾਲ ਕਰੋ, ਜੋ ਚੱਲ ਰਹੀਆਂ ਰਿਕਵੈਸ਼ਨਾਂ ਨੂੰ ਰੋਕਦਾ ਹੈ, ਲਿਸ਼ਨਰ ਹਟਾਉਂਦਾ ਹੈ ਅਤੇ ਮੌਜੂਦਾ ਪੰਨਾ ਅਨਮਾਊਂਟ ਕਰਦਾ ਹੈ।
