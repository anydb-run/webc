# @webc.site/web

Минималистичная библиотека нативных DOM-примитивов для браузера, без виртуального DOM и накладных расходов на анализ шаблонов во время выполнения.

Все интерфейсы в режиме сборки [Lynx](https://lynxjs.org/) автоматически маппятся [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild) на эквивалентные узловые примитивы [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx).

## Использование

Демонстрация из [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/web/examples/basic.js):

```js
import { $add, $attr, $b, $cls, $div, $on, $style, $txt } from '@webc.site/web'
import { clipWrite } from '@webc.site/web/clip.js'

const TEXT = 'https://webc.site'

// Монтировать панель состояния с действием копирования по клику и вернуть функцию размонтирования
const mount = (dom) => {
  const root = $div('Copy'),
    btn = $b('Btn'),
    status = $div('Status')

  $txt(btn, 'Copy URL')
  $txt(status, 'Idle')
  $attr(btn, 'role', 'button')
  $style(root, { display: 'flex', gap: '8px' })
  $add(root, btn, status)
  $add(dom, root)

  const unTap = $on(btn, 'tap', async () => {
    await clipWrite(TEXT)
    $cls(root, 'Copy Done')
    $txt(status, 'Copied')
  })

  return () => {
    unTap()
    root.parentNode?.removeChild(root)
  }
}

export default mount
```

## Интерфейсы

### Создание узлов

Следующие функции создают элементы с соответствующими тегами и устанавливают `className` при передаче непустого `cls`:

- `$new(tag, cls)`: создаёт элемент по произвольному имени тега
- `$div(cls)`, `$b(cls)`, `$span(cls)`, `$a(cls)`, `$img(cls)`: создают распространённые семантические узлы
- `$scroll(cls)`: создаёт элемент-контейнер для прокрутки
- `$root()`: возвращает `document.body`

### Операции с узлами

- `$txt(el, text)`: устанавливает `textContent`; при передаче `null` или `undefined` присваивает пустую строку
- `$cls(el, cls)`: перезаписывает `className` элемента
- `$attr(el, key, val)`: записывает значение атрибута; при `val` = `true` записывает пустой атрибут, при `false`, `null` или `undefined` — удаляет атрибут
- `$style(el, style_obj)`: поддерживает строку инлайн-стилей или прямое слияние объекта стилей
- `$add(parent, ...child_li)`: пакетно добавляет дочерние узлы в конец
- `$ins(parent, child, ref)`: вставляет дочерний узел перед узлом `ref` (при опущении `ref` добавляет в конец)
- `$rm(parent, child)`: удаляет указанный дочерний узел из родительского

### Обработка событий

- `$on(el, evt, fn)`: привязывает слушателя события и возвращает функцию отписки; для унификации между средами имя события `tap` автоматически маппится на `click` в браузере
- `$esc(fn)`: слушает нажатие `Escape` в `keyup` на `document.body`; если фокус находится в `INPUT` или `TEXTAREA`, сначала снимает фокус, иначе вызывает `fn()`; возвращает функцию отписки

### css и cssLoad

Импортируется из `@webc.site/web/css.js`, обеспечивает автоматическое монтирование и дедупликацию стилей для компонентов с отдельной сборкой и импорта по онлайн-URL:

- `css(txt, root = document)`: дедупликация стилей в `root` по содержимому текста; приоритетное встраивание через `CSSStyleSheet` и `adoptedStyleSheets`, при отсутствии поддержки — запись в узел `<style>`
- `cssLoad(url, doc = document)`: дедупликация по нормализованному URL, добавление `<link rel="stylesheet">` в `document.head`

### clipWrite

Импортируется из `@webc.site/web/clip.js`, вызывает `navigator.clipboard.writeText(text)` в браузере для записи текста.

### scrollBind

Импортируется из `@webc.site/web/scroll.js`:

- `scrollBind(root, view, inner, bar, si, is_h = false)`: привязывает к `view` и `inner` виртуальную полосу прокрутки `bar` / ползунок `si` с наведением и перетаскиванием, автоматически синхронизирует размеры через `ResizeObserver` и микрозадачи, возвращает управляющий кортеж `[sync, unmount]`.
