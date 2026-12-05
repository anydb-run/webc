# @webc.site/web

Бібліотека мінімальних примітивів маніпуляцій нативним DOM браузера, без віртуального DOM та накладних на розбір шаблонів під час виконання.

Усі інтерфейси в режимі збирання [Lynx](https://lynxjs.org/) автоматично мапуються [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild) на еквівалентні примітиви вузлів [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx).

## Використання

Демо з [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/web/examples/basic.js):

```js
import { $add, $attr, $b, $cls, $div, $on, $style, $txt } from '@webc.site/web'
import { clipWrite } from '@webc.site/web/clip.js'

const TEXT = 'https://webc.site'

// Монтує смугу стану з дією копіювання за кліком і повертає функцію демонтажу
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

## Інтерфейс

### Створення вузлів

Наступні функції створюють елементи відповідних тегів та встановлюють `className`, якщо передано не порожнє `cls`:

- `$new(tag, cls)`: створює елемент за довільною назвою тегу
- `$div(cls)`, `$b(cls)`, `$span(cls)`, `$a(cls)`, `$img(cls)`: створюють поширені семантичні вузли
- `$scroll(cls)`: створює елемент прокручувального контейнера
- `$root()`: повертає `document.body`

### Операції з вузлами

- `$txt(el, text)`: встановлює `textContent`; при переданні `null` або `undefined` встановлює порожній рядок
- `$cls(el, cls)`: перезаписує `className` елемента
- `$attr(el, key, val)`: записує значення атрибуту; при `val = true` записує порожній атрибут, при `false`, `null` або `undefined` видаляє атрибут
- `$style(el, style_obj)`: підтримує рядок інлайнових стилів або безпосереднє об'єднання об'єкта стилів
- `$add(parent, ...child_li)`: масово додає дочірні вузли в кінці
- `$ins(parent, child, ref)`: вставляє дочірній вузол перед вузлом `ref` (якщо `ref` пропущено — додає в кінці)
- `$rm(parent, child)`: видаляє вказаний дочірній вузол з батьківського

### Відстеження подій

- `$on(el, evt, fn)`: прив'язує слухач події та повертає функцію від'єднання; для уніфікації між платформами назва події `tap` автоматично мапується на `click` у браузері
- `$esc(fn)`: стежить за натисканням `Escape` через `keyup` на `document.body`; якщо поточний фокус у `INPUT` або `TEXTAREA`, спочатку прибирає фокус, інакше викликає `fn()`, повертає функцію від'єднання

### css та cssLoad

Імпортується з `@webc.site/web/css.js`, автоматично монтує та дедуплікує стилі для самостійного пакування та імпорту компонентів за онлайн-URL:

- `css(txt, root = document)`: дедуплікує за текстовим вмістом відносно `root`; у першу чергу ін'єктує через `CSSStyleSheet` та `adoptedStyleSheets`, при невідповідній підтримці переходить до запису в вузол `<style>`
- `cssLoad(url, doc = document)`: дедуплікує за нормалізованим URL, додає `<link rel="stylesheet">` в `document.head`

### clipWrite

Імпорт з `@webc.site/web/clip.js`, викликає браузерний `navigator.clipboard.writeText(text)` для запису тексту.

### scrollBind

Імпорт з `@webc.site/web/scroll.js`:

- `scrollBind(root, view, inner, bar, si, is_h = false)`: прив'язує до `view` та `inner` віртуальну стрічку прокрутки `bar` / повзунок `si` з наведенням та перетягуванням, автоматично синхронізує розміри через `ResizeObserver` та мікрозавдання, повертає керуючий кортеж `[sync, unmount]`.
