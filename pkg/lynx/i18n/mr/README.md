# @webc.site/lynx

React शिवाय [Lynx](https://lynxjs.org/) च्या अंतर्निहित Element PAPI चे रॅपिंग आणि द्वि-थ्रेड बहुभाषिक ब्रिजिंग लायब्ररी.

[@webc.site/web](https://www.npmjs.com/package/@webc.site/web) शी सही असलेली नोड प्रिमिटिव्ह्हे प्रदान करते, ज्यामुळे समान कंपोनेंट कोड फ्रेमवर्क रनटाइम लेयरशिवाय थेट `main.lynx.bundle` मध्ये संकलित केला जाऊ शकतो.

## वापर

डेमो [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/lynx/examples/basic.js) वरून:

```js
import {
  $add,
  $b,
  $cls,
  $div,
  $on,
  $txt,
  eventDispatch
} from '@webc.site/lynx'
import { pageInit, renderFlagSet } from '@webc.site/lynx/page.js'

// क्रॉस-प्लॅटफॉर्म काउंटर व्ह्यू Lynx पेजच्या रूट नोडवर माउंट करा
const mount = (page) => {
  let count = 0
  const box = $div('Counter'),
    btn = $b('Btn'),
    label = $div('Label')

  $txt(btn, 'Add')
  $txt(label, 'Count: 0')
  $add(box, btn, label)
  $add(page, box)

  const unTap = $on(btn, 'tap', () => {
    ++count
    $cls(box, 'Counter Active')
    $txt(label, 'Count: ' + count)
  })

  return () => {
    unTap()
  }
}

export default mount
```

मुख्य थ्रेड आणि बॅकग्राउंड थ्रेड सुरू होताना अनुक्रमे `mtsI18nBind`, `btsI18nBind` आणि `eventDispatch` जोडून रेंडरिंग आणि मागणीनुसार फेचिंग पूर्ण करता येते:

```js
globalThis.__webcEvent = eventDispatch
```

## इंटरफेस

### नोड आणि इव्हेंट प्रिमिटिव्ह्हे

डीफॉल्ट एंट्री Web बाजूशी सही असलेल्या प्रिमिटिव्हचा संच एक्सपोर्ट करते:

- नोड निर्मिती: `$new`, `$div`, `$b`, `$span`, `$a` (`__CreateView` / `__CreateText` / `__CreateElement` वर मॅप केलेले), `$img` (`__CreateImage`), `$scroll` (`__CreateScrollView`) आणि `$root()`
- नोड अपडेट: `$txt(el, text)` (आंतरिकरित्या `WeakMap` नुसार `__CreateText` आणि `__CreateRawText` राखून मायक्रोटास्क रिफ्रेशमध्ये विलीन करते), `$cls`, `$attr`, `$style`, `$add`, `$ins`, `$rm`
- इव्हेंट यंत्रणा: `$on(el, evt, fn)` टोकन आणि कॉलबॅक संचाच्या आधारे `__AddEvent` चे मल्टिप्लेक्सिंग करते (`click` ला `tap` वर मॅप करते); `eventDispatch(token, evt_data)` ग्लोबल एंट्रीद्वारे फॉरवर्ड करून नोंदणीकृत कॉलबॅक ट्रिगर करते
- प्लेसहोल्डर सुसंगतता: `$esc()` नो-ऑप अनबाइंड फंक्शन परत करते, जेणेकरून व्यवसाय बिनशर्त कॉल करू शकेल

### पेज जीवनचक्र आणि रिफ्रेश

`@webc.site/lynx/page.js` वरून इम्पोर्ट करा:

- `pageInit(page)`: पेजचा रूट नोड `PAGE` आणि `__GetElementUniqueID` ओळख नोंदवते
- `renderFlagSet(flag)`: पहिल्या फ्रेमच्या सिंक रेंडरिंग टप्प्यात आहे का हे चिन्हांकित करते, या काळात अतिरिक्त मायक्रोटास्क रिफ्रेश रांगेत ठेवले जात नाहीत
- `flushSchedule()` / `flushNow()`: मायक्रोटास्कद्वारे अनेक DOM प्रिमिटिव्ह बदल एकत्र करून एकत्रितपणे `__FlushElementTree` कॉल करते

### द्वि-थ्रेड भाषा पॅक ब्रिजिंग

`@webc.site/lynx/bridge.js` वरून इम्पोर्ट करा (स्थिरांक नावे `MSG_I18N_LOAD`, `MSG_I18N_DATA` `const.js` मध्ये परिभाषित):

- `mtsI18nBind(onMessage, i18nApply)`: मुख्य थ्रेडवर `webc:i18n:data` ऐकते, भाषा पॅक प्राप्त झाल्यावर रनटाइम कॅशेमध्ये लिहून पेज रिफ्रेश ट्रिगर करते
- `btsI18nBind(page, lang_map, fetchFn = globalThis.fetch)`: बॅकग्राउंड थ्रेडवर `webc:i18n:load` ऐकते, `lang_map` नुसार संबंधित भाषेचा कॉम्पॅक्ट JSON पॅकची विनंती करते आणि मुख्य थ्रेडला परत पाठवते

### clipWrite

`@webc.site/lynx/clip.js` वरून इम्पोर्ट करा, `globalThis.NativeModules?.bridge?.send('clipboard:write', text)` द्वारे होस्टकडे क्लिपबोर्ड सामग्री लिहा.

### scrollBind

`@webc.site/lynx/scroll.js` वरून इम्पोर्ट करा:

- `scrollBind(root, view, _inner, bar, si, is_h = false)`: `scroll-view` ची स्क्रोल दिशा सेट करते आणि सिस्टम स्क्रोलबार लपवते, `scroll` आणि `contentsizechanged` इव्हेंट ऐकून स्लायडरची स्थिती आणि पारदर्शकता सिंक करते, `[sync, unmount]` परत करते.
