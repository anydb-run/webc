# @webc.site/lynx

React නොමැති [Lynx](https://lynxjs.org/) හි යටිතල Element PAPI ඇසුරු කිරීම සහ ද්වි-තැන්පත් බහු-භාෂා සේතු පොත්කම.

[@webc.site/web](https://www.npmjs.com/package/@webc.site/web) සමඟ අත්සන්ගත් සමාන නෝඩ් ප්‍රයිමිටිව් සපයන්න, එමඟින් එකම කොම්පොනන්ට් කේතය ෆ්‍රේම්වර්ක් රන්ටයක් නොමැතිව කෙළින්ම `main.lynx.bundle` බවට කompයිල් කළ හැකිය.

## භාවිතය

ප්‍රදර්ශනය [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/lynx/examples/basic.js) වෙතින් ලබාගත්තකි:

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

// ක්‍රොස්-ප්ලැට්ෆෝම් ගණන්කරණ දර්ශනය Lynx පිටුවේ මූල නෝඩයට මවුන්ට් කරන්න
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

ප්‍රධාන ත්‍රෙඩය සහ පසුබිම් ත්‍රෙඩය ආරම්භ වන විට, අදාළව `mtsI18nBind`, `btsI18nBind` සහ `eventDispatch` වෙත සම්බන්ධ වී රෙන්ඩරින් කිරීම සහ අවශ්‍යතාව අනුව දත්ත ලබාගැනීම සම්පූර්ණ කළ හැකිය:

```js
globalThis.__webcEvent = eventDispatch
```

## අතුරුමුහුණත

### නෝඩ් සහ ඉවෙන්ට් මූල පද

සම්මත ප්‍රවේශයෙන් Web පැත්තේ අත්සන් කිරීමට අනුරූප මූලික මාලාව අපනයනය කිරීම:

- නෝඩ් නිර්මාණය: `$new`、`$div`、`$b`、`$span`、`$a`（`__CreateView` / `__CreateText` / `__CreateElement` වෙත මැප් කෙරේ）、`$img`（`__CreateImage`）、`$scroll`（`__CreateScrollView`） සහ `$root()`
- නෝඩ් යාවත්කාලීන කිරීම: `$txt(el, text)` (අභ්‍යන්තරයේ `WeakMap` අනුව `__CreateText` සහ `__CreateRawText` පවත්වාගෙන ගොස්, මයික්‍රෝ-ටාස්ක් යාවත්කාලීන කිරීමට ඒකාබද්ධ කරයි), `$cls`, `$attr`, `$style`, `$add`, `$ins`, `$rm`
- සිදුවීම් යාන්ත්‍රණය: `$on(el, evt, fn)` ටෝකන සහ කල්බැක් එකතු කිරීම් මත පදනම්ව `__AddEvent` බහු-මාර්ගීකරණය කරයි (`click` වෙනුවට `tap` ලෙස සම්බන්ධ කරයි); `eventDispatch(token, evt_data)` සමස්ත ප්‍රවේශ ලක්ෂ්‍යයෙන් ප්‍රවර්තනය කර ලියාපදිංචි කළ කල්බැක් ක්‍රියාත්මක කරයි
- ස්ථානගත අනුකූලතාව: `$esc()` හිස් ක්‍රියාවක් ආපසු දෙන අන්බන්ධන-විසන්ධි ශ්‍රිතයක් ලබා දෙයි; එමඟින් ව්‍යාපාරික කේතයට කිසිදු කොන්දේසියකින් තොරව එය කැඳවිය හැකිය

### පිටුවේ ජීවන චක්‍රය සහ නැවුම් කිරීම

`@webc.site/lynx/page.js` වෙතින් ආයාත් කිරීම:

- `pageInit(page)`: පිටුවේ මූල නෝඩය වන `PAGE` සහ `__GetElementUniqueID` හඳුනාගැනීම ලේඛනය කරයි
- `renderFlagSet(flag)`: පළමු ෆ්‍රේම් සමකාලීන රෙන්ඩරින් අදියරේ පවතින බව සලකුණු කරයි; මෙම අදියරේදී අමතර මයික්‍රෝකාර්ය පෝලිම් මඟින් නැවුම් කිරීම් සිදු නොකෙරේ
- `flushSchedule()` / `flushNow()`: මයික්‍රෝකාර්ය මඟින් DOM මූලික ක්‍රියාකාරකම්වල වෙනස්කම් කිහිපයක් ඒකාබද්ධ කර, `__FlushElementTree` එකම වරක් කැඳවයි

### ද්වි-තැන්පත් භාෂා පැකේජ පාලකය

`@webc.site/lynx/bridge.js` වෙතින් ආයාත් කිරීම (`MSG_I18N_LOAD` සහ `MSG_I18N_DATA` නියත නාම `const.js` තුළ අර්ථ දක්වා ඇත):

- `mtsI18nBind(onMessage, i18nApply)`: ප්‍රධාන තැන්පතේදී `webc:i18n:data` සවන් කරයි; භාෂා පැකේජයක් ලැබුණු විට එය ක්‍රියාකාරී කැෂ් එකට ලියා පිටුව නැවුම් කිරීම ආරම්භ කරයි
- `btsI18nBind(page, lang_map, fetchFn = globalThis.fetch)`: පසුබිම් තැන්පතේදී `webc:i18n:load` සවන් කරයි; `lang_map` අනුව අදාළ භාෂාවේ සංක්ෂිප්ත JSON පැකේජය ඉල්ලා ප්‍රධාන තැන්පතට ආපසු යවයි

### clipWrite

`@webc.site/lynx/clip.js` වෙතින් ආයාත් කර, `globalThis.NativeModules?.bridge?.send('clipboard:write', text)` මඟින් ධාරකයට ක්ලිප්බෝඩ් අන්තර්ගතය ලියයි.

### scrollBind

`@webc.site/lynx/scroll.js` වෙතින් ආයාත් කිරීම:

- `scrollBind(root, view, _inner, bar, si, is_h = false)`：`scroll-view` හි ස්ක්‍රෝල් දිශාව සකසා පද්ධති ස්ක්‍රෝල් පටිය සඟවයි; `scroll` සහ `contentsizechanged` සිදුවීම් නිරීක්ෂණය කරමින් ස්ලයිඩරයේ ස්ථානය සහ පාරදෘශ්‍යතාව සමකාලීන කරයි; `[sync, unmount]` ආපසු ලබා දෙයි।
