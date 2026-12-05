# @webc.site/web

Библиотека с минималистични примитиви за нативна работа с DOM в браузъра, без разходи за виртуален DOM и времево изпълнение за анализиране на шаблони.

Всички интерфейси могат автоматично да бъдат картографирани към еквивалентни примитиви за възли на [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) чрез [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild) при режим на компилиране на [Lynx](https://lynxjs.org/).

## Използване

Демо примерът е взет от [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/web/examples/basic.js):

```js
import { $add, $attr, $b, $cls, $div, $on, $style, $txt } from '@webc.site/web'
import { clipWrite } from '@webc.site/web/clip.js'

const TEXT = 'https://webc.site'

// Монтира статус лента с действие за копиране при кликване и връща функция за деинсталиране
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

## Интерфейси

### Създаване на възли

Следните функции създават съответните елементи с тагове и задават `className`, ако е предаден непразен `cls`:

- `$new(tag, cls)`: Създава елемент с произволен таг
- `$div(cls)`, `$b(cls)`, `$span(cls)`, `$a(cls)`, `$img(cls)`: Създават често използвани семантични възли
- `$scroll(cls)`: Създава елемент за контейнер с превъртане
- `$root()`: Връща `document.body`

### Операции с възли

- `$txt(el, text)`: Задава `textContent`; ако се предадат `null` или `undefined`, стойността се изчиства до празен низ
- `$cls(el, cls)`: Замества `className` на елемента
- `$attr(el, key, val)`：Записва стойност на атрибут; когато `val` е `true`, се записва празен атрибут, а когато е `false`, `null` или `undefined`, атрибутът се премахва
- `$style(el, style_obj)`：Поддържа вградени стилове като низове или директно обединяване на обекти със стилове
- `$add(parent, ...child_li)`：Добавя пакетно подвъзли в края
- `$ins(parent, child, ref)`：Вмъква подвъзел преди възела `ref` (ако `ref` е пропуснат, се добавя в края)
- `$rm(parent, child)`: Премахва посочения подвъзел от родителския възел

### Слушане на събития

- `$on(el, evt, fn)`：свързва слушател на събитие и връща функция за развързване; за постигане на единство между платформи името на събитието `tap` автоматично се отразява на браузърското `click`
- `$esc(fn)`：Слуша `keyup` събитие за клавиша `Escape` върху `document.body`; ако текущият фокус е в `INPUT` или `TEXTAREA`, първо се задейства загуба на фокус, в противен случай се извиква `fn()` и се връща функция за отписване

### css и cssLoad

Импорт от `@webc.site/web/css.js`, за да се осигури автоматично монтиране и премахване на дублиращи се стилове при независимо пакетиране и импортиране на компоненти чрез онлайн URL:

- `css(txt, root = document)`：Деублира `root` според съдържанието на текста, като първоначално се опитва да го внедри чрез `CSSStyleSheet` и `adoptedStyleSheets`, а при липса на поддръжка преминава към записване в `<style>` възел.
- cssLoad(url, doc = document): премахва дубликатите според нормализирания URL и добавя `<link rel="stylesheet">` към `document.head`

### clipWrite

Импорт от `@webc.site/web/clip.js` и извикване на `navigator.clipboard.writeText(text)` в браузъра за записване на текст.

### scrollBind

Импорт от `@webc.site/web/scroll.js`:

- `scrollBind(root, view, inner, bar, si, is_h = false)`：Свързва виртуалната плъзгаща лента `bar` / плъзгача `si` с `view` и `inner` при задържане и плъзгане, като автоматично синхронизира размерите чрез `ResizeObserver` и микрозадачи; връща кортеж `[sync, unmount]` за управление.
