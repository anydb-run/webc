# @webc.site/web

బ్రౌజర్-నేటివ్ DOM కి అత్యంత కనిష్ఠ ఆపరేషన్ ప్రాథమికాల లైబ్రరీ; వర్చువల్ DOM మరియు రన్నైమ్ టెంప్లేట్ పర్సింగ్ ఖర్చు అనూహ్వితులు.

అన్ని ఇంటర్ఫేసులు [Lynx](https://lynxjs.org/) బిల్డ్ మోడ్‌లో [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild) ద్వారా సమానమైన [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) నోడ్ ప్రాథమికాలకు స్వయంచాలకంగా మ్యాప్ అవుతాయి.

## వినియోగం

నమూనా [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/web/examples/basic.js) నుండి:

```js
import { $add, $attr, $b, $cls, $div, $on, $style, $txt } from '@webc.site/web'
import { clipWrite } from '@webc.site/web/clip.js'

const TEXT = 'https://webc.site'

// క్లిక్-కాపీ చర్యతో స్టేట్ బార్‌ను మౌంట్ చేసి అన్‌మౌంట్ ఫంక్షన్‌ను తిరిగి అందిస్తుంది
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

## ఇంటర్ఫేసులు

### నోడ్ సృష్టించడం

క్రింది ఫంక్షన్లు అనుగుణమైన ట్యాగ్ ఎలిమెంట్‌లను సృష్టిస్తాయి, మరియు ఖాళీగా లేని `cls` అందించినప్పుడు `className`‌ను సెట్ చేస్తాయి:

- `$new(tag, cls)`: ఏదైనా ట్యాగ్ పేరుతో ఎలిమెంట్‌ను సృష్టించు
- `$div(cls)`, `$b(cls)`, `$span(cls)`, `$a(cls)`, `$img(cls)`: సాధారణ సెమెంట్టిక్ నోడ్‌లను సృష్టించు
- `$scroll(cls)`: స్క్రోల్ కంటైనర్ ఎలిమెంట్‌ను సృష్టించు
- `$root()`: `document.body`‌ను తిరిగి అందిస్తుంది

### నోడ్ ఆపరేషన్లు

- `$txt(el, text)`: `textContent`‌ను సెట్ చేస్తుంది; `null` లేదా `undefined` అందించినప్పుడు ఖాళీ స్ట్రింగ్‌ను సెట్ చేస్తుంది
- `$cls(el, cls)`: ఎలిమెంట్‌ యొక్క `className`‌ను ఆవరిస్తుంది
- `$attr(el, key, val)`: యాట్రిబ్యూట్ విలువను రాయు; `val` `true` అయినప్పుడు ఖాళీ యాట్రిబ్యూట్‌ను రాయు, `false`, `null` లేదా `undefined` అయినప్పుడు యాట్రిబ్యూట్‌ను తీసివేయు
- `$style(el, style_obj)`: ఇన్‌లైన్ స్టైల్ స్ట్రింగ్‌లను లేదా నేరుగా స్టైల్ ఆబ్జెక్ట్‌లను మర్జ్ చేయడానికి మద్దతు ఇస్తుంది
- `$add(parent, ...child_li)`: చివరకు బ్యాచ్‌గా సబ్‌నోడ్‌లను జోడిస్తుంది
- `$ins(parent, child, ref)`: `ref` నోడ్ ముందు సబ్‌నోడ్‌ను చొప్పిస్తుంది (`ref` మినహాయించినప్పుడు చివరకు జోడిస్తుంది)
- `$rm(parent, child)`: పేరెంట్ నోడ్ నుండి నిర్దిష్ట సబ్‌నోడ్‌ను తీసివేస్తుంది

### ఈవెంట్ లిస్టెనింగ్

- `$on(el, evt, fn)`: ఈవెంట్ లిస్నర్‌ను బైండ్ చేసి అన్‌బైండ్ ఫంక్షన్‌ను తిరిగి అందిస్తుంది; క్రాస్-ప్లాట్‌ఫారం ఏకీకరణ కోసం, ఈవెంట్ పేరు `tap` స్వయంచాలకంగా బ్రౌజర్ `click`‌కు మ్యాప్ అవుతుంది
- `$esc(fn)`: `document.body` లో `keyup` యొక్క `Escape` కీ‌ను లిస్టెన్ చేస్తుంది; ప్రస్తుత ఫోకస్ `INPUT` లేదా `TEXTAREA` లో ఉంటే ముందుగా బ్లర్ చేస్తుంది, లేకపోతే `fn()`‌ను ట్రిగర్ చేస్తుంది, మరియు అన్‌బైండ్ ఫంక్షన్‌ను తిరిగి అందిస్తుంది

### css మరియు cssLoad

`@webc.site/web/css.js` నుండి ఇంపోర్ట్ చేయబడుతుంది; స్వతంత బండింగ్ మరియు ఆన్‌లైన్ URL ఇంపోర్ట్ కాంపోనెంట్‌ల కోసం డ్యూప్లికేషన్-రీమూవ్డ్ స్టైల్‌లను స్వయంచాలకంగా మౌంట్ చేయడానికి:

- `css(txt, root = document)`: టెక్స్ట్ కంటెంట్ ఆధారంగా `root`‌పై డ్యూప్లికేషన్ తొలగిస్తుంది; ముందస్తుగా `CSSStyleSheet` మరియు `adoptedStyleSheets` ద్వారా ఇంజెక్ట్ చేస్తుంది, మద్దతు లేనప్పుడు `<style>` నోడ్‌లో రాయడానికి ఫాల్బ్యాక్ చేస్తుంది
- `cssLoad(url, doc = document)`: నార్మలైజ్డ్ URL ఆధారంగా డ్యూప్లికేషన్ తొలగిస్తుంది; `document.head`‌కు `<link rel="stylesheet">` జోడిస్తుంది

### clipWrite

`@webc.site/web/clip.js` నుండి ఇంపోర్ట్ చేయబడుతుంది; బ్రౌజర్ `navigator.clipboard.writeText(text)`‌ను కాల్ చేసి టెక్స్ట్‌ను రాయుతుంది.

### scrollBind

`@webc.site/web/scroll.js` నుండి ఇంపోర్ట్ చేయబడుతుంది:

- `scrollBind(root, view, inner, bar, si, is_h = false)`: `view` మరియు `inner`‌పై హోవర్-డ్రాగ్ వర్చువల్ స్క్రోల్‌బార్ `bar` / స్లాయ్డ్ `si`‌ను బైండ్ చేస్తుంది; `ResizeObserver` మరియు మైక్రోటాస్క్ ద్వారా పైపుడీలను స్వయంచాలకంగా సింక్ చేస్తుంది; `[sync, unmount]` కంట్రోల్ టుపుల్‌ను తిరిగి అందిస్తుంది.
