# @webc.site/lynx

Бібліотека низькорівневої обгортки Element PAPI та двопростіркового мосту багатомовності для [Lynx](https://lynxjs.org/) без залежності від React.

Надає вузлові примітиви з підписами, сумісними з [@webc.site/web](https://www.npmjs.com/package/@webc.site/web), що дозволяє компілювати той самий код компонентів безпосередньо в `main.lynx.bundle` без шару керування фреймворком.

## Використання

Демо наведено в [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/lynx/examples/basic.js):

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

// Прикріпити кросплатформний виджет лічильника до кореневого вузла сторінки Lynx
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

Під час запуску головний і фоновий потіки можуть відповідно підключати `mtsI18nBind`, `btsI18nBind` та `eventDispatch` для виконання рендерування та завантаження за вимогою:

```js
globalThis.__webcEvent = eventDispatch
```

## Інтерфейс

### Примітиви вузлів та подій

За замовчуванням вхідна точка експортує набір примітивів із підписами, сумісними з Web-стороною:

- Створення вузлів: `$new`, `$div`, `$b`, `$span`, `$a` (мапуються до `__CreateView` / `__CreateText` / `__CreateElement`), `$img` (`__CreateImage`), `$scroll` (`__CreateScrollView`) та `$root()`
- Оновлення вузлів: `$txt(el, text)` (внутрішньо підтримує `__CreateText` та `__CreateRawText` через `WeakMap` і об'єднує в мікрозадачу оновлення), `$cls`, `$attr`, `$style`, `$add`, `$ins`, `$rm`
- Механізм подій: `$on(el, evt, fn)` мультиплексує `__AddEvent` на основі токенів та наборів колбеків (мапує `click` на `tap`); `eventDispatch(token, evt_data)` пересилається з глобальної вхідної точки для активації зареєстрованих колбеків
- Сумісність за замовчуванням: `$esc()` повертає колбек-порожній для від'єднання, що дозволяє бізнес-коду викликати його безумовно

### Життєвий цикл сторінки та оновлення

Імпорт з `@webc.site/lynx/page.js`:

- `pageInit(page)`: зберігає кореневий вузол сторінки `PAGE` та ідентифікатор `__GetElementUniqueID`
- `renderFlagSet(flag)`: встановлює прапорець того, чи триває синхронне рендерування першого кадру; протягом цього періоду додаткова мікрозадача оновлення не ставить у чергу
- `flushSchedule()` / `flushNow()`: об'єднує кілька змін примітивів DOM через мікрозадачу та одноразово викликає `__FlushElementTree`

### Мост мовних пакетів між двома потоками

Імпорт з `@webc.site/lynx/bridge.js` (константи `MSG_I18N_LOAD`, `MSG_I18N_DATA` визначені в `const.js`):

- `mtsI18nBind(onMessage, i18nApply)`: у головному потоці слухає `webc:i18n:data`; після отримання мовного пакету записує в кеш ранту та запускає оновлення сторінки
- `btsI18nBind(page, lang_map, fetchFn = globalThis.fetch)`: у фоновому потоці слухає `webc:i18n:load`, за `lang_map` запитує компактний JSON-пакет відповідної мови та повертає його в головний потік

### clipWrite

Імпорт з `@webc.site/lynx/clip.js`; записує вміст буфера обміну в хост через `globalThis.NativeModules?.bridge?.send('clipboard:write', text)`.

### scrollBind

Імпорт з `@webc.site/lynx/scroll.js`:

- `scrollBind(root, view, _inner, bar, si, is_h = false)`: встановлює напрямок прокрутки `scroll-view` і приховує системний індикатор прокрутки, слухає події `scroll` та `contentsizechanged` для синхронізації положення та прозорості повзунка, повертає `[sync, unmount]`.
