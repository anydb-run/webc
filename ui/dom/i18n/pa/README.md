# ਬਹੁਤ ਹੀ ਸਰਲ ਨੇਟਿਵ Web DOM ਪ੍ਰਿਮਿਟਿਵ ਲਾਇਬ੍ਰੇਰੀ

ਬਿਨਾਂ ਕਿਸੇ ਤੀਜੇ-ਪੱਖ ਦੀ ਨਿਰਭਰਤਾ ਵਾਲਾ ਬ੍ਰਾਊਜ਼ਰ-ਨੇਟਿਵ DOM ਆਪਰੇਸ਼ਨ, ਇਵੈਂਟ ਬਾਈਂਡਿੰਗ ਅਤੇ ਇਡੈਂਪੋਟੈਂਟ ਕਲੀਨਅੱਪ ਟੂਲਸੈੱਟ, ਜੋ ਹੱਥੀਂ ਲਿਖੇ ਬੋਇਲਰਪਲੇਟ ਕੋਡ ਦੀ ਥਾਂ ਲੈਂਦਾ ਹੈ ਅਤੇ ਹੈੱਡਲੈੱਸ DOM ਟੈਸਟਿੰਗ ਨਾਲ ਅਨੁਕੂਲ ਹੈ।

## ਵਰਤੋਂ ਦੀ ਉਦਾਹਰਨ

```js
import { $add, $btn, $div, $on, $rm, $txt, $un } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'ਪੁਸ਼ਟੀ ਕਰੋ')
$add(box, btn)
$add(dom, box)

const unmount = $un([$on(btn, 'tap', () => {})], () => $rm(dom, box))
```

## ਐਕਸਪੋਰਟ ਕੀਤੇ ਇੰਟਰਫੇਸ

- ਨੋਡ ਬਣਾਉਣਾ: `$new(tag, cls)`, `$div(cls)`, `$b(cls)`, `$btn(cls)`（ਆਪਣੇ ਆਪ `type="button"` ਸੈੱਟ ਕਰਦਾ ਹੈ）, `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- ਨੋਡ ਪੜ੍ਹਨਾ ਅਤੇ ਲਿਖਣਾ: `$txt(el, text)`, `$cls(el, cls)`, `$toggle(el, cls, on)`, `$attr(el, key, val)`, `$get(el, key)`, `$has(el, cls)`, `$find(root, cls)`, `$style(el, obj)`
- ਟ੍ਰੀ ਆਪਰੇਸ਼ਨ: `$add(parent, ...children)`, `$ins(parent, child, ref)`, `$rm(parent, child)`, `$clear(el)`, `$root()`
- ਇਵੈਂਟ ਅਤੇ ਕਲੀਨਅੱਪ: `$on(el, evt, fn, opt)`（`tap -> click` ਮੈਪਿੰਗ ਅਤੇ ਪੈਸਿਵ ਸਕ੍ਰੋਲ ਲਿਸਨਿੰਗ ਦਾ ਸਮਰਥਨ ਕਰਦਾ ਹੈ）, `$hub(target, evt, fn)`（`WeakMap + Set` ਦੇ ਆਧਾਰ 'ਤੇ ਟਾਰਗੇਟ ਇਵੈਂਟ ਅਨੁਸਾਰ ਇੱਕੋ ਨੇਟਿਵ ਲਿਸਨਰ ਸਾਂਝਾ ਕਰਦਾ ਹੈ ਅਤੇ ਗਿਣਤੀ ਸਿਫ਼ਰ ਹੋਣ 'ਤੇ ਆਪਣੇ ਆਪ ਅਨਬਾਈਂਡ ਕਰਦਾ ਹੈ）, `$esc(fn)`, `un = $un(un_li, onDone)`
