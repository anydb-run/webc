# ਸਕ੍ਰੋਲ ਐਂਕਰ ਹਾਈਲਾਈਟ ਟ੍ਰੈਕਿੰਗ

ਹਲਕਾ-ਫੁਲਕਾ ਸ਼ੁੱਧ JS ਸਕ੍ਰੋਲ ਲਿਸਨਰ, ਜੋ ਵਿਊਪੋਰਟ ਜਾਂ ਸਕ੍ਰੋਲ ਕੰਟੇਨਰ ਅੰਦਰ ਮੌਜੂਦਾ ਪੜ੍ਹਾਈ 'ਤੇ ਸਿਰਲੇਖ ਦਾ ਇੰਡੈਕਸ ਰੀਅਲ-ਟਾਈਮ ਵਿੱਚ ਗਿਣਦਾ ਹੈ, ਸਾਈਡਬਾਰ ਸੂਚੀ ਨੂੰ ਆਪ-ਹਾਈਲਾਈਟ ਕਰਦਾ ਹੈ; ਨਾਲ ਹੀ ਸਿਰਲੇਖ ਆਟੋ-ਸਕੈਨ ਟੂਲ `spyScan` ਵੀ ਪ੍ਰਦਾਨ ਕਰਦਾ ਹੈ।

## ਵਰਤੋਂ ਦੀ ਉਦਾਹਰਨ

```js
import scrollSpy, { spyScan } from './ui/scrollSpy/_.js'

const heading_li = spyScan(article_el),
  un = scrollSpy(
    heading_li.map(([, , , el]) => el),
    (idx) => setActive(idx)
  )
```

## ਪੈਰਾਮੀਟਰ ਅਤੇ ਐਕਸਪੋਰਟ

- ਡਿਫਾਲਟ ਤੌਰ ’ਤੇ `scrollSpy(target_li, onActive, scroll_view = window, offset = 110)` ਨੂੰ ਐਕਸਪੋਰਟ ਕਰਦਾ ਹੈ: `target_li` ਤੱਤਾਂ ਦੀ ਇੱਕ ਫਿਕਸਡ ਐਰੇ ਹੈ, `scroll_view` ਦੇ ਸਕ੍ਰੋਲ ਇਵੈਂਟ ਨੂੰ ਸੁਣਦਾ ਹੈ, ਜਦੋਂ ਮੈਚ ਹੋਣ ਵਾਲੇ ਤੱਤ ਦਾ ਇੰਡੈਕਸ ਬਦਲਦਾ ਹੈ ਤਾਂ `onActive(idx, el)` ਨੂੰ ਕਾਲਬੈਕ ਕਰਦਾ ਹੈ, ਅਤੇ ਕਲੀਨਅੱਪ ਫੰਕਸ਼ਨ `unmount()` ਵਾਪਸ ਕਰਦਾ ਹੈ
- ਨਾਮਿਤ ਐਕਸਪੋਰਟ `spyScan(container, sel = 'h2[id], h3[id]')`: ਕੰਟੇਨਰ ਅੰਦਰ `id` ਵਾਲੇ ਸਿਰਲੇਖ ਤੱਤਾਂ ਨੂੰ ਸਕੈਨ ਕਰਦਾ ਹੈ, `[[id, text, level, el], ...]` ਵਾਪਸ ਕਰਦਾ ਹੈ
