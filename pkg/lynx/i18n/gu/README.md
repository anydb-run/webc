# @webc.site/lynx

React વગરનું [Lynx](https://lynxjs.org/) ની નીચ્ચ-સ્તર Element PAPI વૉપલિંગ અને દ્વિ-થ્રેડ બહુભાષાઇ બ્રિજ લાઇબ્રેરી.

[@webc.site/web](https://www.npmjs.com/package/@webc.site/web) સાથે સુસંગત સિગ્નેચર ધરાવતા નોડ પ્રિમિટિવ્સ પૂરા પાડે છે, જેથી એક જ કમ્પોન્ટ કોડ ફ્રેમવર્ક રનટાઇમ સ્તર વગર સીધો `main.lynx.bundle` તરીકે કંપાઇલ થઈ શકે.

## વાપરવા

[basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/lynx/examples/basic.js) માંથી ડેમો:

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

// ક્રોસ-પ્લેટફોર્મ કાઉન્ટર વ્યૂને Lynx પેજના રૂટ નોડ પર મઉન્ટ કરવું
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

મેઇન થ્રેડ અને બેકગ્રાઉન્ડ થ્રેડ શરૂ થતી વખતે અલગ અલગ `mtsI18nBind`, `btsI18nBind` અને `eventDispatch` જોડાવીને રેન્ડરિંગ અને ઓન-ડિમાન્ડ ફેચિંગ પૂર્ણ કરી શકાય:

```js
globalThis.__webcEvent = eventDispatch
```

## ઇન્ટરફેસ

### નોડ અને ઈવેન્ટ પ્રિમિટિવ્સ

ડિફોલ્ટ એન્ટ્રી Web પહારુની સાથે સુસંગત સિગ્નેચર ધરાવતા પ્રિમિટિવ્સના સમૂહનું એક્સપોર્ટ કરે છે:

- નોડ રચના: `$new`, `$div`, `$b`, `$span`, `$a` (`__CreateView` / `__CreateText` / `__CreateElement` તરફ મેપ્ડ), `$img` (`__CreateImage`), `$scroll` (`__CreateScrollView`) અને `$root()`
- નોડ અપડેટ: `$txt(el, text)` (આંતરિક રીતે `WeakMap` દ્વારા `__CreateText` અને `__CreateRawText` જાળવે છે અને મિક્રોટેસ્ક રિફ્રેશમાં મેર્જ કરે છે), `$cls`, `$attr`, `$style`, `$add`, `$ins`, `$rm`
- ઈવેન્ટ મિકેનિઝમ: `$on(el, evt, fn)` ટોકન અને કૉલબેક સેટ પર આધારિત રીતે `__AddEvent` નું મલ્ટીપ્લેક્સિંગ કરે છે (`click` ને `tap` તરફ મેપ કરે છે); `eventDispatch(token, evt_data)` ગ્લોબલ એન્ટ્રી થી ફોરવર્ડ થઈ નોંધાયેલા કૉલબેક ટ્રિગર કરે છે
- પ્લેસહોલ્ડર કમ્પેટિબિલિટી: `$esc()` નો-ઓપ અનબાઇંડ ફંક્શન પરત કરે છે, જેથી બિઝનેસ અનશરતી કૉલ કરી શકે

### પેજ લાઈફસિકલ અને રિફ્રેશ

`@webc.site/lynx/page.js` માંથી ઇમ્પોર્ટ કરો:

- `pageInit(page)`: પેજના રૂટ નોડ `PAGE` અને `__GetElementUniqueID` ઓળખ નોંધે છે
- `renderFlagSet(flag)`: શું પ્રથમ ફ્રેમ સિંકરોનસ રેન્ડરિંગ તબક્કામાં છીએ તે નોંધે છે, જે દરમિયાન વધારાનું મિક્રોટેસ્ક રિફ્રેશ કોયર કરવામાં આવતું નથી
- `flushSchedule()` / `flushNow()`: મિક્રોટેસ્ક દ્વારા ઘણી DOM પ્રિમિટિવ ફેરફારો મેર્જ કરે છે, સમયે `__FlushElementTree` કૉલ કરે છે

### દ્વિ-થ્રેડ ભાષા પેક બ્રિજ

`@webc.site/lynx/bridge.js` માંથી ઇમ્પોર્ટ કરો (કોન્સ્ટન્ટ નામ `MSG_I18N_LOAD`, `MSG_I18N_DATA` `const.js` માં વ્યાખ્યાયિત છે):

- `mtsI18nBind(onMessage, i18nApply)`: મેઇન થ્રેડમાં `webc:i18n:data` માટે લિસન કરે છે, ભાષા પેક મળ્યા પછી રનટાઇમ કેશમાં લખે છે અને પેજ રિફ્રેશ ટ્રિગર કરે છે
- `btsI18nBind(page, lang_map, fetchFn = globalThis.fetch)`: બેકગ્રાઉન્ડ થ્રેડમાં `webc:i18n:load` માટે લિસન કરે છે, `lang_map` પ્રમાણે અનુરૂપ ભાષાનું કોમ્પૅક્ટ JSON પેક રિક્વેસ્ટ કરે છે અને મેઇન થ્રેડ પર પાછું મોકલે છે

### clipWrite

`@webc.site/lynx/clip.js` માંથી ઇમ્પોર્ટ કરે છે, `globalThis.NativeModules?.bridge?.send('clipboard:write', text)` દ્વારા હોસ્ટ પર ક્લિપબોર્ડ કંટેન્ટ લખે છે.

### scrollBind

`@webc.site/lynx/scroll.js` માંથી ઇમ્પોર્ટ કરો:

- `scrollBind(root, view, _inner, bar, si, is_h = false)`: `scroll-view` સ્ક્રોલ ડિરેક્શન સેટ કરે છે અને સિસ્ટમ સ્ક્રોલબાર છુપાવે છે, `scroll` અને `contentsizechanged` ઈવેન્ટ્સ લિસન કરીને સ્લાઈડર પોઝિશન અને ઓપેસિટી સિંક કરે છે, `[sync, unmount]` પરત કરે છે.
