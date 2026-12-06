# @webc.site/web

ਬ੍ਰਾਊਜ਼ਰ ਦੇ ਨੇਟਿਵ DOM ਲਈ ਨਿਊਨਤਮ ਓਪਰੇਸ਼ਨ ਪ੍ਰਿਮਿਟਿਵ ਲਾਇਬ੍ਰੇਰੀ, ਵਰਚੁਅਲ DOM ਅਤੇ ਰਨਟਾਈਮ ਟੈਂਪਲੇਟ ਪਾਰਸਿੰਗ ਦਾ ਕੋਈ ਓਵਰਹੈੱਡ ਨਹੀਂ।

ਸਾਰੇ ਇੰਟਰਫੇਸਾਂ ਨੂੰ [Lynx](https://lynxjs.org/) ਬਿਲਡ ਮੋਡ ਵਿੱਚ [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild) ਦੁਆਰਾ ਸਵੈਚਾਲਿਤ ਤੌਰ ’ਤੇ ਸਮਤੁੱਲ [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) ਨੋਡ ਪ੍ਰਿਮਿਟਿਵਾਂ ਨਾਲ ਮੈਪ ਕੀਤਾ ਜਾ ਸਕਦਾ ਹੈ।

## ਵਰਤੋਂ

ਡੈਮੋ [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/web/examples/basic.js) ਤੋਂ ਹੈ:

```js
import { $add, $attr, $b, $cls, $div, $on, $style, $txt } from '@webc.site/web'
import { clipWrite } from '@webc.site/web/clip.js'

const TEXT = 'https://webc.site'

// ਕਲਿੱਕ ਕਰਕੇ ਕਾਪੀ ਕਰਨ ਵਾਲੀ ਕਾਰਵਾਈ ਨਾਲ ਸਟੇਟਸ ਬਾਰ ਮਾਊਂਟ ਕਰੋ ਅਤੇ ਅਨਮਾਊਂਟ ਫੰਕਸ਼ਨ ਵਾਪਸ ਕਰੋ
const mount = (dom) => {
  const root = $div('Copy'),
    btn = $b('Btn'),
    status = $div('Status')

  $txt(btn, 'Copy URL')
  $txt(status, 'Idle')
  $attr(btn, 'role', 'button')
  $style(root, { display: 'flex', gap: '8px' })
  $add(root, btn, status)
  $add(dom, root)

  const unTap = $on(btn, 'tap', async () => {
    await clipWrite(TEXT)
    $cls(root, 'Copy Done')
    $txt(status, 'Copied')
  })

  return () => {
    unTap()
    root.parentNode?.removeChild(root)
  }
}

export default mount
```

## ਇੰਟਰਫੇਸ

### ਨੋਡ ਬਣਾਉਣਾ

ਹੇਠ ਲਿਖਿਆ ਫੰਕਸ਼ਨ ਸੰਬੰਧਿਤ ਟੈਗ ਐਲੀਮੈਂਟ ਬਣਾਉਂਦਾ ਹੈ, ਅਤੇ ਜੇਕਰ ਗੈਰ-ਖਾਲੀ `cls` ਪਾਸ ਕੀਤਾ ਜਾਵੇ ਤਾਂ `className` ਸੈੱਟ ਕਰਦਾ ਹੈ:

- $new(tag, cls)：ਕਿਸੇ ਵੀ ਟੈਗ ਨਾਮ ਅਨੁਸਾਰ ਐਲੀਮੈਂਟ ਬਣਾਓ
- `$div(cls)`, `$b(cls)`, `$span(cls)`, `$a(cls)`, `$img(cls)`: ਆਮ ਤੌਰ 'ਤੇ ਵਰਤੇ ਜਾਣ ਵਾਲੇ ਸੈਮੈਂਟਿਕ ਨੋਡ ਬਣਾਓ
- $scroll(cls)：ਸਕ੍ਰੋਲ ਕੰਟੇਨਰ ਐਲੀਮੈਂਟ ਬਣਾਓ
- `$root()`：`document.body` ਵਾਪਸ ਕਰਦਾ ਹੈ

### ਨੋਡ ਸੰਚਾਲਨ

- `$txt(el, text)`：`textContent` ਸੈੱਟ ਕਰਦਾ ਹੈ; ਜੇ `null` ਜਾਂ `undefined` ਪਾਸ ਕੀਤਾ ਜਾਵੇ, ਤਾਂ ਖਾਲੀ ਸਟਰਿੰਗ ਬਣਾ ਦਿੰਦਾ ਹੈ
- `$cls(el, cls)`：ਐਲੀਮੈਂਟ ਦੇ `className` ਨੂੰ ਓਵਰਰਾਈਟ ਕਰਦਾ ਹੈ
- `$attr(el, key, val)`：ਐਟ੍ਰਿਬਿਊਟ ਦਾ ਮੁੱਲ ਲਿਖੋ; `val` `true` ਹੋਣ 'ਤੇ ਖਾਲੀ ਐਟ੍ਰਿਬਿਊਟ ਲਿਖਿਆ ਜਾਂਦਾ ਹੈ, `false`, `null` ਜਾਂ `undefined` ਹੋਣ 'ਤੇ ਐਟ੍ਰਿਬਿਊਟ ਹਟਾ ਦਿੱਤਾ ਜਾਂਦਾ ਹੈ
- `$style(el, style_obj)`：ਇਨਲਾਈਨ ਸਟਾਈਲ ਸਟ੍ਰਿੰਗ ਜਾਂ ਸਿੱਧਾ ਸਟਾਈਲ ਆਬਜ਼ੈਕਟ ਮੇਲ ਕਰਨਾ ਦੋਵੇਂ ਸਮਰਥਿਤ ਹੈ
- `$add(parent, ...child_li)`：ਅੰਤ ਵਿੱਚ ਬੈਚ ਵਿੱਚ ਚਾਈਲਡ ਨੋਡ ਜੋੜੋ
- `$ins(parent, child, ref)`：`ref` ਨੋਡ ਤੋਂ ਪਹਿਲਾਂ ਚਾਈਲਡ ਨੋਡ ਦਾਖ਼ਲ ਕਰੋ（`ref` ਛੱਡਣ 'ਤੇ ਅੰਤ ਵਿੱਚ ਜੋੜਿਆ ਜਾਂਦਾ ਹੈ）
- `$rm(parent, child)`：ਪੈਰੈਂਟ ਨੋਡ ਤੋਂ ਨਿਰਧਾਰਿਤ ਚਾਈਲਡ ਨੋਡ ਹਟਾਓ

### ਇਵੈਂਟ ਲਿਸਨਿੰਗ

- `$on(el, evt, fn)`：ਇਵੈਂਟ ਲਿਸਨਰ ਬਾਈੰਡ ਕਰੋ ਅਤੇ ਅਨਬਾਈੰਡ ਫੰਕਸ਼ਨ ਵਾਪਸ ਕਰੋ; ਕਰਾਸ-ਪਲੇਟਫਾਰਮ ਇਕਸਾਰਤਾ ਲਈ, ਇਵੈਂਟ ਨਾਮ `tap` ਬ੍ਰਾਊਜ਼ਰ ਦੇ `click` ਨਾਲ ਆਪਣੇ ਆਪ ਮੈਪ ਹੁੰਦਾ ਹੈ
- `$esc(fn)`：`document.body` ਉੱਤੇ `keyup` ਈਵੈਂਟ ਲਈ `Escape` ਕੀ ਨੂੰ ਲਿਸਨ ਕਰਦਾ ਹੈ; ਜੇ ਵਰਤਮਾਨ ਫੋਕਸ `INPUT` ਜਾਂ `TEXTAREA` ਦੇ ਅੰਦਰ ਹੋਵੇ ਤਾਂ ਪਹਿਲਾਂ ਆਨ-ਬਲਰ ਚਲਾਓ, ਨਹੀਂ ਤਾਂ `fn()` ਨੂੰ ਟ੍ਰਿਗਰ ਕਰੋ ਅਤੇ ਅਨਬਾਈਂਡ ਫੰਕਸ਼ਨ ਵਾਪਸ ਕਰੋ

### css ਅਤੇ cssLoad

`@webc.site/web/css.js` ਤੋਂ ਇੰਪੋਰਟ ਕਰੋ, ਤਾਂ ਜੋ ਸੁਤੰਤਰ ਪੈਕੇਜਿੰਗ ਅਤੇ ਆਨਲਾਈਨ URL ਇੰਪੋਰਟ ਕੰਪੋਨੈਂਟਾਂ ਵੱਲੋਂ ਸਟਾਈਲਾਂ ਦਾ ਆਪਣੇ ਆਪ ਮਾਊਂਟ ਕਰਨ ਅਤੇ ਡੁਪਲੀਕੇਸ਼ਨ ਹਟਾਉਣ ਲਈ ਵਰਤਿਆ ਜਾ ਸਕੇ:

- `css(txt, root = document)`：ਟੈਕਸਟ ਸਮੱਗਰੀ ਦੇ ਆਧਾਰ `root` ਵਿੱਚੋਂ ਡੁਪਲੀਕੇਟ ਹਟਾਓ; ਪਹਿਲਾਂ `CSSStyleSheet` ਅਤੇ `adoptedStyleSheets` ਰਾਹੀਂ ਇੰਜੈਕਟ ਕਰੋ, ਅਤੇ ਜੇ ਸਮਰਥਿਤ ਨਾ ਹੋਵੇ ਤਾਂ ਡਿਗਰੇਡ ਕਰਕੇ `<style>` ਨੋਡ ਵਿੱਚ ਲਿਖੋ:
- `cssLoad(url, doc = document)`：ਮਿਆਰੀਕ੍ਰਿਤ URL ਦੇ ਆਧਾਰ ’ਤੇ ਡੁਪਲੀਕੇਟ ਹਟਾਓ, `document.head` ਵਿੱਚ `<link rel="stylesheet">` ਜੋੜੋ

### clipWrite

`@webc.site/web/clip.js` ਤੋਂ ਇੰਪੋਰਟ ਕਰੋ, ਫਿਰ ਬ੍ਰਾਊਜ਼ਰ ਦੇ `navigator.clipboard.writeText(text)` ਨੂੰ ਕਾਲ ਕਰਕੇ ਟੈਕਸਟ ਲਿਖੋ।

### scrollBind

`@webc.site/web/scroll.js` ਤੋਂ ਇੰਪੋਰਟ ਕਰੋ:

- `scrollBind(root, view, inner, bar, si, is_h = false)`：`view` ਅਤੇ `inner` ਉੱਤੇ ਹੋਵਰ-ਡ੍ਰੈਗ ਵਰਚੁਅਲ ਸਕ੍ਰੋਲਬਾਰ `bar` / ਸਲਾਈਡਰ `si` ਨੂੰ ਬੰਡਲ ਕਰਦਾ ਹੈ, `ResizeObserver` ਅਤੇ ਮਾਈਕ੍ਰੋਟਾਸਕਾਂ ਰਾਹੀਂ ਆਕਾਰ ਨੂੰ ਆਪਣੇ ਆਪ ਸਿੰਕ ਕਰਦਾ ਹੈ, ਅਤੇ ਕੰਟਰੋਲ ਟੂਪਲ `[sync, unmount]` ਵਾਪਸ ਕਰਦਾ ਹੈ।
