# @webc.site/lynx

Основна имплементација на Element PAPI и повеќејазичен двонишкин мостов за [Lynx](https://lynxjs.org/) без React.

Обезбедува примитиви за јазли со потпис иста како [@webc.site/web](https://www.npmjs.com/package/@webc.site/web), овозможувајќи истот код на компоненти директно да се компајлира во `main.lynx.bundle` без слој за извршување на рамката.

## Употреба

Приказот е преземен од [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/lynx/examples/basic.js):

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

// Го прикачува повеќеплатформениот приказ на сметачот на коренскиот јазол на Lynx-страницата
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

При стартувањето на главната и заднинската нишка може соодветно да се поврзат `mtsI18nBind`, `btsI18nBind` и `eventDispatch` за рендерирање и преземање по потреба:

```js
globalThis.__webcEvent = eventDispatch
```

## Интерфејси

### Примитиви за јазли и настани

Подразбиената влезна точка ги извезува примитивите со потпис иста како на веб-страната:

- Создавање јазли: `$new`, `$div`, `$b`, `$span`, `$a` (се пресликуваат во `__CreateView` / `__CreateText` / `__CreateElement`), `$img` (`__CreateImage`), `$scroll` (`__CreateScrollView`) и `$root()`
- Ажурирање на јазли: `$txt(el, text)` (внатрешно ги чува `__CreateText` и `__CreateRawText` преку `WeakMap` и ги спојува во ажурирањето на микротаски), `$cls`, `$attr`, `$style`, `$add`, `$ins`, `$rm`
- Механизам за настани: `$on(el, evt, fn)` користи жетони и збирки на повратни повици за повеќекратно користење на `__AddEvent` (го пресликува `click` во `tap`); `eventDispatch(token, evt_data)` се проследува преку глобалната влезна точка за активирање на регистрираните повратни повици
- Совпадливост со празни места: `$esc()` враќа неоперативна функција за откачување, овозможувајќи неусловно повикување од бизнис-логиката

### Животен циклус и ажурирање на страницата

Се импортира од `@webc.site/lynx/page.js`:

- `pageInit(page)`: го запишува коренскиот јазол на страницата `PAGE` и идентификаторот `__GetElementUniqueID`
- `renderFlagSet(flag)`: означува дали се наоѓа во фазата на синхронизирано рендерирање на првата рамка; за време на оваа фаза не се додаваат дополнителни микротаски за ажурирање во редот
- `flushSchedule()` / `flushNow()`: ги обединува повеќекратните промени на DOM-примитивите преку микротаски и единствено го повикува `__FlushElementTree`

### Мостовско поврзување на јазични пакети со две нишки

Се импортира од `@webc.site/lynx/bridge.js` (константите `MSG_I18N_LOAD`, `MSG_I18N_DATA` се дефинирани во `const.js`):

- `mtsI18nBind(onMessage, i18nApply)`: го слуша `webc:i18n:data` во главната нишка; по приемот на јазичниот пакет го запишува во кешот на време на извршување и го активира ажурирањето на страницата
- `btsI18nBind(page, lang_map, fetchFn = globalThis.fetch)`: во позадинскиот поток слуша на `webc:i18n:load`, според `lang_map` бара компектен JSON пакет за соодветниот јазик и го вратува на главниот поток

### clipWrite

Се увезува од `@webc.site/lynx/clip.js`, преку `globalThis.NativeModules?.bridge?.send('clipboard:write', text)` пишува содржина на клипборд кај домаќинот.

### scrollBind

Се увезува од `@webc.site/lynx/scroll.js`:

- `scrollBind(root, view, _inner, bar, si, is_h = false)`: поставува правац на ролење за `scroll-view` и го крие системскиот скролер, слуша на настаните `scroll` и `contentsizechanged` за да синхронизира положба и транспарентност на лизгаљката, врати `[sync, unmount]`.
