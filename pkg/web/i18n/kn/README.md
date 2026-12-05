# @webc.site/web

ಬ್ರೌಸರ್‌ನ ನೆಟಿವ್ DOM ಅನ್ನು ಅತ್ಯಂತ ಸರಳವಾಗಿ ನಿರ್ವಹಿಸುವ ಪ್ರಿಮಿಟಿವ್ ಲೈಬ್ರರಿ; ವರ್ಚುವಲ್ DOM ಅಥವಾ ರನ್‌ಟೈಮ್ ಟೆಂಪ್ಲೇಟ್ ವಿಶ್ಲೇಷಣೆಯ ಖರ್ಚು ಇಲ್ಲ.

[Lynx](https://lynxjs.org/) ನಿರ್ಮಾಣ ಮೋಡ್‌ನಲ್ಲಿ ಎಲ್ಲಾ ಇಂಟರ್‌ಫೇಸ್‌ಗಳನ್ನು [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild) ಸಮಾನ [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) ನೋಡ್ ಪ್ರಿಮಿಟಿವ್‌ಗಳಿಗೆ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಮ್ಯಾಪ್ ಮಾಡಬಲ್ಲದು.

## ಬಳಕೆ

ಪ್ರದರ್ಶನವು [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/web/examples/basic.js) ನಿಂದ ಪಡೆಯಲಾಗಿದೆ:

```js
import { $add, $attr, $b, $cls, $div, $on, $style, $txt } from '@webc.site/web'
import { clipWrite } from '@webc.site/web/clip.js'

const TEXT = 'https://webc.site'

// ಕ್ಲಿಕ್ ಮಾಡಿದಾಗ ನಕಲಿಸುವ ಕ್ರಿಯೆಯನ್ನು ಹೊಂದಿರುವ ಸ್ಟೇಟಸ್ ಬಾರ್ ಅನ್ನು ಅಟಾಚ್ ಮಾಡಿ, ಅನ್‌ಇನ್‌ಸ್ಟಾಲ್ ಫಂಕ್ಷನ್ ಅನ್ನು ಹಿಂತಿರುಗಿಸಿ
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

## ಇಂಟರ್‌ಫೇಸ್‌ಗಳು

### ನೋಡ್ ಸೃಷ್ಟಿ

ಕೆಳಗಿನ ಫಂಕ್ಷನ್‌ಗಳು ಸಂಬಂಧಿತ ಟ್ಯಾಗ್ ಎಲಿಮೆಂಟ್‌ಗಳನ್ನು ಸೃಷ್ಟಿಸುತ್ತವೆ; ಖಾಲಿಯಲ್ಲದ `cls` ನೀಡಿದಾಗ `className` ಅನ್ನು ಸೆಟ್ ಮಾಡುತ್ತವೆ:

- `$new(tag, cls)`: ಯಾವುದೇ ಟ್ಯಾಗ್ ಹೆಸರಿನ ಆಧಾರದಲ್ಲಿ ಎಲಿಮೆಂಟ್ ಅನ್ನು ಸೃಷ್ಟಿಸುತ್ತದೆ
- `$div(cls)`、`$b(cls)`、`$span(cls)`、`$a(cls)`、`$img(cls)`: ಸಾಮಾನ್ಯವಾಗಿ ಬಳಸುವ ಸೆಮಾಂಟಿಕ್ ನೋಡ್‌ಗಳನ್ನು ಸೃಷ್ಟಿಸುತ್ತವೆ
- `$scroll(cls)`: ಸ್ಕ್ರೋಲ್ ಕಂಟೇನರ್ ಎಲಿಮೆಂಟ್ ಅನ್ನು ಸೃಷ್ಟಿಸುತ್ತದೆ
- `$root()`: `document.body` ಅನ್ನು ಹಿಂತಿರುಗಿಸುತ್ತದೆ

### ನೋಡ್ ಕಾರ್ಯಾಚರಣೆಗಳು

- `$txt(el, text)`: `textContent` ಅನ್ನು ಸೆಟ್ ಮಾಡುತ್ತದೆ; `null` ಅಥವಾ `undefined` ನೀಡಿದಾಗ ಖಾಲಿ ಸ್ಟ್ರಿಂಗ್ ಆಗಿಸುತ್ತದೆ
- `$cls(el, cls)`: ಎಲಿಮೆಂಟ್‌ನ `className` ಅನ್ನು ಮರುಬರೆಯುತ್ತದೆ
- `$attr(el, key, val)`：ಗುಣಲಕ್ಷಣದ ಮೌಲ್ಯವನ್ನು ಬರೆಯುತ್ತದೆ; `val` ಮೌಲ್ಯವು `true` ಆಗಿದ್ದರೆ ಖಾಲಿ ಗುಣಲಕ್ಷಣವನ್ನು ಬರೆಯುತ್ತದೆ, `false`, `null` ಅಥವಾ `undefined` ಆಗಿದ್ದರೆ ಗುಣಲಕ್ಷಣವನ್ನು ತೆಗೆದುಹಾಕುತ್ತದೆ
- $style(el, style_obj)：ಇನ್‌ಲೈನ್ ಸ್ಟೈಲ್ ಸ್ಟ್ರಿಂಗ್‌ಗಳು ಅಥವಾ ನೇರವಾಗಿ ಸ್ಟೈಲ್ ಆಬ್ಜೆಕ್ಟ್‌ಗಳನ್ನು ವಿಲೀನಗೊಳಿಸುವುದನ್ನು ಬೆಂಬಲಿಸುತ್ತದೆ
- $add(parent, ...child_li)：ಕೊನೆಯಲ್ಲಿ ಉಪನೋಡ್‌ಗಳನ್ನು ಸಮೂಹವಾಗಿ ಸೇರಿಸುತ್ತದೆ
- `$ins(parent, child, ref)`：`ref` ನೋಡ್‌ನ ಮುಂದೆ ಉಪನೋಡ್ ಅನ್ನು ಸೇರಿಸುತ್ತದೆ (`ref` ಅನ್ನು ತಪ್ಪಿಸಿದರೆ ಕೊನೆಯಲ್ಲಿ ಸೇರಿಸುತ್ತದೆ)
- $rm(parent, child)：ಮಾತೃ ನೋಡ್‌ನಿಂದ ನಿರ್ದಿಷ್ಟ ಉಪನೋಡ್ ಅನ್ನು ತೆಗೆದುಹಾಕುತ್ತದೆ

### ಘಟನಾ ನಿಗಾ

- `$on(el, evt, fn)`：ಇವೆಂಟ್ ಲಿಸನರ್ ಅನ್ನು ಬೈಂಡ್ ಮಾಡಿ ಅನ್‌ಬೈಂಡ್ ಫಂಕ್ಷನ್ ಅನ್ನು ಹಿಂತಿರುಗಿಸುತ್ತದೆ; ಕ್ರಾಸ್-ಪ್ಲಾಟ್‌ಫಾರ್ಮ್ ಏಕೀಕರಣಕ್ಕಾಗಿ, ಇವೆಂಟ್ ಹೆಸರು `tap` ಅನ್ನು ಬ್ರೌಸರ್‌ನ `click` ಗೆ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಮ್ಯಾಪ್ ಮಾಡಲಾಗುತ್ತದೆ
- `$esc(fn)` : `document.body` ನಲ್ಲಿ `keyup` ಇವೆಂಟ್‌ನಲ್ಲಿ `Escape` ಕೀಲಿಗೆ ಲಿಸನರ್ ಸೇರಿಸುತ್ತದೆ; ಪ್ರಸ್ತುತ ಫೋಕಸ್ `INPUT` ಅಥವಾ `TEXTAREA` ಒಳಗಿದ್ದರೆ ಮೊದಲು ಫೋಕಸ್ ತೆಗೆದುಹಾಕುತ್ತದೆ, ಇಲ್ಲದಿದ್ದರೆ `fn()` ಅನ್ನು ಟ್ರಿಗರ್ ಮಾಡುತ್ತದೆ, ಮತ್ತು ಅನ್‌ಬೈಂಡ್ ಫಂಕ್ಷನ್ ಅನ್ನು ಹಿಂತಿರುಗಿಸುತ್ತದೆ

### css ಮತ್ತು cssLoad

`@webc.site/web/css.js` ನಿಂದ ಆಮದು ಮಾಡಿಕೊಳ್ಳಲಾಗುತ್ತದೆ; ಸ್ವತಂತ್ರ ಪ್ಯಾಕೇಜಿಂಗ್ ಮತ್ತು ಆನ್‌ಲೈನ್ URL ಆಮದು ಮಾಡಿಕೊಳ್ಳುವ ಕಂಪೋನೆಂಟ್‌ಗಳಿಗೆ ಶೈಲಿಗಳನ್ನು ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಅಳವಡಿಸಿ ಪುನರಾವರ್ತನೆಯನ್ನು ತಪ್ಪಿಸಲು ಬಳಸಲಾಗುತ್ತದೆ:

- `css(txt, root = document)` : `txt` ನ ವಿಷಯದ ಆಧಾರದ ಮೇಲೆ `root` ನಲ್ಲಿ ಪುನರಾವರ್ತಿತ ಶೈಲಿಗಳನ್ನು ತಪ್ಪಿಸುತ್ತದೆ; ಮೊದಲು `CSSStyleSheet` ಮತ್ತು `adoptedStyleSheets` ಮೂಲಕ ಇಂಜೆಕ್ಟ್ ಮಾಡಲು ಪ್ರಯತ್ನಿಸುತ್ತದೆ, ಬೆಂಬಲವಿಲ್ಲದಿದ್ದರೆ `<style>` ನೋಡ್‌ಗೆ ಬರೆಯುವ ಡೌನ್‌ಗ್ರೇಡ್ ವಿಧಾನಕ್ಕೆ ಹೋಗುತ್ತದೆ
- `cssLoad(url, doc = document)` : ಮಾನಕೀಕೃತ URL ಆಧಾರದ ಮೇಲೆ ಪುನರಾವರ್ತನೆಯನ್ನು ತಪ್ಪಿಸಿ, `document.head` ಗೆ `<link rel="stylesheet">` ಅನ್ನು ಸೇರಿಸುತ್ತದೆ

### clipWrite

`@webc.site/web/clip.js` ನಿಂದ ಆಮದು ಮಾಡಿಕೊಳ್ಳಲಾಗುತ್ತದೆ; ಬ್ರೌಸರ್‌ನ `navigator.clipboard.writeText(text)` ಅನ್ನು ಕರೆದು ಪಠ್ಯವನ್ನು ಕ್ಲಿಪ್‌ಬೋರ್ಡ್‌ಗೆ ಬರೆಯುತ್ತದೆ.

### scrollBind

`@webc.site/web/scroll.js` ನಿಂದ ಆಮದು ಮಾಡಿಕೊಳ್ಳಲಾಗುತ್ತದೆ:

- `scrollBind(root, view, inner, bar, si, is_h = false)` : `view` ಮತ್ತು `inner` ಗಳ ಮೇಲೆ ಹೋವರ್/ಡ್ರ್ಯಾಗ್ ಮಾಡಬಹುದಾದ ವರ್ಚುವಲ್ ಸ್ಕ್ರೋಲ್‌ಬಾರ್ `bar` / ಸ್ಲೈಡರ್ `si` ಅನ್ನು ಬೈಂಡ್ ಮಾಡುತ್ತದೆ; `ResizeObserver` ಮತ್ತು ಮೈಕ್ರೋಟಾಸ್ಕ್‌ಗಳ ಮೂಲಕ ಗಾತ್ರಗಳನ್ನು ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಸಮಕಾಲೀಕರಿಸುತ್ತದೆ, ನಿಯಂತ್ರಣ ಟಪಲ್ ಆಗಿ `[sync, unmount]` ಅನ್ನು ಹಿಂತಿರುಗಿಸುತ್ತದೆ.
