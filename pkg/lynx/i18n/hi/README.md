# @webc.site/lynx

React-रहित [Lynx](https://lynxjs.org/) की आधारभूत Element PAPI रैपर और द्वि-थ्रेड बहुभाषी ब्रिज लाइब्रेरी।

[@webc.site/web](https://www.npmjs.com/package/@webc.site/web) के हस्ताक्षरों से संगत नोड प्राइमिटिव प्रदान करता है, जिससे उसी कंपोनेंट कोड को फ्रेमवर्क रनटाइम परत के बिना सीधे `main.lynx.bundle` में संकलित किया जा सकता है।

## उपयोग

चित्रण [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/lynx/examples/basic.js) से:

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

// क्रॉस-प्लेटफ़ॉर्म काउंटर व्यू को Lynx पेज मूल नोड से जोड़ता है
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

मुख्य थ्रेड और बैकग्राउंड थ्रेड की प्रारंभ पर अलग-अलग `mtsI18nBind`, `btsI18nBind` और `eventDispatch` जोड़कर रेंडरिंग और पर-माँग लोडिंग पूरी की जा सकती है:

```js
globalThis.__webcEvent = eventDispatch
```

## इंटरफ़ेस

### नोड और इवेंट प्राइमिटिव

डिफ़ॉल्ट एंट्री वेब साइड के हस्ताक्षरों से संगत प्राइमिटिव संग्रह निर्यात करती है:

- नोड निर्माण: `$new`, `$div`, `$b`, `$span`, `$a` (मैप `__CreateView` / `__CreateText` / `__CreateElement` पर), `$img` (`__CreateImage`), `$scroll` (`__CreateScrollView`) और `$root()`
- नोड अपडेट: `$txt(el, text)` (अंतर्निहित रूप में `WeakMap` के आधार पर `__CreateText` और `__CreateRawText` का रखरखाव कर मिक्रोटैस्क रीफ़्रेश में मिलाया जाता है), `$cls`, `$attr`, `$style`, `$add`, `$ins`, `$rm`
- इवेंट मехानिज़्म: `$on(el, evt, fn)` टोकन और कॉलबैक संग्रह के आधार पर `__AddEvent` का मल्टीप्लेक्सिंग करती है (`click` को `tap` में मैप किया जाता है); `eventDispatch(token, evt_data)` ग्लोबल एंट्री से प्रस्थान कर रजिस्टर्ड कॉलबैक ट्रिगर करता है
- स्थान-संगतता: `$esc()` एक no-op अनबाइंड फ़ंक्शन लौटाता है, जिससे बिज़नेस को अनुशर्ति-रहित कॉल करने में सुविधा होती है

### पेज लाइफ़साइकल और रीफ़्रेश

`@webc.site/lynx/page.js` से आयात करें:

- `pageInit(page)`: पेज मूल नोड `PAGE` और `__GetElementUniqueID` पहचान दर्ज करता है
- `renderFlagSet(flag)`: संकेत करता है कि पहले फ़्रेम सिंक रेंडरिंग चरण में है या नहीं; इस दौरान अतिरिक्त मिक्रोटैस्क रीफ़्रेश कतार में नहीं रखा जाता
- `flushSchedule()` / `flushNow()`: मिक्रोटैस्क के जरिए कई DOM प्राइमिटिव परिवर्तन मिलाकर `__FlushElementTree` को एकसुरूप कॉल किया जाता है

### द्वि-थ्रेड भाषा पैक ब्रिज

`@webc.site/lynx/bridge.js` से आयात करें (संव्युत्त नाम `MSG_I18N_LOAD`, `MSG_I18N_DATA` `const.js` में परिभाषित हैं):

- `mtsI18nBind(onMessage, i18nApply)`: मुख्य थ्रेड पर `webc:i18n:data` की निगरानी करता है; भाषा पैक प्राप्त होने पर रनटाइम कैश में लिखा जाता है और पेज रीफ़्रेश ट्रिगर होता है
- `btsI18nBind(page, lang_map, fetchFn = globalThis.fetch)`: बैकग्राउंड थ्रेड पर `webc:i18n:load` की निगरानी करता है, `lang_map` के अनुसार संगत भाषा का सघन JSON पैक अनुरोधित कर मुख्य थ्रेड को वापस भेजता है

### clipWrite

`@webc.site/lynx/clip.js` से आयात करें, `globalThis.NativeModules?.bridge?.send('clipboard:write', text)` के जरिए होस्ट में क्लिपबोर्ड सामग्री लिखी जाती है।

### scrollBind

`@webc.site/lynx/scroll.js` से आयात करें:

- `scrollBind(root, view, _inner, bar, si, is_h = false)`: `scroll-view` स्क्रॉल दिशा सेट करता है और सिस्टम स्क्रॉलबार छिपाता है, `scroll` और `contentsizechanged` इवेंट की निगरानी कर स्लाइडर स्थिति और पारदर्शिता समन्वय करता है, `[sync, unmount]` लौटाता है।
