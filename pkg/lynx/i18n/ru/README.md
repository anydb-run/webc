# @webc.site/lynx

Обёртка над низкоуровненным Element PAPI [Lynx](https://lynxjs.org/) без React и библиотека моста для многоязычности в двух потоках.

Предоставляет примитивы узлов с сигнатурами, совпадающими с [@webc.site/web](https://www.npmjs.com/package/@webc.site/web), позволяя компилировать один и тот же код компонентов в `main.lynx.bundle` без слоя времени выполнения фреймворка.

## Использование

Демонстрация из [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/lynx/examples/basic.js):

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

// Монтирует кроссплатформенное представление счётчика в корневой узел страницы Lynx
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

При запуске основного и фонового потоков можно соответственно подключить `mtsI18nBind`, `btsI18nBind` и `eventDispatch` для отрисовки и загрузки по требованию:

```js
globalThis.__webcEvent = eventDispatch
```

## Интерфейс

### Примитивы узлов и событий

Входная точка по умолчанию экспортирует набор примитивов со сигнатурами, совпадающими с Web-версией:

- Создание узлов: `$new`, `$div`, `$b`, `$span`, `$a` (соотнесены с `__CreateView` / `__CreateText` / `__CreateElement`), `$img` (`__CreateImage`), `$scroll` (`__CreateScrollView`) и `$root()`
- Обновление узлов: `$txt(el, text)` (внутренне использует `WeakMap` для поддержки `__CreateText` и `__CreateRawText` с объединением в микротаск обновления), `$cls`, `$attr`, `$style`, `$add`, `$ins`, `$rm`
- Механизм событий: `$on(el, evt, fn)` мультиплексирует `__AddEvent` по токену и набору колбэков (маппинг `click` в `tap`); `eventDispatch(token, evt_data)` ретранслируется через глобальную точку входа и вызывает зарегистрированные колбэки
- Заглушка совместимости: `$esc()` возвращает noop-функцию отписки, чтобы бизнес-код мог вызывать её без условий

### Жизненный цикл страницы и обновление

Импорт из `@webc.site/lynx/page.js`:

- `pageInit(page)`: записывает корневой узел страницы `PAGE` и идентификатор `__GetElementUniqueID`
- `renderFlagSet(flag)`: отмечает фазу синхронной отрисовки первого кадра; в этот период дополнительные микротаски обновления не ставятся в очередь
- `flushSchedule()` / `flushNow()`: объединяют несколько изменений DOM-примитивов через микротаск и единовременно вызывают `__FlushElementTree`

### Мост языковых пакетов в двух потоках

Импорт из `@webc.site/lynx/bridge.js` (константы `MSG_I18N_LOAD`, `MSG_I18N_DATA` определены в `const.js`):

- `mtsI18nBind(onMessage, i18nApply)`: в основном потоке слушает `webc:i18n:data`; по получению языкового пакета записывает его в runtime-кэш и инициирует обновление страницы
- `btsI18nBind(page, lang_map, fetchFn = globalThis.fetch)`: в фоновом потоке слушает `webc:i18n:load`, запрашивает компактный JSON-пакет нужного языка по `lang_map` и передаёт обратно в основной поток

### clipWrite

Импорт из `@webc.site/lynx/clip.js`; записывает содержимое буфера обмена в хост через `globalThis.NativeModules?.bridge?.send('clipboard:write', text)`.

### scrollBind

Импорт из `@webc.site/lynx/scroll.js`:

- `scrollBind(root, view, _inner, bar, si, is_h = false)`: устанавливает направление прокрутки `scroll-view`, скрывает системный ползунок, слушает события `scroll` и `contentsizechanged` для синхронизации позиции и прозрачности ползунка, возвращает `[sync, unmount]`.
