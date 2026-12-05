# @webc.site/lynx

React बिनाको [Lynx](https://lynxjs.org/) को अन्तर्निहित Element PAPI प्याकेजिङ र डुअल-थ्रेड बहुभाषिक ब्रिज लाइब्रेरी।

@webc.site/web](https://www.npmjs.com/package/@webc.site/web) सँग समान सिग्नेचर भएका नोड प्रिमिटिभहरू उपलब्ध गराउँछ, जसले एउटै कम्पोनेन्ट कोडलाई फ्रेमवर्क रनटाइमबिनै प्रत्यक्ष रूपमा `main.lynx.bundle` मा कम्पाइल गर्न सक्षम बनाउँछ।

## प्रयोग

डेमो [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/lynx/examples/basic.js) बाट लिइएको हो:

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

// क्रस-प्लेटफर्म काउन्टर भ्यूलाई Lynx पृष्ठको रुट नोडमा माउन्ट गर्नुहोस्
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

मुख्य थ्रेड र ब्याकग्राउन्ड थ्रेड सुरु हुँदा क्रमशः `mtsI18nBind`, `btsI18nBind` र `eventDispatch` लाई जोडेर रेन्डरिङ तथा आवश्यकताअनुसार डेटा तान्ने काम पूरा गर्न सकिन्छ:

```js
globalThis.__webcEvent = eventDispatch
```

## इन्टरफेस

### नोड र इभेन्ट प्रिमिटिभहरू

डिफल्ट इन्ट्रीबाट Web पक्षसँग समान सिग्नेचर भएका प्रिमिटिभहरूको समुच्चय एक्सपोर्ट गरिन्छ:

- नोड सिर्जना: `$new`, `$div`, `$b`, `$span`, `$a` (`__CreateView` / `__CreateText` / `__CreateElement` मा म्याप हुन्छ), `$img` (`__CreateImage`), `$scroll` (`__CreateScrollView`) र `$root()`
- नोड अपडेट: `$txt(el, text)` (आन्तरिक रूपमा `WeakMap` मार्फत `__CreateText` र `__CreateRawText` को व्यवस्थापन गरी माइक्रो-टास्क रिफ्रेसमा एकीकृत गरिन्छ), `$cls`, `$attr`, `$style`, `$add`, `$ins`, `$rm`
- इभेन्ट संयन्त्र: `$on(el, evt, fn)` ले टोकन र कलब्याक समुच्चयका आधारमा `__AddEvent` को मल्टिप्लेक्सिङ गर्छ (`click` लाई `tap` मा म्याप गर्छ); `eventDispatch(token, evt_data)` ले विश्वव्यापी इन्ट्रीबाट दर्ता गरिएका कलब्याकहरू फरवार्ड गरी ट्रिगर गर्छ
- प्लेसहोल्डर अनुकूलता: `$esc()` ले खाली कार्य गर्ने अनबाइण्ड फङ्सन फर्काउँछ, जसले व्यावसायिक कोडलाई बिना सर्त कल गर्न सजिलो बनाउँछ

### पृष्ठको जीवनचक्र र रिफ्रेस

`@webc.site/lynx/page.js` बाट आयात गर्नुहोस्:

- `pageInit(page)`: पृष्ठको रुट नोड `PAGE` र `__GetElementUniqueID` पहिचान दर्ता गर्छ
- `renderFlagSet(flag)`: पहिलो फ्रेमको सिङ्क्रोनस रेन्डरिङ चरणमा रहेको वा नरहेको चिह्नित गर्छ; यस अवधिमा थप माइक्रो-टास्क रिफ्रेस कतारमा राखिँदैन
- `flushSchedule()` / `flushNow()`: माइक्रो-टास्कमार्फत DOM प्रिमिटिभका धेरै परिवर्तनहरूलाई एकीकृत गरी एकैचोटि `__FlushElementTree` कल गर्छ

### डुअल-थ्रेड भाषा-प्याक ब्रिजिङ

`@webc.site/lynx/bridge.js` बाट आयात गर्नुहोस् (स्थिराङ्क `MSG_I18N_LOAD` र `MSG_I18N_DATA` को परिभाषा `const.js` मा छ):

- `mtsI18nBind(onMessage, i18nApply)`: मुख्य थ्रेडमा `webc:i18n:data` लिसन गर्छ; भाषा-प्याक प्राप्त भएपछि रनटाइम क्यासमा लेखी पृष्ठ रिफ्रेस ट्रिगर गर्छ
- `btsI18nBind(page, lang_map, fetchFn = globalThis.fetch)`: ब्याकग्राउन्ड थ्रेडमा `webc:i18n:load` लिसन गर्छ, `lang_map` अनुसार सम्बन्धित भाषाको कम्प्याक्ट JSON प्याक अनुरोध गरी मुख्य थ्रेडमा फिर्ता पठाउँछ

### clipWrite

`@webc.site/lynx/clip.js` बाट आयात गरी `globalThis.NativeModules?.bridge?.send('clipboard:write', text)` मार्फत होस्टको क्लिपबोर्डमा सामग्री लेखिन्छ।

### scrollBind

`@webc.site/lynx/scroll.js` बाट आयात गर्नुहोस्:

- `scrollBind(root, view, _inner, bar, si, is_h = false)`: `scroll-view` को स्क्रोल दिशा सेट गरी प्रणालीको स्क्रोलबार लुकाउँछ, `scroll` र `contentsizechanged` इभेन्ट लिसन गरी स्लाइडरको स्थान तथा पारदर्शिता सिङ्क गर्छ, र `[sync, unmount]` फर्काउँछ।
