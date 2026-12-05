# @webc.site/web

Китобхонаи ҳадди аксар минималии примитивҳои амалиёти DOM-и браузерӣ, бе DOM-и виртуалӣ ва буҳронҳо ҳангоми тафсири шаблонҳо дар вақти иҷро.

Ҳамаи сатҳҳои API дар режими сохтмони [Lynx](https://lynxjs.org/) тавассути [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild) худкор ба примитивҳои нодаҳои мувозиии [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) таъмин мешаванд.

## Истифода

Намуна аз [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/web/examples/basic.js):

```js
import { $add, $attr, $b, $cls, $div, $on, $style, $txt } from '@webc.site/web'
import { clipWrite } from '@webc.site/web/clip.js'

const TEXT = 'https://webc.site'

// Панели ҳолатро бо амали копиякунии бо пахтан пайваст кардан ва функсияи барҳоро баргардонидан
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

## Интерфейс

### Эҷоди нодаҳо

Функсияҳои зерин элементҳои мувофиқро бо тагҳо эҷод мекунанд ва вақте ки `cls` холӣ набошад, `className`-ро муайян мекунанд:

- `$new(tag, cls)`: элементи бо номи ҳар гуна таг эҷод мекунад
- `$div(cls)`, `$b(cls)`, `$span(cls)`, `$a(cls)`, `$img(cls)`: нодаҳои маъмули семантикӣ эҷод мекунанд
- `$scroll(cls)`: элементи контейнери скроллро меъамед
- `$root()`: ба `document.body` бармегардонад

### Амалҳо бо нодаҳо

- `$txt(el, text)`: `textContent`-ро ирор мекунад; ҳангоми гузаштани `null` ё `undefined` матни холӣ қайд мекунад
- `$cls(el, cls)`: `className`-и элементро иваз мекунад
- `$attr(el, key, val)`: қимати хусусиятро менависад; ҳангоми `val` = `true` хусусияти холӣ навишта мешавад, ҳангоми `false`, `null` ё `undefined` хусусият ҳатм карда мешавад
- `$style(el, style_obj)`: пуштибмонии рӯйхати стилҳои инлайн ё якҷоякунии мустақими объект-и стилро дорад
- `$add(parent, ...child_li)`: нодаҳои фарзандро ҷамъбакар оварда ба охир илова мекунад
- `$ins(parent, child, ref)`: нодаи фарзандро пеш аз нодаи `ref` ҷойгир мекунад (агар `ref` ҳатм карда шавад, ба охир илова мешавад)
- `$rm(parent, child)`: нодаи фарзанди муайяншударо аз нодаи волид ҳатм мекунад

### Шунданиди ҳодисаҳо

- `$on(el, evt, fn)`: шунавакдории ҳодисаро пайваст мекунад ва функсияи ҷудокунаро бармегардонад; барои ҳамоякунии байнуплатформагӣ, номи ҳодисаи `tap` худкор ба `click`-и браузер мутобиқ карда мешавад
- `$esc(fn)`: дар `document.body` калиди `Escape`-ро дар `keyup` менамояд; агар фокуси ҷорӣ дар `INPUT` ё `TEXTAREA` бошад, аввал ғайрифокусӣ иҷро мешавад, агар не, `fn()` иҷро мешавад, ва функсияи ҷудокунаро бармегардонад

### css ва cssLoad

Аз `@webc.site/web/css.js` ворид карда мешавад, барои бастакунии мустақил ва ҷузъҳои воридшуда тавассути URL-и онлайн барои пайвасти худкори услубҳо бо хомуш кардани такророт:

- `css(txt, root = document)`: вобаста ба мазмуни матнӣ аз `root` такроротро хомуш мекунад, афзалиятан тавассути `CSSStyleSheet` ва `adoptedStyleSheets` дохил мекунад, ҳангоми набудани пуштибмонӣ ба нодаи `<style>` навишта мешавад
- `cssLoad(url, doc = document)`: вобаста ба URL-и стандартӣ такроротро хомуш мекунад, ба `document.head` `<link rel="stylesheet">`-ро илова мекунад

### clipWrite

Аз `@webc.site/web/clip.js` ворид карда мешавад, `navigator.clipboard.writeText(text)`-и браузерро барои навиштани матн даъват мекунад.

### scrollBind

Аз `@webc.site/web/scroll.js` ворид карда мешавад:

- `scrollBind(root, view, inner, bar, si, is_h = false)`: Дар `view` ва `inner` ғилолбари виртуалии ғилол-ҳаракат `bar` / слайдер `si`-ро бастан, андозаро тавассути `ResizeObserver` ва вазифаҳои микро автоматӣ мутобиқ меоред, кортиҷаи идоракунӣ `[sync, unmount]`-ро бармегардонад.
