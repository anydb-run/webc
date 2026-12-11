# ਪਾਰਦਰਸ਼ੀ ਫਲੋਟਿੰਗ ਸੀਲਿੰਗ ਨੈਵੀਗੇਸ਼ਨ ਬਾਰ

ਪਾਰਦਰਸ਼ੀ, ਬਿਨਾਂ ਫਰੇਮ ਦੋ-ਪਾਸੇ ਸਲਾਟ ਵਾਲਾ ਨੇਵੀਗੇਸ਼ਨ ਬਾਰ, `Lg` ਲੇਆਉਟ ਟੋਕਨ `--w-max` ਅਤੇ `--pad-x` ਸਾਂਝੇ ਕਰਦਾ ਹੈ ਤਾਂ ਜੋ ਹੇਠਲੀ ਸਮੱਗਰੀ ਨਾਲ ਖੱਬੇ-ਸੱਜੇ ਸੰਰੇਖਿਤ ਰਹੇ; ਸਕ੍ਰੋਲ ਕੰਟੇਨਰ ਨਾਲ ਹੇਠਾਂ ਸਕ੍ਰੋਲ ਕਰਨ ’ਤੇ ਆਪ-ਆਪੇ ਸੰਕੁਚਿਤ ਹੋਣ ਅਤੇ ਉੱਪਰ ਸਕ੍ਰੋਲ ਕਰਨ ’ਤੇ ਫਲੋਟ ਹੋਣ ਦਾ ਸਮਰਥਨ ਕਰਦਾ ਹੈ, ਅਤੇ `rx.hook(true)` ’ਤੇ ਆਧਾਰਿਤ `[onNav, navEmit]` ਐਕਸਪੋਰਟ ਕਰਦਾ ਹੈ ਤਾਂ ਜੋ ਪੂਰੇ ਪੰਨੇ ਵਿੱਚ `--nav-top` ਆਦਿ ਬਾਹਰੀ ਸਥਿਤੀਆਂ ਨਾਲ ਸੰਯੋਗ ਕੀਤਾ ਜਾ ਸਕੇ।

## ਵਰਤੋਂ ਦੀ ਉਦਾਹਰਨ

```js
import Nav, { navBind, navEmit, onNav } from './ui/Nav/_.js'

const [left, right, unmount] = Nav(scroll_inner, scroll_view)
navBind(header_el, window, navEmit)
const un_sync = onNav((hide) => document.documentElement.classList.toggle('NavHide', hide))
```

## ਪੈਰਾਮੀਟਰ ਅਤੇ ਐਕਸਪੋਰਟ

- ਡਿਫਾਲਟ ਐਕਸਪੋਰਟ `Nav(dom, scroll_view, onState)`：ਖੱਬੇ ਅਤੇ ਸੱਜੇ ਸਲਾਟਾਂ ਨੂੰ ਮਾਊਂਟ ਕਰਦਾ ਹੈ ਅਤੇ ਸਕ੍ਰੋਲ ਦਿਖਾਈ/ਲੁਕਾਈ ਲਿਸਟਨਰ ਲਗਾਉਂਦਾ ਹੈ, ਵਾਪਸ `[left, right, unmount]` ਦਿੰਦਾ ਹੈ
- ਨਾਮਿਤ ਐਕਸਪੋਰਟ `navBind(root, scroll_view, onState)`、`onNav(fn)`、`navEmit(hide, floated)`：ਮੌਜੂਦਾ ਨੇਵੀਗੇਸ਼ਨ ਨੋਡਾਂ ਨੂੰ ਬੰਨ੍ਹਦਾ ਹੈ ਅਤੇ ਦਿਖਾਈ/ਲੁਕਾਈ ਸਥਿਤੀ ਸੂਚਨਾ ਸਾਂਝੀ ਕਰਦਾ ਹੈ
