# ਮਲਟੀ-ਭਾਸ਼ਾ ਸਵਿੱਚ ਬਟਨ ਅਤੇ ਵਾਚੁਅਲ ਸਕ੍ਰੌਲ ਚੋਣ ਪੌਪਅੱਪ

`@i18n.site/lang` ਭਾਸ਼ਾ ਲਿਸਟ ਨੂੰ ਇੰਟੀਗ੍ਰੇਟ ਕਰਦੇ ਹੋਏ, `Box` ਅਤੇ `Scroll` ਨਾਲ ਜੋੜ ਕੇ ਬਿਨਾਂ ਰੀਫ੍ਰੈਸ਼ ਭਾਸ਼ਾ ਸਵਿੱਚਿੰਗ ਦਾ ਅਨੁਭਵ ਪ੍ਰਦਾਨ ਕੀਤਾ ਜਾਂਦਾ ਹੈ।

## ਵਰਤੋਂ ਦੀ ਉਦਾਹਰਨ

```js
import { CODE } from '@i18n.site/lang/CODE.js'
import I18n, { i18nOpen } from './I18n/_.js'

const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## ਇੰਟਰਫੇਸ ਵੇਰਵਾ

- ਡੀਫੌਲਟ ਐਕਸਪੋਰਟ `I18n(dom, code_li, pop_dom, onPick)`: ਭਾਸ਼ਾ ਆਈਕਨ ਬਟਨ ਮਾਊਂਟ ਕਰਦਾ ਹੈ ਅਤੇ `unmount()` ਵਾਪਸ ਕਰਦਾ ਹੈ
- ਨੈਮਡ ਐਕਸਪੋਰਟ `i18nOpen(pop_dom, code_li, onPick, onClose)`: ਸਿੱਧਾ ਭਾਸ਼ਾ ਚੋਣ ਵਿੰਡੋ ਖੋਲ੍ਹਦਾ ਹੈ
