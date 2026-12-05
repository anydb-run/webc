# @webc.site/web

የአሳሽ ነባራዊ DOM አነስተኛ የክወና ፕሪሚቲቭ ቤተ-መጽሐፍት፣ ምናባዊ DOM እና የሩጫ ጊዜ አብነት ትንተና ወጪ የለውም።

ሁሉም ኢንተርፌሶች በ [Lynx](https://lynxjs.org/) የግንባታ ሁነታ ውስጥ በ [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild) በራስ-ሰር ወደ ተመሳሳይ [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) የመስቀለኛ ነጥብ ፕሪሚቲቮች ይካርታሉ።

## አጠቃቀም

ማሳያው ከ [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/web/examples/basic.js) የመጣ ነው：

```js
import { $add, $attr, $b, $cls, $div, $on, $style, $txt } from '@webc.site/web'
import { clipWrite } from '@webc.site/web/clip.js'

const TEXT = 'https://webc.site'

// በጠቅ ማድረግ የመቅዳት እርምጃ ያለውን የሁኔታ አሞሌ ጫን እና የማስወገጃ ተግባርን መልስ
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

## ኢንተርፌሶች

### የኖድ መፍጠር

የሚከተሉት ተግባራት ተጓዳኝ የመለያ አካላትን ይፈጥራሉ፣ እና ባዶ ያልሆነ `cls` ሲተላለፍ `className` ያዘጋጃሉ：

- `$new(tag, cls)`：በማንኛውም የመለያ ስም አካል ይፈጥራል
- `$div(cls)`、`$b(cls)`、`$span(cls)`、`$a(cls)`、`$img(cls)`：የተለመዱ ሴማንቲክ ኖዶችን ይፈጥራሉ
- `$scroll(cls)`：የመሸብለል መያዣ አካል ይፈጥራል
- `$root()`：`document.body` ይመልሳል

### የኖድ ክወናዎች

- `$txt(el, text)`：`textContent` ያዘጋጃል፣ `null` ወይም `undefined` ሲተላለፍ ባዶ ሕብረቁምፊ ያደርጋል
- `$cls(el, cls)`：የኤለመንቱን `className` ይሽራል
- `$attr(el, key, val)`：የአትሪብዩት እሴት ይጽፋል፤ `val` `true` ሲሆን ባዶ አትሪብዩት ይጽፋል፣ `false`、`null` ወይም `undefined` ሲሆን አትሪብዩትን ያስወግዳል
- `$style(el, style_obj)`：የውስጥ ዘይቤ ሕብረቁምፊን ወይም የዘይቤ ነገርን በቀጥታ ማዋሃድ ይደግፋል
- `$add(parent, ...child_li)`：ብዙ ልጅ ኖዶችን ወደ መጨረሻ በጅምላ ይጨምራል
- `$ins(parent, child, ref)`：ከ `ref` ኖድ በፊት ልጅ ኖድ ያስገባል（`ref` ሲቀር ወደ መጨረሻ ይጨምራል）
- `$rm(parent, child)`：የተጠቀሰውን ልጅ ኖድ ከወላጅ ኖድ ያስወግዳል

### የክስተት ማዳመጥ

- `$on(el, evt, fn)`：የክስተት አዳምጦ ያሰራል እና የመፍታት ተግባር ይመልሳል፤ በመላ መሣሪያዎች አንድነትን ለማስፈጸም የክስተት ስም `tap` በራስ-ሰር ወደ አሳሽ `click` ይካርታል
- `$esc(fn)`：በ `document.body` ላይ የ `keyup` `Escape` ቁልፍን ያዳምጣል፤ የአሁኑ ትኩረት በ `INPUT` ወይም `TEXTAREA` ውስጥ ካለ መጀመሪያ ትኩረትን ያስወግዳል፣ አለበለዚያ `fn()` ያስነሳል፣ እና የመፍታት ተግባር ይመልሳል

### css እና cssLoad

ከ `@webc.site/web/css.js` ይገባል፣ ለገለልተኛ ጥቅል እና በመስመር ላይ URL ለሚገቡ አካላት የተቀናጁ ዘይቤዎችን በራስ-ሰር ለመጫን ያገለግላል：

- `css(txt, root = document)`：በጽሑፍ ይዘት መሠረት በ `root` ላይ ድግግሞሽን ያስወግዳል፣ በዋናነት በ `CSSStyleSheet` እና `adoptedStyleSheets` በኩል ያስገባል፣ የማይደግፍ ከሆነ ወደ `<style>` ኖድ ዝቅ ብሎ ይጽፋል
- `cssLoad(url, doc = document)`：በመደበኛ የተደረገ URL መሠረት ድግግሞሽን ያስወግዳል፣ ወደ `document.head` `<link rel="stylesheet">` ይጨምራል

### clipWrite

ከ `@webc.site/web/clip.js` ይገባል፣ የአሳሹን `navigator.clipboard.writeText(text)` በመጥራት ጽሑፍ ይጽፋል።

### scrollBind

ከ `@webc.site/web/scroll.js` ይገባል：

- `scrollBind(root, view, inner, bar, si, is_h = false)`：በ `view` እና `inner` ላይ በማንዣበብ የሚጎተት ምናባዊ የመሸብለል አሞሌ `bar` / ተንሸራታች `si` ያስራል፣ በ `ResizeObserver` እና ጥቃቅን ተግባራት በኩል መጠኖችን በራስ-ሰር ያመሳስላል፣ `[sync, unmount]` የቁጥጥር ቱፕል ይመልሳል።
