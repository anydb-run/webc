# @webc.site/web

ब्राउज़र के नेटिव DOM के लिए एक अत्यंत सरल ऑपरेशन प्रिमिटिव लाइब्रेरी, जिसमें वर्चुअल DOM और रनटाइम टेम्प्लेट पार्सिंग का कोई ओवरहेड नहीं है।

[Lynx](https://lynxjs.org/) बिल्ड मोड में सभी इंटरफ़ेस को [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild) द्वारा स्वचालित रूप से समतुल्य [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) नोड प्रिमिटिव्स में मैप किया जा सकता है।

## उपयोग

डेमो [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/web/examples/basic.js) से लिया गया है:

```js
import { $add, $attr, $b, $cls, $div, $on, $style, $txt } from '@webc.site/web'
import { clipWrite } from '@webc.site/web/clip.js'

const TEXT = 'https://webc.site'

// क्लिक करने पर कॉपी होने वाले स्टेटस बार को माउंट करें और अनमाउंट फ़ंक्शन लौटाएँ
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

## इंटरफ़ेस

### नोड निर्माण

निम्नलिखित फ़ंक्शन संबंधित टैग एलिमेंट बनाते हैं, और यदि `cls` गैर-रिक्त है तो `className` सेट करते हैं:

- `$new(tag, cls)`: किसी भी टैग नाम के अनुसार एलिमेंट बनाता है
- `$div(cls)`、`$b(cls)`、`$span(cls)`、`$a(cls)`、`$img(cls)`: सामान्यतः उपयोग किए जाने वाले सिमेंटिक नोड बनाते हैं
- `$scroll(cls)`: स्क्रॉल करने योग्य कंटेनर एलिमेंट बनाता है
- `$root()`: `document.body` लौटाता है

### नोड ऑपरेशन

- `$txt(el, text)`: `textContent` सेट करता है; यदि `null` या `undefined` पास किया जाता है, तो इसे एक खाली स्ट्रिंग में बदल देता है
- `$cls(el, cls)`: एलिमेंट के `className` को ओवरराइट करता है
- `$attr(el, key, val)`：एट्रिब्यूट का मान लिखें; जब `val` `true` हो, तो खाली एट्रिब्यूट लिखें, और जब `val` `false`, `null` या `undefined` हो, तो एट्रिब्यूट हटा दें।
- `$style(el, style_obj)`：इनलाइन स्टाइल स्ट्रिंग्स या सीधे स्टाइल ऑब्जेक्ट्स को मर्ज करने का समर्थन करता है
- $add(parent, ...child_li)：अंत में बैच में सब-नोड्स जोड़ें
- `$ins(parent, child, ref)`：`ref` नोड से पहले सब-नोड डालें (यदि `ref` छोड़ दिया जाए तो अंत में जोड़ें)
- `$rm(parent, child)`：पैरेंट नोड से निर्दिष्ट सब-नोड हटाएँ

### इवेंट लिसनिंग

- `$on(el, evt, fn)`：इवेंट लिसनर को बाइंड करता है और अनबाइंड करने वाला फ़ंक्शन लौटाता है; क्रॉस-प्लेटफ़ॉर्म एकीकरण के लिए, इवेंट नाम `tap` को स्वचालित रूप से ब्राउज़र के `click` में मैप किया जाता है
- `$esc(fn)`: `document.body` पर `keyup` इवेंट के लिए `Escape` की को लिसन करता है; यदि फ़ोकस वर्तमान में `INPUT` या `TEXTAREA` के अंदर है, तो पहले ब्लर इवेंट निष्पादित करता है, अन्यथा `fn()` को ट्रिगर करता है और अनबाइंडिंग फ़ंक्शन लौटाता है।

### css और cssLoad

`@webc.site/web/css.js` से इम्पोर्ट करें, ताकि स्वतंत्र पैकेजिंग और ऑनलाइन URL इम्पोर्ट किए गए कंपोनेंट्स द्वारा स्टाइल का स्वचालित माउंटिंग और डुप्लीकेशन रोका जा सके:

- `css(txt, root = document)` टेक्स्ट की सामग्री के अनुसार `root` से डुप्लिकेट हटाता है, पहले `CSSStyleSheet` और `adoptedStyleSheets` के माध्यम से इंजेक्ट करने का प्रयास करता है, और यदि समर्थित नहीं है तो `<style>` नोड में लिखने के लिए डाउनग्रेड हो जाता है
- `cssLoad(url, doc = document)`：मानकीकृत URL के आधार पर डुप्लिकेट हटाएँ और `document.head` में `<link rel="stylesheet">` जोड़ें

### clipWrite

`@webc.site/web/clip.js` से इम्पोर्ट करें, ब्राउज़र के `navigator.clipboard.writeText(text)` को कॉल करके टेक्स्ट लिखें।

### scrollBind

`@webc.site/web/scroll.js` से आयात करें:

- `scrollBind(root, view, inner, bar, si, is_h = false)`：`view` और `inner` पर होवर-ड्रैग वर्चुअल स्क्रॉलबार `bar` / स्लाइडर `si` को बाइंड करता है, `ResizeObserver` और माइक्रो-टास्क के माध्यम से आकार को स्वचालित रूप से सिंक करता है, और कंट्रोल टपल `[sync, unmount]` लौटाता है।
