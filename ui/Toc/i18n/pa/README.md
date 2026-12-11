# ਲੇਖ ਸੰਕੇਤਨ-ਸੂਚੀ ਨੈਵੀਗੇਸ਼ਨ

`Menu` ਅਤੇ `scrollSpy` ਦੇ ਸੰਯੋਜਨ ਨਾਲ ਬਣਿਆ ਸੱਜੇ ਪਾਸੇ ਦਾ ਫਲੋਟਿੰਗ ਆਊਟਲਾਈਨ ਕੰਪੋਨੈਂਟ, ਜੋ ਲੇਖ ਕੰਟੇਨਰ ਵਿੱਚੋਂ `id` ਵਾਲੇ ਸਿਰਲੇਖਾਂ ਨੂੰ ਆਪ-ਸਕੈਨ ਕਰਨ, ਸਕ੍ਰੋਲ-ਜੋੜੀ ਹਾਈਲਾਈਟਿੰਗ, ਅਤੇ SSG ਸਟੈਟਿਕ ਸੰਕੇਤਨ-ਸੂਚੀ ਦੀ ਸਿੱਧੀ ਹਾਈਡ੍ਰੇਸ਼ਨ ਦਾ ਸਮਰਥਨ ਕਰਦਾ ਹੈ।

## ਵਰਤੋਂ ਦੇ ਉਦਾਹਰਨ

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'

// CSR ਆਪ-ਸਕੈਨ ਰੈਂਡਰਿੰਗ
const [setSource, setTitle, unmount] = Toc(aside, 'ਸੰਕੇਤਨ-ਸੂਚੀ', article_el)

// SSG ਸਟੈਟਿਕ ਹਾਈਡ੍ਰੇਸ਼ਨ
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## ਪੈਰਾਮੀਟਰ ਅਤੇ ਐਕਸਪੋਰਟ

- ਡਿਫੋਲਟ ਐਕਸਪੋਰਟ `Toc(dom, title, src, scroll_view = window, offset = 110)`: `src` ਕੰਟੇਨਰ ਐਲੀਮੈਂਟ ਜਾਂ `[[label, id, level], ...]` ਦੋਵਾਂ ਨੂੰ ਸਮਰਥਨ ਦਿੰਦਾ ਹੈ, ਅਤੇ `[setSource, setTitle, unmount]` ਵਾਪਸ ਕਰਦਾ ਹੈ
- ਨਾਮ-ਵਾਲਾ ਐਕਸਪੋਰਟ `tocHydrate(root, scroll_view = window, offset = 110)`: ਸਟੈਟਿਕ ਰੈਂਡਰ ਕੀਤੇ `.Menu.Toc` ਨੋਡ ਨੂੰ ਸੰਭਾਲਦਾ ਹੈ ਅਤੇ ਸਕ੍ਰੋਲ-ਹਾਈਲਾਈਟਿੰਗ ਨਾਲ ਜੋੜਦਾ ਹੈ, ਅਤੇ ਅਨਮਾਊਂਟ ਫੰਕਸ਼ਨ ਵਾਪਸ ਕਰਦਾ ਹੈ
