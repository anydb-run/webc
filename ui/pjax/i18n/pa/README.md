# ਬਿਨਾਂ ਰਿਫ੍ਰੈਸ਼ SSG ਪੰਨਿਆਂ ਦਾ ਸੌਫਟ ਜੰਪ ਅਤੇ ਆਈਲੈਂਡ ਲਾਈਫ-ਸਿੱਕਲ

`ui/link` ਅਤੇ Fetch + DOMParser ’ਤੇ ਆਧਾਰਿਤ ਪ੍ਰਗਤੀਸ਼ੀਲ ਵਾਧਾ PJAX ਇੰਜਣ (ਕੇਵਲ Web ਪਾਸੇ ਲਈ): ਉਸੇ ਮੂਲ ਵਾਲੇ ਟਾਰਗੇਟ HTML ਨੂੰ ਆਪਣੇ ਆਪ ਖਿੱਚਦਾ ਹੈ, ਹੈੱਡਰ ਸਟਾਈਲਾਂ ਅਤੇ ਲੋੜ ਅਨੁਸਾਰ ਮੋਡੀਊਲ ਸਕ੍ਰਿਪਟਾਂ ਨੂੰ ਸਮਕਾਲੀ ਕਰਦਾ ਹੈ, ਪੁਰਾਣੇ ਪੰਜੇ ਆਈਲੈਂਡ ਨੂੰ ਅਨਮਾਊਂਟ ਕਰਦਾ ਹੈ ਅਤੇ ਨਵੇਂ ਪੰਜੇ ਆਈਲੈਂਡ ਨੂੰ ਮਾਊਂਟ ਕਰਦਾ ਹੈ।

## ਵਰਤੋਂ ਦੀ ਉਦਾਹਰਨ

```js
import { PJAX_MAIN, PJAX_SWAP, pjaxHook, pjaxInit } from './ui/pjax/_.js'

pjaxInit([
  [PJAX_MAIN, 'main.SiteMain'],
  [PJAX_SWAP, (next_doc, url, path, hash) => syncHeader(next_doc)]
])

pjaxHook('doc', (main, url, path, hash) => mountDocIslands(main))
```

## ਨਿਰਯਾਤਿਕ ਇੰਟਰਫੇਸ ਅਤੇ ਕਾਨਫਿਗਰੇਸ਼ਨ ਸਥਿਰਾਂਕ

- `pjaxInit(conf_li)`: `[[PJAX_XXX, val], ...]` ਫਾਰਮੈਟ ਵਿੱਚ ਕਾਨਫਿਗਰੇਸ਼ਨ ਪਾਸ ਕਰੋ (`PJAX_MAIN`、`PJAX_SKIP`、`PJAX_SWAP`、`PJAX_DONE`、`PJAX_CACHE`), ਵਾਪਸ `[go, unmount]` ਦਿੰਦਾ ਹੈ
- `pjaxHook(key, mountFn)`: ਕਈ ਐਂਟਰੀ ਵਾਲੇ Bundle ਵਿੱਚ ਪੰਜੇ ਆਈਲੈਂਡ ਮਾਊਂਟ ਕਾਲਬੈਕ `mountFn(main, url, path, hash) => unmount` ਨੂੰ ਆਈਡੀਂਪੋਟੈਂਟ ਰਜਿਸਟਰ ਕਰਦਾ ਹੈ
- `pjaxGo(url)`: ਪ੍ਰੋਗਰਾਮੈਟਿਕ ਢੰਗ ਨਾਲ ਸਾਈਟ ਅੰਦਰ ਬਿਨਾਂ ਰਿਫ੍ਰੈਸ਼ ਜੰਪ ਟ੍ਰਿੱਗਰ ਕਰਦਾ ਹੈ
