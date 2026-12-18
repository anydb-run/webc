# ਕੀਬੋਰਡ ਇਨਪੁੱਟ ਸਥਿਤੀ ਦੀ ਜਾਂਚ ਅਤੇ ਪਹੁੰਚਯੋਗਤਾ ਟ੍ਰਿਗਰ

ਸੰਪਾਦਨਯੋਗ ਇਨਪੁੱਟ ਐਲੀਮੈਂਟਾਂ ਦੀ ਪਛਾਣ ਅਤੇ Enter / Space ਕੀਬੋਰਡ ਐਕਟੀਵੇਸ਼ਨ ਬਾਈਂਡਿੰਗ ਪ੍ਰਦਾਨ ਕਰਦਾ ਹੈ, ਜਿਸਦੀ ਵਰਤੋਂ ਕਸਟਮ ਬਟਨਾਂ ਅਤੇ ਗਲੋਬਲ ਸ਼ੌਰਟਕੱਟਾਂ ਲਈ ਕੀਤੀ ਜਾ ਸਕਦੀ ਹੈ।

## ਵਰਤੋਂ ਦੀ ਉਦਾਹਰਨ

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## ਐਕਸਪੋਰਟ ਕੀਤੇ ਇੰਟਰਫੇਸ

- `isEditable(el)`：ਜਾਂਚਦਾ ਹੈ ਕਿ ਨੋਡ `INPUT`, `TEXTAREA`, `SELECT` ਜਾਂ ਸੰਪਾਦਨਯੋਗ ਖੇਤਰ ਹੈ ਜਾਂ ਨਹੀਂ
- `onKeyTap(el, fn)`：ਗੈਰ-ਨੇਟਿਵ ਬਟਨ ਨੋਡਾਂ ਲਈ `Enter` ਅਤੇ `Space` ਕੁੰਜੀ ਟ੍ਰਿਗਰ ਬਾਈਂਡ ਕਰਦਾ ਹੈ ਅਤੇ ਅਨਬਾਈਂਡ ਫੰਕਸ਼ਨ ਵਾਪਸ ਕਰਦਾ ਹੈ
