# @webc.site/web

Библиотека со минималистички примитиви за директно работење со DOM во прелистувачот, без трошоци за виртуелен DOM и време на извршување за парсирање шаблони.

Сите интерфејси во режимот на изградба на [Lynx](https://lynxjs.org/) може автоматски да се мапираат од [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild) на еквивалентните примитиви за јазли на [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx).

## Употреба

Демото е преземено од [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/web/examples/basic.js):

```js
import { $add, $attr, $b, $cls, $div, $on, $style, $txt } from '@webc.site/web'
import { clipWrite } from '@webc.site/web/clip.js'

const TEXT = 'https://webc.site'

// Прикачи статусна лента со дејство за копирање при кликнување и врати функција за отстранување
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

## Интерфејси

### Создавање јазли

Следниве функции создаваат соодветни елементи со тагови и, ако е пренесен непразен `cls`, ја поставуваат `className`:

- `$new(tag, cls)`：Создава елемент според произволно име на таг
- `$div(cls)`、`$b(cls)`、`$span(cls)`、`$a(cls)`、`$img(cls)`：Создава вообичаени семантички јазли
- `$scroll(cls)`：Создава елемент-контејнер за скролување
- `$root()`：Го враќа `document.body`

### Операции со јазли

- `$txt(el, text)`：Го поставува `textContent`; ако се пренесат `null` или `undefined`, го поставува на празен низ
- `$cls(el, cls)`：Го заменува `className` на елементот
- `$attr(el, key, val)`：запишува вредност на атрибутот; кога `val` е `true`, се запишува празен атрибут, а кога е `false`, `null` или `undefined`, атрибутот се отстранува
- $style(el, style_obj)：Поддржува низа со инлајн стилови или директно спојување на објект со стилови
- `$add(parent, ...child_li)`：масовно додава под-јазли на крајот
- $ins(parent, child, ref)：Пред чилд-нодката `ref` се вметнува нов чилд-нод (ако `ref` е изоставен, се додава на крајот)
- $rm(parent, child)：Го отстранува зададеното подчворе од надворешното чворе

### Слушање настани

- `$on(el, evt, fn)`：врзува слушател за настан и враќа функција за одврзување; за да се обезбеди единствено работење меѓу различни платформи, името на настанот `tap` автоматски се пресликува во `click` на прелистувачот
- `$esc(fn)`：Во `document.body` се прислушува на притискањето на копчето `Escape` при ослободување на `keyup`; ако фокусот моментално е во `INPUT` или `TEXTAREA`, прво се извршува губење на фокусот, а во спротивно се активира `fn()` и се враќа функцијата за прекинување на прислушувањето

### css и cssLoad

Импорт од `@webc.site/web/css.js`, за независно пакување и автоматско монтирање и отстранување дуплирани стилови при импортирање компоненти преку онлајн URL:

- `css(txt, root = document)`：Го отстранува дуплирањето од `root` според содржината на текстот, при што прво се обидува да го вбризга преку `CSSStyleSheet` и `adoptedStyleSheets`, а доколку не е поддржано, се враќа на запишување во `<style>`-нода
- `cssLoad(url, doc = document)`：ги отстранува дупликатите според нормализираното URL и додава `<link rel="stylesheet">` во `document.head`

### clipWrite

Имортирајте од `@webc.site/web/clip.js` и повикајте го `navigator.clipboard.writeText(text)` на прелистувачот за да го запишете текстот.

### scrollBind

Импорт од `@webc.site/web/scroll.js`:

- `scrollBind(root, view, inner, bar, si, is_h = false)`：Ги врзува виртуелната лентата за превртување при надвиснување и повлекување `bar` / клizaчот `si` на `view` и `inner`, автоматски ги синхронизира димензиите преку `ResizeObserver` и микрозадачи, и враќа корелација `[sync, unmount]` за контрола.
