# ਲੇਖ ਸੰਕੇਤਨ-ਸੂਚੀ ਨੈਵੀਗੇਸ਼ਨ

`Menu` ਅਤੇ `scrollSpy` ਦੇ ਸੰਯੋਜਨ ਨਾਲ ਬਣਿਆ ਸੱਜੇ ਪਾਸੇ ਦਾ ਫਲੋਟਿੰਗ ਆਊਟਲਾਈਨ ਕੰਪੋਨੈਂਟ, ਜੋ ਲੇਖ ਕੰਟੇਨਰ ਵਿੱਚੋਂ `id` ਵਾਲੇ ਸਿਰਲੇਖਾਂ ਨੂੰ ਆਪ-ਸਕੈਨ ਕਰਨ, ਸਕ੍ਰੋਲ-ਜੋੜੀ ਹਾਈਲਾਈਟਿੰਗ, ਅਤੇ SSG ਸਟੈਟਿਕ ਸੰਕੇਤਨ-ਸੂਚੀ ਦੀ ਸਿੱਧੀ ਹਾਈਡ੍ਰੇਸ਼ਨ ਦਾ ਸਮਰਥਨ ਕਰਦਾ ਹੈ।

## ਵਰਤੋਂ ਦੇ ਉਦਾਹਰਨ

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// CSR ਆਪ-ਸਕੈਨ ਰੈਂਡਰਿੰਗ
const [setSource, setTitle, unmount] = Toc(aside, 'ਸੂਚੀ-ਪੱਤਰ', spyScan(article_el))

// SSG ਸਟੈਟਿਕ ਹਾਈਡ੍ਰੇਸ਼ਨ
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## ਪੈਰਾਮੀਟਰ ਅਤੇ ਐਕਸਪੋਰਟ

- ਡੀਫੌਲਟ ਤੌਰ 'ਤੇ `Toc(dom, title, src, scroll_view = window, offset = 110)` ਐਕਸਪੋਰਟ ਕੀਤਾ ਜਾਂਦਾ ਹੈ: `src` ਨੂੰ `[[id, label, level, el?], ...]` ਐਰੇ ਵਜੋਂ ਸਥਿਰ ਰੱਖਿਆ ਜਾਂਦਾ ਹੈ, ਜੋ `spyScan` ਦੇ ਆਉਟਪੁੱਟ ਨਾਲ ਮੇਲ ਖਾਂਦਾ ਹੈ, ਅਤੇ `[setSource, setTitle, unmount]` ਵਾਪਸ ਕਰਦਾ ਹੈ; ਜੇ ਕੰਟੇਨਰ ਤੋਂ ਸਕੈਨ ਕਰਨ ਦੀ ਲੋੜ ਹੋਵੇ, ਤਾਂ ਪਹਿਲਾਂ `spyScan(container)` ਕਾਲ ਕਰੋ।
- ਨਾਮ-ਵਾਲਾ ਐਕਸਪੋਰਟ `tocHydrate(root, scroll_view = window, offset = 110)`: ਸਟੈਟਿਕ ਰੈਂਡਰ ਕੀਤੇ `.Menu.Toc` ਨੋਡ ਨੂੰ ਸੰਭਾਲਦਾ ਹੈ ਅਤੇ ਸਕ੍ਰੋਲ-ਹਾਈਲਾਈਟਿੰਗ ਨਾਲ ਜੋੜਦਾ ਹੈ, ਅਤੇ ਅਨਮਾਊਂਟ ਫੰਕਸ਼ਨ ਵਾਪਸ ਕਰਦਾ ਹੈ
