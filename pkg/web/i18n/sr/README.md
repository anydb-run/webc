# @webc.site/web

Легкована библиотека примитива за директну манипулацију DOM-ом у прегледачу, без трошкова виртуелног DOM-а и парсирања шаблона у време извршавања.

Сва интерфејса се у режиму изградње [Lynx](https://lynxjs.org/) могу аутоматски мапирати помоћу [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild) на еквивалентне примитиве чворова [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx).

## Коришћење

Демо потиче из [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/web/examples/basic.js):

```js
import { $add, $attr, $b, $cls, $div, $on, $style, $txt } from '@webc.site/web'
import { clipWrite } from '@webc.site/web/clip.js'

const TEXT = 'https://webc.site'

// Прикачи статусну траку са радњом копирања кликом и врати функцију за уклањање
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

### Креирање чворова

Следеће функције креирају одговарајуће елементе ознака и, када се пренесе непразан `cls`, постављају `className`:

- `$new(tag, cls)`: Креира елемент на основу произвољног имена ознаке
- `$div(cls)`, `$b(cls)`, `$span(cls)`, `$a(cls)`, `$img(cls)`: Креирају уобичајене семантичке чворове
- `$scroll(cls)`: Креира елемент контејнера за скроловање
- `$root()`: Враћа `document.body`

### Операције над чворовима

- `$txt(el, text)`: Поставља `textContent`; када се пренесу `null` или `undefined`, поставља празан низ
- `$cls(el, cls)`: Преписује `className` елемента
- `$attr(el, key, val)`: Записује вредност атрибута; када је `val` равно `true`, записује празан атрибут, а када је `false`, `null` или `undefined`, уклања атрибут
- `$style(el, style_obj)`: Подржава инлајн низ стилова или директно спајање објекта стилова
- `$add(parent, ...child_li)`: У маси додаје подчворове на крај
- `$ins(parent, child, ref)`: Убацује подчвор испред чвора `ref` (ако је `ref` изостављен, додаје га на крај)
- `$rm(parent, child)`: Уклања задати подчвор из родитељског чвора

### Праћење догађаја

- `$on(el, evt, fn)`: Везује слушалицу догађаја и враћа функцију за одвезивање; ради уједињеног рада на различитим платформама, име догађаја `tap` аутоматски се мапира на прегледачев `click`
- `$esc(fn)`: Слуша притисак тастера `Escape` на догађају `keyup` у `document.body`; ако је тренутни фокус унутар `INPUT` или `TEXTAREA`, најпре се извршава губитак фокуса, а у супротном покреће `fn()`; враћа функцију за одвезивање

### CSS и cssLoad

Увозите из `@webc.site/web/css.js` како би се аутоматски монтирани и де дуплирани стилови независно спакованих компоненти и компоненти увезених преко онлајн URL-а правилно обрађивали:

- `css(txt, root = document)`: Де дуплира стилове у `root` на основу садржаја текста; првенствено их убацује помоћу `CSSStyleSheet` и `adoptedStyleSheets`, а када то није подржано, пребацује се на уписивање у чвор `<style>`
- `cssLoad(url, doc = document)`: Де дуплира стилове на основу нормализованог URL-а и додаје `<link rel="stylesheet">` у `document.head`

### clipWrite

Увозите из `@webc.site/web/clip.js` да бисте позвали `navigator.clipboard.writeText(text)` у прегледачу и записали текст.

### scrollBind

Увозите из `@webc.site/web/scroll.js`:

- `scrollBind(root, view, inner, bar, si, is_h = false)`: На `view` и `inner` везује виртуелну траку за скроловање `bar` и клизач `si` приликом задржавања курсора; помоћу `ResizeObserver` и микрозадача аутоматски синхронизује димензије и враћа корисни пар `[sync, unmount]`.
