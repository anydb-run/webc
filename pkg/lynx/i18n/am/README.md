# @webc.site/lynx

React ከሌለው [Lynx](https://lynxjs.org/) የመሠረት Element PAPI ማሸጊያ እና የሁለት-ቀስት ባለብዙ ቋንቋ ድልድይ ላይብራሪ።

ከ [@webc.site/web](https://www.npmjs.com/package/@webc.site/web) ጋር ተመሳሳይ ፊርማ ያላቸውን የኖድ ፕሪሚቲቮች በማቅረብ፣ ተመሳሳይ የክፍል ኮድ በፍሬምወርክ የሥራ ንብረት ሳይኖር በቀጥታ ወደ `main.lynx.bundle` እንዲቀረጽ ያስችላል።

## አጠቃቀም

ምሳሌው ከ [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/lynx/examples/basic.js) የተወሰደ ነው፦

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

// በባለብዙ መድረኮች ላይ የሚሠራውን የቆጣሪ እይታ ወደ Lynx ገጽ መሠረት ኖድ ያስግቡ።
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

ዋናው ቀስት እና የጀርባ ቀስት ሲጀምሩ፣ ሪንደሪንግን እና በፍላጎት ጭነትን ለማጠናቀቅ በተናጠል `mtsI18nBind`፣ `btsI18nBind` እና `eventDispatch`ን ማገናኘት ይቻላል።

```js
globalThis.__webcEvent = eventDispatch
```

## መገናኛዎች

### የኖድ እና የኢቨንት ፕሪሚቲቮች

የነባሪ መግቢያው ከዌብ ወገን ጋር ተመሳሳይ ፊርማ ያላቸውን የፕሪሚቲቭ ስብስብ ያውጣል።

- የኖድ ማፍራት፦ `$new`፣ `$div`፣ `$b`፣ `$span`፣ `$a`（ወደ `__CreateView` / `__CreateText` / `__CreateElement` ይመለከታል）፣ `$img`（`__CreateImage`）፣ `$scroll`（`__CreateScrollView`）እና `$root()`
- የኖድ ማዘመን፦ `$txt(el, text)`（በውስጡ `__CreateText` እና `__CreateRawText`ን በ `WeakMap` አማካይነት በመጠበቅ በሙከራ ማሻሻያ ውስጥ ያዋህዳል）፣ `$cls`፣ `$attr`፣ `$style`፣ `$add`፣ `$ins`፣ `$rm`
- የኢቨንት ዘዴ፦ `$on(el, evt, fn)` በታከን እና በካልባክ ስብስብ ላይ በመመርኮዝ `__AddEvent`ን በብዙ መንገድ ያከፋፍላል（`click`ን ወደ `tap` ይመለከታል）፤ `eventDispatch(token, evt_data)` በአጠቃላይ መግቢያው አማካይነት ወደተመዘገቡ ካልባኮች የሚላክ እና የሚነሳ ነው።
- `$esc()` ባለሥራነት የሌለው የመገለል ፋንክሽንን ይመልሳል፤ ይህም ሥራዎች ያለምንም ሁኔታ እንዲጠሩ ያስችላል

### የገጽ የሕይወት ዑደት እና ማሻሻያ

ከ `@webc.site/lynx/page.js` ይወሰዳል፦

- `pageInit(page)`፦ የገጹን መሠረታዊ ኖድ `PAGE` እና የ `__GetElementUniqueID` መለያ ይመዘግባል
- `renderFlagSet(flag)`፦ በመጀመሪያ ፍሬም የተመሳሳይ ማሳየት ደረጃ ላይ መሆኑን ያመለክታል፤ በዚህ ጊዜ ተጨማሪ የማይክሮ ተልዕኮዎችን ለማሻሻያ አይጠራም
- `flushSchedule()` / `flushNow()`፦ በማይክሮ ተልዕኮዎች በኩል ብዙ የDOM መሠረታዊ ለውጦችን ያዋህዳል፣ ከዚያም `__FlushElementTree`ን በአንድ ጊዜ ይጠራል

### የሁለት-ሰራዊት ቋንቋ ፓኬጅ ድልድይ

ከ `@webc.site/lynx/bridge.js` ያስገቡ (ቋሚዎቹ `MSG_I18N_LOAD` እና `MSG_I18N_DATA` በ `const.js` ውስጥ ተገልጸዋል)፦

- `mtsI18nBind(onMessage, i18nApply)`：በዋናው ቴራድ `webc:i18n:data`ን ይከታተላል፤ የቋንቋ ጥቅል ከተቀበለ በኋላ በሩጫ ጊዜ ካሸ ውስጥ ይጽፈዋል እናም የገጹን እንደገና ማጣራት ያነሳሳል
- `btsI18nBind(page, lang_map, fetchFn = globalThis.fetch)`：በጀርባ ቴራድ `webc:i18n:load`ን ይከታተላል፣ በ`lang_map` መሠረት ተጓዳኝ ቋንቋ የተዘጋጀውን ቀላል JSON ፓኬጅ ይጠይቃል እና ወደ ዋናው ቴራድ ይመልሰዋል

### clipWrite

ከ `@webc.site/lynx/clip.js` ወደ ውስጥ ያስገቡ፣ `globalThis.NativeModules?.bridge?.send('clipboard:write', text)` በመጠቀም ወደ አስተናጋጁ የክሊፕቦርዱን ይዘት ይጻፉ።

### scrollBind

ከ `@webc.site/lynx/scroll.js` ይያዙ:

- `scrollBind(root, view, _inner, bar, si, is_h = false)`: የ`scroll-view` ማሸፋፊያ አቅጣጫን ያዋቅሙ፣ የስርዓትን ማሸፋፊያ ደብላ ያዝብፉ፤ `scroll` እና `contentsizechanged` ክስተቶችን ይጎትተው የሞባይል ፎቃ ለገጽታን እና የግልጽነት መጠንን ሲንክሮናይዝ ያድርጋሉ፤ ውጤት `[sync, unmount]` ነው።
