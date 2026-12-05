# @webc.site/lynx

បណ្ណាល័យកំណុំ Element PAPI កម្រិតទាប និងជើងវីផ្សារភាសាច្រើន dual-thread សម្រាប់ [Lynx](https://lynxjs.org/) ដែលមិនប្រើ React។

ផ្តល់ព្រមាដ្រីនៃណូដដែលមានហត្ថលេខាស្រដៀងគ្នានឹង [@webc.site/web](https://www.npmjs.com/package/@webc.site/web) ដែលអនុញ្ញាតឱ្យកូដសមាសភាពដដែលក្រុមបង្កើតបានជា `main.lynx.bundle` ដោយផ្ទាល់ ដោយមិនចាំបាច់មានក្របករណ៍ runtime layer។

## ការប្រើប្រាស់

ឧទាហរណ៍មកពី [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/lynx/examples/basic.js)៖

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

// ភ្ជាប់ទិដ្ខភាពក្តីត្បិត cross-platform ទៅ node ឫសនៃទំព័រ Lynx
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

នៅពេលចាប់ផ្តើម thread ធំ និង thread ផ្ទៃខាងក្និ អាចភ្ជាប់ `mtsI18nBind`, `btsI18nBind` និង `eventDispatch` ដើម្បីបញ្ចប់ការបង្ហាញ និងទាញយកតាមតម្រូវការ៖

```js
globalThis.__webcEvent = eventDispatch
```

## មמש្ត

### ព្រមាដ្រីនៃណូដ និងព្រឹត្តិការណ៍

ច្រកលំនាំដើមនាំចេញជារបង់ព្រមាដ្រីដែលមានហត្ថលេខាស្រដៀងនឹងផ្នែក Web៖

- បង្កើតណូដ៖ `$new`, `$div`, `$b`, `$span`, `$a` (map ទៅ `__CreateView` / `__CreateText` / `__CreateElement`), `$img` (`__CreateImage`), `$scroll` (`__CreateScrollView`) និង `$root()`
- ធ្វើបច្ចៀនណូដ៖ `$txt(el, text)` (ខាងក្និ គ្រប់គ្រង `__CreateText` និង `__CreateRawText` តាម `WeakMap` រួបរួមជា microtask ធ្វើបច្ចៀន), `$cls`, `$attr`, `$style`, `$add`, `$ins`, `$rm`
- មេកានិកព្រឹត្តិការណ៍៖ `$on(el, evt, fn)` ផ្អែកលើ token និងសំណុំ callback multiplex `__AddEvent` (map `click` ទៅ `tap`); `eventDispatch(token, evt_data)` ត្រូវបាន forward ពីច្រកសកល ដើម្បី trigger callback ដែលបានចតុតវាទៀត
- ឯកសារសម្របសម្រាយ៖ `$esc()` ត្រឡប់ function unbind no-op ដើម្បីអនុញ្ញាតឱ្យកូដកម្មវិធីហៅបានដោយមិនស្ករលក់

### វិវត្តន៍ជីវមរណៈទំព័រ និងការធ្វើឡើងវិញ

ចម្លងពី `@webc.site/lynx/page.js`៖

- `pageInit(page)`៖ កំណត់ node ឫសនៃទំព័រ `PAGE` និង identity `__GetElementUniqueID`
- `renderFlagSet(flag)`៖ គត់សញ្ញាថើមួយដែលពិតនៅក្នុងដំណាក់កាលបង្ហាញ frame ឯកសារសម្របសម្រាយ ក្នុងអំឡុងពេលនោះមិន queue microtask ធ្វើបច្ចៀនបន្ថែមទេ
- `flushSchedule()` / `flushNow()`៖ រួបរួមការធ្វើបច្ចៀន DOM primitives ច្រើនដងតាម microtask ហើយ call `__FlushElementTree` រួមគ្នា

### ជើងវីបក្តីផ្សារភាសា double-thread

ចម្លងពី `@webc.site/lynx/bridge.js` (ឈ្មោះ constant `MSG_I18N_LOAD`, `MSG_I18N_DATA` កំណត់នៅ `const.js`)៖

- `mtsI18nBind(onMessage, i18nApply)`៖ នៅ thread ធំ ដើរតាម `webc:i18n:data` បន្ទាប់ពីទទួលបានបក្តីផ្សារភាសា កែសរសេរទៅ cache runtime ហើយ trigger ការធ្វើឡើងវិញទំព័រ
- `btsI18nBind(page, lang_map, fetchFn = globalThis.fetch)`៖ នៅ thread ផ្ទៃខាងក្និ ដើរតាម `webc:i18n:load` តាម `lang_map` ដាក់ពាក្យសុំ compact JSON pack សម្រាប់ភាសាដែលត្រូវការ ហើយផ្ញើត្រឡប់ទៅ thread ធំ

### clipWrite

ចម្លងពី `@webc.site/lynx/clip.js` តាមរយៈ `globalThis.NativeModules?.bridge?.send('clipboard:write', text)` កែសរសេរមាតិកា clipboard ទៅ host។

### scrollBind

ចម្លងពី `@webc.site/lynx/scroll.js`៖

- `scrollBind(root, view, _inner, bar, si, is_h = false)`៖ កំណត់ទិសដៅ scroll នៃ `scroll-view` ហើយលាក់ scrollbar ប្រព័ន្ធ ដើរតាមព្រឹត្តិការណ៍ `scroll` និង `contentsizechanged` ដើម្បី sync ទីតាំង slider និង opacity ត្រឡប់ `[sync, unmount]`។
