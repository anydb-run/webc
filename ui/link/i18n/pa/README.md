# ਸਾਈਟ-ਅੰਦਰ ਬਿਨਾਂ ਰਿਫ੍ਰੈਸ਼ ਰੁਕਾਵਟ ਅਤੇ ਬਾਹਰੀ ਲਿੰਕ ਨਵੀਂ ਵਿੰਡੋ ਵਿੱਚ ਖੋਲ੍ਹਣਾ

ਬ੍ਰਾਊਜ਼ਰ ਸਾਈਡ ਲਈ ਪਿਊਰ JS ਲਿੰਕ ਵੰਡ-ਸ਼੍ਰੇਣੀ ਅਤੇ ਕਲਿੱਕ ਰੁਕਾਵਟ ਟੂਲ, ਹਮ-ਸੋਤ HTML ਲਿੰਕ ਰਾਊਟ ਜਾਂ PJAX ਰਾਹੀਂ ਬਿਨਾਂ ਰਿਫ੍ਰੈਸ਼ ਸੰਭਾਲੇ ਜਾਂਦੇ ਹਨ, ਬਾਹਰੀ ਲਿੰਕ ਸਵੈ-ਚਾਲਕ ਨਵੀਂ ਵਿੰਡੋ ਵਿੱਚ ਖੁੱਲ੍ਹਦੇ ਹਨ (ਕੇਵਲ ਵੈੱਬ ਟਰਮੀਨਲ ਲਈ)।

## ਵਰਤੋਂ ਦੀ ਉਦਾਹਰਨ

```js
import { linkBind } from './ui/link/_.js'

const un_link = linkBind(document, (url, same_doc, hash) => {
  if (same_doc) return
  pjaxGo(url)
})
```

## ਬਾਹਰ ਕੱਢੇ ਗਏ ਇੰਟਰਫੇਸ

- `selfLink(a, e, skip_li)`：ਹਮ-ਸੋਤ HTML ਲਿੰਕ ਡਿਫਾਲਟ ਜੰਪ ਰੋਕ ਕੇ `[url, same_doc, hash]` ਵਾਪਸ ਕਰਦੇ ਹਨ (ਬਾਹਰੀ ਲਿੰਕ ਲਈ ਆਪ-ਚਾਲਕ `target="_blank"` ਅਤੇ `rel="noopener noreferrer"` ਪੂਰੇ ਕਰ ਕੇ `null` ਵਾਪਸ ਕਰਦੇ ਹਨ)
- `linkBind(root, onNav, skip_li)`：ਕੰਟੇਨਰ ਉੱਤੇ `click` ਈਵੈਂਟ ਪ੍ਰਾਕਸੀ ਕਰਦਾ ਹੈ, ਕਾਲਬੈਕ ਸਾਇਨੇਚਰ `(url, same_doc, hash, link)` ਹੈ, ਅਨਇੰਸਟਾਲ ਫੰਕਸ਼ਨ ਵਾਪਸ ਕਰਦਾ ਹੈ
- `DEFAULT_SKIP_LI`：ਡਿਫਾਲਟ ਸਕਿਪ ਸਟੈਟਿਕ ਰਿਸੋਰਸ ਪ੍ਰੀਫਿਕਸ ਸੂਚੀ (`/static/`、`/ls/`、`/font/` ਆਦਿ)
