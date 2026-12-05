# @webc.site/lynx

React లేని [Lynx](https://lynxjs.org/) క్రిందిస్థాయి Element PAPI వాపర్ మరియు డ్యూల్-థ్రెడ్ బహుభాషా బ్రిడ్జ్ లైబ్రరీ.

[@webc.site/web](https://www.npmjs.com/package/@webc.site/web) సైగ్నెచర్‌తో సమానమైన నోడ్ ప్రైమిటివ్‌లు అందించి, ఫ్రేమ్‌వర్క్ రన్‌టైమ్ పొర లేకుండా ఒకే కోమ్పొనెంట్ కోడ్‌ను ప్రత్యక్షంగా `main.lynx.bundle` గా కంపైల్ చేయగలుగుతుంది.

## ఉపయోగం

[basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/lynx/examples/basic.js) నుండి డెమో:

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

// క్రాస్-ప్లాట్‌ఫామ్ కౌంటర్ వ్యూను Lynx పేజీ రూట్ నోడ్‌కు మౌంట్ చేయడం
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

మెయిన్ త్రెడ్ మరియు బ్యాక్‌గ్రౌండ్ త్రెడ్ ప్రారంభ సమయంలో వరుసగా `mtsI18nBind`, `btsI18nBind` మరియు `eventDispatch` ను అటాచ్ చేయడం ద్వారా రెండరింగ్ మరియు అవసరం వచ్చినప్పుడు లాడింగ్ పూర్తి చేయవచ్చు:

```js
globalThis.__webcEvent = eventDispatch
```

## ఇంటర్‌ఫేస్

### నోడ్ మరియు ఈవెంట్ ప్రైమిటివ్‌లు

డిఫాల్ట్ ఎంట్రి Web వైపు సైగ్నెచర్‌తో సమానమైన ప్రైమిటివ్ సెట్‌ను ఎక్స్‌పోర్ట్ చేస్తుంది:

- నోడ్ సృష్టి: `$new`, `$div`, `$b`, `$span`, `$a` (`__CreateView` / `__CreateText` / `__CreateElement` కు మాప్), `$img` (`__CreateImage`), `$scroll` (`__CreateScrollView`) మరియు `$root()`
- నోడ్ అప్డేట్: `$txt(el, text)` (అంతర్గతంగా `WeakMap` ద్వారా `__CreateText` మరియు `__CreateRawText` నిర్వహించి మైక్రోటాస్క్ రీఫ్రెష్‌కు అనుబంధిస్తుంది), `$cls`, `$attr`, `$style`, `$add`, `$ins`, `$rm`
- ఈవెంట్ మెకనిజమ్: `$on(el, evt, fn)` టోకెన్ మరియు కాల్‌బ్యాక్ సెట్ ఆధారంగా `__AddEvent` ను మల్టీప్లాక్స్ చేస్తుంది (`click` ను `tap` గా మాప్ చేస్తుంది); `eventDispatch(token, evt_data)` గ్లోబల్ ఎంట్రి ద్వారా నమోదు చేయబడిన కాల్‌బ్యాక్‌లను ట్రిగర్ చేస్తుంది
- ప్లేస్‌హోల్డ్ర్ కంపాటిబిలిటీ: `$esc()` ఖాళీ నాప్ డి-బైండ్ ఫంక్షన్‌ను పాత్రస్తుంది, వ్యాపారం అబ్జెక్ట్‌గా కాల్ చేయడానికి సౌలభ్యం కోసం

### పేజీ లైఫ్‌సైకిల్ మరియు రీఫ్రెష్

`@webc.site/lynx/page.js` నుండి ఇంపోర్ట్ చేయండి:

- `pageInit(page)`: పేజీ రూట్ నోడ్ `PAGE` మరియు `__GetElementUniqueID` ఐడెంటిఫయర్‌ను నమోదు చేస్తుంది
- `renderFlagSet(flag)`: మొదటి ఫ్రేమ్ సింక్ రెండరింగ్ దశలో ఉన్నామో లేదా అని మార్క్ చేస్తుంది, ఆ దశలో అదనపు మైక్రోటాస్క్ వాటింగ్‌ను క్యూ చేయదు
- `flushSchedule()` / `flushNow()`: మైక్రోటాస్క్‌ల ద్వారా బహుళ DOM ప్రైమిటివ్ మార్పులను అనుబంధించి, ఐకతాపరిచి `__FlushElementTree` ను కాల్ చేస్తుంది

### డ్యూల్-థ్రెడ్ భాషా ప్యాక్ బ్రిడ్జ్

`@webc.site/lynx/bridge.js` నుండి ఇంపోర్ట్ చేయండి (కాంస్టెంట్ పేర్లు `MSG_I18N_LOAD`, `MSG_I18N_DATA` లు `const.js` లో నిర్వచించబడ్డాయి):

- `mtsI18nBind(onMessage, i18nApply)`: మెయిన్ త్రెడ్‌పై `webc:i18n:data` ను లిస్టన్ చేసి, భాషా ప్యాక్ అందుకున్న తర్వాత రన్‌టైమ్ కేషికి రాయడం మరియు పేజీ రీఫ్రెష్‌ను ట్రిగర్ చేయడం
- `btsI18nBind(page, lang_map, fetchFn = globalThis.fetch)`: బ్యాక్‌గ్రౌండ్ త్రెడ్‌పై `webc:i18n:load` ను లిస్టన్ చేసి, `lang_map` ప్రకారం అనుగుణ భాషకు కంపాక్ట్ JSON ప్యాక్‌ను అభ్యర్థించి మెయిన్ త్రెడ్‌కు పంపివేస్తుంది

### clipWrite

`@webc.site/lynx/clip.js` నుండి ఇంపోర్ట్ చేయబడుతుంది, `globalThis.NativeModules?.bridge?.send('clipboard:write', text)` ద్వారా హోస్ట్‌కు క్లిప్‌బోర్డ్ కంటెంట్ ను రాయడం.

### scrollBind

`@webc.site/lynx/scroll.js` నుండి ఇంపోర్ట్ చేయండి:

- `scrollBind(root, view, _inner, bar, si, is_h = false)`: `scroll-view` స్క్రోల్ దిశను సెట్ చేసి సిస్టమ్ స్క్రోల్‌బార్‌ను దాచుతుంది, `scroll` మరియు `contentsizechanged` ఈవెంట్‌లను లిస్టన్ చేసి స్లైడర్ పొజీషన్ మరియు ఓపేసిటీని సింక్ చేస్తుంది, `[sync, unmount]` ను పాత్రస్తుంది.
