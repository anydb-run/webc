# @webc.site/web

ब्राउझर-नैतिक DOM च्या minimal operation primitive लाइब्ररी; virtual DOM व runtime template parse overhead नाही.

सर्व interfaces [Lynx](https://lynxjs.org/) build mode मध्ये [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild) ने equivalent [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) node primitives कडे auto-map होतात.

## वापर

[basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/web/examples/basic.js) मधून demonstration:

```js
import { $add, $attr, $b, $cls, $div, $on, $style, $txt } from '@webc.site/web'
import { clipWrite } from '@webc.site/web/clip.js'

const TEXT = 'https://webc.site'

// click-copy action असलेला status bar माउंट करून unmount function परतवतो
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

## interfaces

### node निर्मिती

खालील functions संबंधित tag element तयार करतात, व रिकामा नसलेला `cls` दिला असता `className` set करतात:

- `$new(tag, cls)`: कोणत्याही tag नावाने element तयार करते
- `$div(cls)`, `$b(cls)`, `$span(cls)`, `$a(cls)`, `$img(cls)`: सामान्य semantic node तयार करतात
- `$scroll(cls)`: scroll container element तयार करते
- `$root()`: `document.body` परतवतो

### node operation

- `$txt(el, text)`: `textContent` set करते; `null` किंवा `undefined` दिल्यास रिकामी string ठेवते
- `$cls(el, cls)`: element च्या `className` वरून override करते
- `$attr(el, key, val)`: attribute value लिहिते; `val` `true` असल्यास रिकामी attribute लिहिते, `false`, `null` किंवा `undefined` असल्यास attribute काढून टाकते
- `$style(el, style_obj)`: inline style string किंवा direct style object merge पाठवतो
- `$add(parent, ...child_li)`: शेवटी batch मध्ये sub-node add करते
- `$ins(parent, child, ref)`: `ref` node आधी sub-node insert करते (`ref` वगळल्यास शेवटी add करते)
- `$rm(parent, child)`: parent node मधून दिलेल्या sub-node काढून टाकते

### event listeners

- `$on(el, evt, fn)`: event listener bind करून unbind function परतवतो; cross-platform एकसुरकटतेसाठी, event name `tap` आपोआप browser `click` मध्ये map होते
- `$esc(fn)`: `document.body` वर `keyup` मध्ये `Escape` key listen करते; सध्याचा focus `INPUT` किंवा `TEXTAREA` मध्ये असल्यास आधी blur करते, नाहीतर `fn()` trigger करते, व unbind function परतवतो

### css व cssLoad

`@webc.site/web/css.js` मधून import, स्वतंत्र bundle व online URL import करणाऱ्या component साठी auto style dedup mount करण्यासाठी:

- `css(txt, root = document)`: text content नुसार `root` मध्ये dedup, प्रथम `CSSStyleSheet` व `adoptedStyleSheets` मधून inject करते, support नसल्यास `<style>` node मध्ये write करते
- `cssLoad(url, doc = document)`: normalized URL नुसार dedup, `document.head` मध्ये `<link rel="stylesheet">` add करते

### clipWrite

`@webc.site/web/clip.js` मधून import, browser `navigator.clipboard.writeText(text)` वापरून text लिहिते.

### scrollBind

`@webc.site/web/scroll.js` मधून import:

- `scrollBind(root, view, inner, bar, si, is_h = false)`: `view` व `inner` वर hover-drag virtual scrollbar `bar` / slider `si` bind करते, `ResizeObserver` व microtask द्वारे आपोआप size sync करते, `[sync, unmount]` control tuple परतवतो.
