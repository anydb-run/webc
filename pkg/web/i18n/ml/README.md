# @webc.site/web

ബ്രൌസറിന്റെ നേട്ട്വ DOM പ്രാഥമിക ഓപ്പറേഷൻ പ്രൈമിറ്റിവ് ലൈബ്രറി; വെർച്വൽ DOM-ഉം റണ്‍ടൈം ടെംപ്ലേറ്റ് പാർസിംഗ് ഉളള ഓവർഹെഡും ഇല്ല.

എല്ലാ ഇന്റർഫേസുകളും [Lynx](https://lynxjs.org/) ബിൽഡ് മോഡിൽ [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild) വഴി തുല്യ [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) നോഡ് പ്രൈമിറ്റിവുകളിലേക്ക് ഓട്ടോമാറ്റിക്‌ലി മപ്പ് ചെയ്യപ്പെടുന്നു.

## ഉപയോഗം

ഡെമോ [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/web/examples/basic.js) വന്നതാണ്:

```js
import { $add, $attr, $b, $cls, $div, $on, $style, $txt } from '@webc.site/web'
import { clipWrite } from '@webc.site/web/clip.js'

const TEXT = 'https://webc.site'

// ക്ലിക്ക്-കോപ്പി ഓപ്പറേഷൻ ഉള്ള സ്റ്റേറ്റ് ബാർ മൗണ്ട് ചെയ്ത് അൺമൗണ്ട് ഫംഗ്ഷൻ മടക്കി നൽകുന്നു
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

## ഇന്റർഫേ

### നോഡ് സൃഷ്ടിക്കൽ

താഴെ പറയുന്ന ഫംഗ്ഷനുകൾ ആപത്തിലുള്ള ടാഗ് മൂല്യങ്ങളെ സൃഷ്ടിക്കുന്നു, കൂടാതെ ശൂന്യമല്ലാത്ത `cls` നൽകുമ്പോൾ `className` ക്രമീകരിക്കുന്നു:

- `$new(tag, cls)`: ഏതെങ്കിലും ടാഗ് നാമം പ്രകാരം മൂല്യം സൃഷ്ടിക്കുന്നു
- `$div(cls)`, `$b(cls)`, `$span(cls)`, `$a(cls)`, `$img(cls)`: സാധാരണ സർമൺടിക് നോഡുകൾ സൃഷ്ടിക്കുന്നു
- `$scroll(cls)`: സ്ക്രോളിംഗ് കണ്ടെയ്നർ മൂല്യം സൃഷ്ടിക്കുന്നു
- `$root()`: `document.body` തിരികെ നൽകുന്നു

### നോഡ് പ്രവർത്തനങ്ങൾ

- `$txt(el, text)`: `textContent` സെറ്റ് ചെയ്യുന്നു; `null` അല്ലെങ്കിൽ `undefined` നൽകുമ്പോൾ ശൂന്യ ശ്രേണി ക്രമീകരിക്കുന്നു
- `$cls(el, cls)`: മൂല്യത്തിന്റെ `className` ഓവർไรറ്റ് ചെയ്യുന്നു
- `$attr(el, key, val)`: അടിയുപേക്ഷ മൂല്യം എഴുതുന്നു; `val` `true` ആണെങ്കിൽ ശൂന്യ അടിയുപേക്ഷ എഴുതുന്നു, `false`, `null` അല്ലെങ്കിൽ `undefined` ആണെങ്കിൽ അടിയുപേക്ഷ നീക്കംചെയ്യുന്നു
- `$style(el, style_obj)`: ഇൻലൈൻ സ്റ്റൈൽ ശ്രേണിയോ നേരിട്ട് സ്റ്റൈൽ ഓബ്ജക്റ്റ് മെർജ് ചെയ്തോ പിന്തുണയ്ക്കുന്നു
- `$add(parent, ...child_li)`: അവസാനത്തേക്ക് ബാച്ച് സബ്-നോഡുകൾ ചേർക്കുന്നു
- `$ins(parent, child, ref)`: `ref` നോഡിന് മുമ്പ് സബ്-നോഡ് ചേർക്കുന്നു (`ref` ഒഴിവാക്കുമ്പോൾ അവസാനത്തേക്ക് ചേർക്കുന്നു)
- `$rm(parent, child)`: മാതൃ നോഡിൽ നിന്ന് നിർദ്ദിഷ്ട സബ്-നോഡ് നീക്കംചെയ്യുന്നു

### ഇവന്റ് മോണിറ്ററിംഗ്

- `$on(el, evt, fn)`: ഇവന്റ് ലിസ്നർ ബൈൻഡ് ചെയ്ത് അൺബൈൻഡ് ഫംഗ്ഷൻ തിരികെ നൽകുന്നു; ക്രോസ്-പ്ലാറ്റ്ഫോം ഏകത പ്രാപിക്കാൻ, ഇവന്റ് നാമം `tap` ബ്രൗസർ `click` ആയി ഓട്ടോമാറ്റിക്കായി മാപ്പ് ചെയ്യപ്പെടുന്നു
- `$esc(fn)`: `document.body`-ൽ `keyup`-ിന്റെ `Escape` കീ ലിസ്ൻ ചെയ്യുന്നു; നിലവിലെ ഫോക്കസ് `INPUT` അല്ലെങ്കിൽ `TEXTAREA`-ൽ ആണെങ്കിൽ ആദ്യം ബ്ലർ എക്സിക്യൂട്ട് ചെയ്യുന്നു, അല്ലെങ്കിൽ `fn()` ട്രിഗ്ഗർ ചെയ്യുന്നു, കൂടാതെ അൺബൈൻഡ് ഫംഗ്ഷൻ തിരികെ നൽകുന്നു

### css ഉം cssLoad ഉം

`@webc.site/web/css.js`-ൽ നിന്ന് ഇംപോർട്ട് ചെയ്യുന്നു; സ്വതന്ത്ര പാക്കിംഗും ഓൺലൈൻ URL ഇംപോർട്ട് കമ്പോണന്റുകൾക്കും ഓട്ടോമാറ്റിക് മൗണ്ടിംഗും ഡീഡപ്ലിക്കേഷൻ സ്റ്റൈലുകൾക്കും:

- `css(txt, root = document)`: ടെക്സ്റ്റ് ഉള്ളടക്കം പ്രകാരം `root`-ൽ ഡീഡപ്ലിക്കേഷൻ, ആദ്യം `CSSStyleSheet` ഉം `adoptedStyleSheets` ഉം വഴി ഇൻജക്റ്റ് ചെയ്യുന്നു; പിന്തുണ ഇല്ലെങ്കിൽ `<style>` നോഡിലേക്ക് ഡഗ്രേഡ് ചെയ്ത് എഴുതുന്നു
- `cssLoad(url, doc = document)`: നോർമലൈസ്ഡ് URL പ്രകാരം ഡീഡപ്ലിക്കേഷൻ, `document.head`-ലേക്ക് `<link rel="stylesheet">` ചേർക്കുന്നു

### clipWrite

`@webc.site/web/clip.js`-ൽ നിന്ന് ഇംപോർട്ട് ചെയ്യുന്നു, ബ്രൗസർ `navigator.clipboard.writeText(text)` വിളിച്ചുകൊണ്ട് ടെക്സ്റ്റ് എഴുതുന്നു.

### scrollBind

`@webc.site/web/scroll.js`-ൽ നിന്ന് ഇംപോർട്ട് ചെയ്യുന്നു:

- `scrollBind(root, view, inner, bar, si, is_h = false)`: `view` ഉം `inner`-ലും ഹോവർ ഡ്രാഗ് വർച്വൽ സ്ക്രോൾബാർ `bar` / സ്ലൈഡർ `si` ബൈൻഡ് ചെയ്യുന്നു, `ResizeObserver` ഉം മൈക്രോടാസ്കുകളും വഴി സ്വയം സൈസ് സിങ്ക് ചെയ്യുന്നു, `[sync, unmount]` കൺട്രോൾ ട്യൂപ്പിൾ തിരികെ നൽകുന്നു.
