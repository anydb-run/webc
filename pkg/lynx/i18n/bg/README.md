# @webc.site/lynx

Нискаиволика обвивка на [Lynx](https://lynxjs.org/) Element PAPI и мостова библиотека за двунопоточна мултиезичност, без React.

Осигурява примитиви за възли със подписи, съвпадащи с тези на [@webc.site/web](https://www.npmjs.com/package/@webc.site/web), което позволява на един и същ код за компоненти да се компилира директно в `main.lynx.bundle` без рамка за изпълнение.

## Използване

Демонстрация от [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/lynx/examples/basic.js):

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

// Монтира кросплатформената сметачна виза в кореновия възел на Lynx страницата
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

При стартиране на главния и фоновия поток могат да се включат съответно `mtsI18nBind`, `btsI18nBind` и `eventDispatch` за рендиране и извличане по изискване:

```js
globalThis.__webcEvent = eventDispatch
```

## Интерфейс

### Примитиви за възли и събития

Подразбираната точка на вход експортира набор от примитиви със подписи, съвпадащи с уеб-версията:

- Създаване на възли: `$new`, `$div`, `$b`, `$span`, `$a` (карта към `__CreateView` / `__CreateText` / `__CreateElement`), `$img` (`__CreateImage`), `$scroll` (`__CreateScrollView`) и `$root()`
- Обновяване на възли: `$txt(el, text)` (вътрешно поддържа `__CreateText` и `__CreateRawText` чрез `WeakMap` и обединява в микрозадача за обновяване), `$cls`, `$attr`, `$style`, `$add`, `$ins`, `$rm`
- Механизъм на събития: `$on(el, evt, fn)` мултиплексира `__AddEvent` чрез токен и множество обратни функции (карта `click` към `tap`); `eventDispatch(token, evt_data)` се пренася от глобалната точка на вход и активира регистрираните обратни функции
- Съвместимост на заето място: `$esc()` връща функция за разкачване на нулева операция, което позволява безусловни извиквания от бизнес логиката

### Животен цикъл на страницата и обновяване

Импорт от `@webc.site/lynx/page.js`:

- `pageInit(page)`: записва кореновия възел на страницата `PAGE` и идентификатора `__GetElementUniqueID`
- `renderFlagSet(flag)`: маркира дали се намираме в първата синхронна фаза на рендиране, по време на която не се наредява допълнителна микрозадача за обновяване
- `flushSchedule()` / `flushNow()`: обединява множество промени на DOM примитиви чрез микрозадача и единозначно извиква `__FlushElementTree`

### Мостовна връзка за езикови пакети между два потока

Импорт от `@webc.site/lynx/bridge.js` (имената на константи `MSG_I18N_LOAD`, `MSG_I18N_DATA` са дефинирани в `const.js`):

- `mtsI18nBind(onMessage, i18nApply)`: слуша `webc:i18n:data` в главния поток, след получаване на езиковия пакет го записва в кеша на изпълнението и активира обновяване на страницата
- `btsI18nBind(page, lang_map, fetchFn = globalThis.fetch)`: слуша `webc:i18n:load` в фоновия поток, заявява компактен JSON пакет за съответния език според `lang_map` и го връща в главния поток

### clipWrite

Импорт от `@webc.site/lynx/clip.js`, записва съдържанието на клипборда в гостоприемника чрез `globalThis.NativeModules?.bridge?.send('clipboard:write', text)`.

### scrollBind

Импорт от `@webc.site/lynx/scroll.js`:

- `scrollBind(root, view, _inner, bar, si, is_h = false)`: задава посоката на плъзгане на `scroll-view` и скрива системната плъзгачна лента, слуша събитията `scroll` и `contentsizechanged` за синхронизиране на позицията и прозрачността на плъзгача, връща `[sync, unmount]`.
