# @webc.site/web

ब्राउजर नेटिभ DOM ले न्यूनतम सञ्चालन प्रिमिटिभ लाइब्रेरी, भर्चुअल DOM र रनटाइम्पल टेम्प्लेट पार्सिङ खर्चविहीन।

सबै इन्टरफेसहरू [Lynx](https://lynxjs.org/) बिल्ड मोडमा [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild) ले स्वतः समतुल्य [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) नोड प्रिमिटिभमा चित्रित गर्न सक्छ।

## प्रयोग

प्रदर्शन [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/web/examples/basic.js) बाट लिइएको छ:

```js
import { $add, $attr, $b, $cls, $div, $on, $style, $txt } from '@webc.site/web'
import { clipWrite } from '@webc.site/web/clip.js'

const TEXT = 'https://webc.site'

// क्लिक-कपी क्रियासहितको स्थिति पट्टी मउन्ट गरी अनमौन्ट फलन फिर्ता दिन्छ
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

## इन्टरफेस

### नोड सिर्जना

तलका फलनहरू संगत ट्याग तत्वहरू सिर्जना गर्छन्, र खाली नभएको `cls` पेश गर्दा `className` सेट गर्छन्:

- `$new(tag, cls)`: कुनै पनि ट्याग नाम अनुसार तत्व सिर्जना गर्दछ
- `$div(cls)`, `$b(cls)`, `$span(cls)`, `$a(cls)`, `$img(cls)`: सामान्य सेमेन्टिक नोडहरू सिर्जना गर्छन्
- `$scroll(cls)`: स्क्रोल कन्टेनर तत्व सिर्जना गर्दछ
- `$root()`: `document.body` फिर्ता दिन्छ

### नोड सञ्चालन

- `$txt(el, text)`: `textContent` सेट गर्दछ; `null` वा `undefined` पेश गर्दा खाली स्ट्रिङ राख्दछ
- `$cls(el, cls)`: तत्वको `className` माथि लेख्छ
- `$attr(el, key, val)`: गुण मान लेख्छ; `val` `true` हुँदा खाली गुण लेख्छ, `false`, `null` वा `undefined` हुँदा गुण हटाउँछ
- `$style(el, style_obj)`: इनलाइन स्टाइल स्ट्रिङ वा सिधै स्टाइल वस्तु मर्ज गर्नुको समर्थन गर्छ
- `$add(parent, ...child_li)`: अन्त्यमा ब्याचमा सन्तति नोडहरू जोड्छ
- `$ins(parent, child, ref)`: `ref` नोड अघि सन्तति नोड चार्छ (`ref` छोड्दा अन्त्यमा जोड्छ)
- `$rm(parent, child)`: पिता नोडबाट निर्दिष्ट सन्तति नोड हटाउँछ

### इभेन्ट श्रोतता

- `$on(el, evt, fn)`: इभेन्ट श्रोतता बाइन्ड गरी अनबाइन्ड फलन फिर्ता दिन्छ; क्रास-एन्ड एकरूपताको लागि, इभेन्ट नाम `tap` स्वतः ब्राउजर `click` मा चित्रित हुन्छ
- `$esc(fn)`: `document.body` मा `keyup` को `Escape` कुञ्जी श्रोता गर्छ; यदि वर्तमान फोकस `INPUT` वा `TEXTAREA` भित्र छ भने पहिले ब्लर गर्छ, अन्यथा `fn()` प्रेरित गर्छ, र अनबाइन्ड फलन फिर्ता दिन्छ

### css र cssLoad

`@webc.site/web/css.js` बाट आयात गरिएको, स्वतन्त्र ब्यान्डलिङ र अनलाइन URL आयात कम्पोनेन्टका लागि स्वतः मउन्ट गरिएका डुप्लिकेट-मुक्त स्टाइलहरू प्रदान गर्छ:

- `css(txt, root = document)`: पाठ सामग्री अनुसार `root` मा डुप्लिकेट हटाउँछ, `CSSStyleSheet` र `adoptedStyleSheets` मार्फत प्राथमिकतापूर्वक इनजेक्ट गर्छ, समर्थन नभएको अवस्थामा `<style>` नोडमा लेख्न खम्झोर्छ
- `cssLoad(url, doc = document)`: सामान्यीकृत URL अनुसार डुप्लिकेट हटाउँछ, `document.head` मा `<link rel="stylesheet">` जोड्छ

### clipWrite

`@webc.site/web/clip.js` बाट आयात गरिएको, ब्राउजर `navigator.clipboard.writeText(text)` कल गरी पाठ लेख्छ।

### scrollBind

`@webc.site/web/scroll.js` बाट आयात गरिएको:

- `scrollBind(root, view, inner, bar, si, is_h = false)`: `view` र `inner` मा होभर-ड्र्याग भर्चुअल स्क्रोल बर `bar` / स्लाइडर `si` बाइन्ड गर्छ, `ResizeObserver` र माइक्रोटास्क मार्फत आकार स्वतः सिङ्क गर्छ, `[sync, unmount]` कन्ट्रोल टुपल फिर्ता दिन्छ।
