# @webc.site/web

ବ୍ରାଉଜର-ନିର୍ଭର ପରିବେଶର ମୂଳ DOM କମ୍ ସଂକ୍ଷିପ୍ତ ସଂକଳ୍ପ ନିରୂପକ ଲାଇବ୍ରେରୀ, ଭିର୍ଚୁଆଲ୍ DOM ଏବଂ ରଣ୍ଟାଇମ୍ ଟେମ୍ପଲେଟ୍ ପ୍ରତି-ପାଠନ ଅତିରିକ୍ତ ଖର୍ଚ୍ଚ ବିହୀନ।

ସମସ୍ତ ଇଣ୍ଟରଫେସ୍ [Lynx](https://lynxjs.org/) ବିଲ୍ଡ ମୋଡରେ [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild) ଦ୍ୱାରା ସମାନ [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) ନୋଡ୍ ପ୍ରାଇମିଟିଭ୍‌କୁ ସ୍ୱତଃଚାଳିତ ଭାବେ ମ୍ୟାପ୍ ହୋଇପାରେ।

## ବ୍ୟବହାର

ଡେମୋ [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/web/examples/basic.js) ରୁ:

```js
import { $add, $attr, $b, $cls, $div, $on, $style, $txt } from '@webc.site/web'
import { clipWrite } from '@webc.site/web/clip.js'

const TEXT = 'https://webc.site'

// କ୍ଲିକ୍-ଟୁ-କପି କାର୍ଯ୍ୟ ସହିତ ଷ୍ଟାଟସ୍ ବାର୍ ମାଉଣ୍ଟ୍ କରି ଅନମାଉଣ୍ଟ୍ ଫଳନ ଫେରାନ୍ତୁ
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

## ଇଣ୍ଟରଫେସ୍

### ନୋଡ୍ ସୃଷ୍ଟି

ନିମ୍ନଲିଖିତ ଫଳନଗୁଡ଼ିକ ସମ୍ବନ୍ଧୀତ ଟ୍ୟାଗ୍ ଉପାଦାନ ସୃଷ୍ଟି କରେ ଏବଂ ଅ-ଖାଲି `cls` ଦିଆଯାଇ

- `$new(tag, cls)`：ଯେକୌଣସି ଟ୍ୟାଗ୍ ନାମ ଅନୁସାରେ ଏକ ଏଲିମେଣ୍ଟ ସୃଷ୍ଟି କରେ
- $div(cls)、$b(cls)、$span(cls)、$a(cls)、$img(cls)：ସାଧାରଣତଃ ବ୍ୟବହୃତ ସେମାଣ୍ଟିକ୍ ନୋଡ୍‌ଗୁଡ଼ିକ ସୃଷ୍ଟି କରନ୍ତୁ
- `$scroll(cls)`：ସ୍କ୍ରୋଲ୍ କଣ୍ଟେନର୍ ଏଲିମେଣ୍ଟ ସୃଷ୍ଟି କରେ
- `$root()`：`document.body` ଫେରାଏ

### ନୋଡ୍ ପରିଚାଳନା

- `$txt(el, text)`：`textContent` ସେଟ୍ କରେ, `null` କିମ୍ବା `undefined` ପାଠାଗଲେ ଖାଲି ଷ୍ଟ୍ରିଙ୍ଗ୍‌ରେ ସେଟ୍ କରେ
- $cls(el, cls): ଏଲିମେଣ୍ଟର `className`କୁ ଓଭରରାଇଟ୍ କରେ
- `$attr(el, key, val)`：ଧର୍ମ ମୂଲ୍ୟ ଲେଖାଯାଏ；`val` `true` ଥିଲେ ଖାଲି ଧର୍ମ ଲେଖାଯାଏ, `false`, `null` କିମ୍ବା `undefined` ଥିଲେ ଧର୍ମ ଡାଲି ଦିଆଯାଏ
- `$style(el, style_obj)`：ଇଣଲାଇନ୍ ଷ୍ଟାଇଲ୍ ଅକ୍ଷରମାଳାକୁ ସମର୍ଥନ କରେ କିମ୍ବା ଷ୍ଟାଇଲ୍ ବସ୍ତୁକୁ ସିଧାସଳଖ ସଂମିଳନ କରେ
- `$add(parent, ...child_li)`：ଶେଷରେ ବ୍ୟାଚ୍ ଭାବରେ ସନ୍ତାନ ନୋଡ୍ ଯୋଡ଼ିବା
- `$ins(parent, child, ref)`：`ref` ନୋଡ୍ ପୂର୍ବରେ ସନ୍ତାନ ନୋଡ୍ ସ୍ଥାପନ କରେ（`ref` ଉପେକ୍ଷିତ ହେଲେ ଶେଷରେ ଯୋଡ଼ାଯାଏ）
- `$rm(parent, child)`: ପିତା ନୋଡ଼ରୁ ନିର୍ଦ୍ଦିଷ୍ଟ ସନ୍ତାନ ନୋଡ଼ ହଟାଏ

### ଘଟଣା ଲିଷ୍ଟେନିଂ

- `$on(el, evt, fn)`: ଘଟଣା ଲିଷ୍ଟେନର ବାନ୍ଧି ଡି-ବାଇଣ୍ଡ୍ ଫଙ୍କ୍ସନ ଫେରାଏ; କ୍ରସ୍-ପ୍ଲାଟଫର୍ମ ଏକକତା ପାଇଁ, ଘଟଣା ନାମ `tap` ସ୍ୱତଃକ୍ରିୟାତମ୍କ ଭାବେ ବ୍ରାଉଜରର `click` ଗ୍ରାଫ୍ ହୋଇଯାଏ
- `$esc(fn)`：`document.body` ରେ `keyup` ଇଭେଣ୍ଟରେ `Escape` କୀ ଡେଟେକ୍ଟ କରେ; ଯଦି ବର୍ତ୍ତମାନ ଫୋକସ୍ `INPUT` କିମ୍ବା `TEXTAREA` ଭିତରେ ଅଛି, ତେବେ ପ୍ରଥମେ blur କରେ, ନଚେତ `fn()` ଟ୍ରିଗର୍ କରେ, ଏବଂ unbind ଫଙ୍କସନ୍ ରେଟର୍ନ କରେ

### `# css ଏବଂ cssLoad`

`@webc.site/web/css.js` ରୁ import, ସ୍ୱାୟତ୍ତ bundling ଓ online URL import କମ୍ପୋନେଣ୍ଟ ପାଇଁ ଅଟୋମାଟିକ୍ mount କରି deduped style ପ୍ରଦାନ କରେ:

- `css(txt, root = document)`：text content ଅନୁସାରେ `root` ପାଇଁ dedup, ପ୍ରାଧାନ୍ୟ ଦେଇ `CSSStyleSheet` ଓ `adoptedStyleSheets` ଦ୍ୱାରା inject, support ନାହିଁ ହେଲେ `<style>` ନୋଡ୍‌ରେ fallback write କରେ
- `cssLoad(url, doc = document)`：normalized URL ଅନୁସାରେ dedup, `document.head` କୁ `<link rel="stylesheet">` append କରେ

### clipWrite

`@webc.site/web/clip.js` ରୁ import, browser ର `navigator.clipboard.writeText(text)` କୁ ଆହୁରି text write କରେ।

### scrollBind

`@webc.site/web/scroll.js` ରୁ import:

- `scrollBind(root, view, inner, bar, si, is_h = false)`：`view` ଓ `inner` ଉପରେ hover-drag virtual scrollbar `bar` / slider `si` bind କରେ, `ResizeObserver` ଓ microtask ଦ୍ୱାରା ଅଟୋମାଟିକ୍ size sync, `[sync, unmount]` control tuple ରେଟର୍ନ କରେ।
