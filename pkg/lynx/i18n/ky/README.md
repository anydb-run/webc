# @webc.site/lynx

React жок [Lynx](https://lynxjs.org/) негизги деңгээлдеги Element PAPI каптап алуу жана эки ниттүү көп тилдүү көпүрө китепканасы.

[@webc.site/web](https://www.npmjs.com/package/@webc.site/web) менен бирдей имзага ээ түйүн базалык элементтерин берет, бир эле компонент коду framework жоромо катмарсыз түздөн-түз `main.lynx.bundle` катары компайлдашууга мүмкүндүк берет.

## Колдонуу

[basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/lynx/examples/basic.js)тен алынган демонстрация:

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

// Көп платформалык эсептегич көрүнүшүн Lynx бетинин негизги түйүнүнө орнотуу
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

Негизги нит жана арка план нити ийгиликтүү ишке киргенде `mtsI18nBind`, `btsI18nBind` жана `eventDispatch` аркылуу render жана талапка ылайык алууну жүргүзүүгө мүмкүндүк берет:

```js
globalThis.__webcEvent = eventDispatch
```

## Интерфейс

### Түйүн жана окуя базалык элементтери

Башкы кирүү нуктасы Web тарабы менен бирдей имзага ээ базалык элементтер тобуун экспорттоот:

- Түйүн түзүү: `$new`, `$div`, `$b`, `$span`, `$a` (`__CreateView` / `__CreateText` / `__CreateElement` жанама), `$img` (`__CreateImage`), `$scroll` (`__CreateScrollView`) жана `$root()`
- Түйүн жаңылоо: `$txt(el, text)` (ичинде `WeakMap` боюнча `__CreateText` жана `__CreateRawText` сакталып жана микро-задачка бириктирилет), `$cls`, `$attr`, `$style`, `$add`, `$ins`, `$rm`
- Окуя механизми: `$on(el, evt, fn)` белги жана колдонулган функция тобу негизинде `__AddEvent` көп каналдуу колдонулушат (`click` `tap` катары жанама); `eventDispatch(token, evt_data)` глобалдык кирүү нуктасы аркылуу катталган колдонулган функцияларды иштетет
- Орун тутуму шайкештиги: `$esc()` босkoop функцияны кайтарат, бизнес шартсыз колдонууга ыңгайлуу

### Беттин жашоо цикли жана жаңылоо

`@webc.site/lynx/page.js`тен импорт:

- `pageInit(page)`: беттин негизги түйүнүн `PAGE` жана `__GetElementUniqueID` белгини жазып алат
- `renderFlagSet(flag)`: биринчи кадр синхрондуу render бөлүгүндө жүргөнбү экенин белгилейт, бул учурда кошумча микро-задак жаңылоо кезекине коюлбайт
- `flushSchedule()` / `flushNow()`: микро-задак менен бир нече DOM базалык элемент өзгөртүүлөрүн бириктирип, `__FlushElementTree` бирдиктүү чакырылат

### Эки ниттүү тил пакеттеринин көпүрөсү

`@webc.site/lynx/bridge.js`тен импорт (түрчүлөр `MSG_I18N_LOAD`, `MSG_I18N_DATA` `const.js` файлда аныкталган):

- `mtsI18nBind(onMessage, i18nApply)`: негизги нитте `webc:i18n:data` окуясын угат, тил пакетти кабыл алгандан кийүн runtime кэшине жазып жана бет жаңылоону иштетет
- `btsI18nBind(page, lang_map, fetchFn = globalThis.fetch)`: арка план нитинде `webc:i18n:load` окуясын угат, `lang_map` боюнча тиешелүү тилдин тыгыз JSON пакетин суроо сурап жана негизги нитке кайтарат

### clipWrite

`@webc.site/lynx/clip.js`тен импорт, `globalThis.NativeModules?.bridge?.send('clipboard:write', text)` аркылуу мейкиндикке (host) буфер маалымат жазылат.

### scrollBind

`@webc.site/lynx/scroll.js`тен импорт:

- `scrollBind(root, view, _inner, bar, si, is_h = false)`: `scroll-view` скролл багытын жөндөп жана системалык скролл полосасын жашырат, `scroll` жана `contentsizechanged` окуяларын угуп, слайдер абалы менен түшүнүктүүлүктү синхрондаштырат, `[sync, unmount]` кайтарат.
