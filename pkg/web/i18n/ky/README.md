# @webc.site/web

Браузердин нативдүү DOM операция примитивдер китепканасы, минималдуу иштеш; виртуалдык DOM жана ички убакыттагы шаблонду талдоо чыгымдары жок.

Бардык интерфейстер [Lynx](https://lynxjs.org/) куруу режиминде [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild) аркылуу эквиваленттүү [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) түйүн примитивдерине автоматтык түрдө карталанат.

## Колдонуу

Демо көрсөтмөсү [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/web/examples/basic.js) файлынан алынган:

```js
import { $add, $attr, $b, $cls, $div, $on, $style, $txt } from '@webc.site/web'
import { clipWrite } from '@webc.site/web/clip.js'

const TEXT = 'https://webc.site'

// Басуу менен көчүрүү аракетин камтыган абал тилкесин орнотуп, аны булгоо функциясын кайтарат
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

## Интерфейстер

### Түйүндөрдү түзүү

Төмөнкү функциялар тиешелүү тег элементтерин түзөт жана `cls` бош эмес берилсе `className` коёт:

- `$new(tag, cls)`: Кандай гана тег аталышы менен болбосун элемент түзөт
- `$div(cls)`、`$b(cls)`、`$span(cls)`、`$a(cls)`、`$img(cls)`: Кенени колдонулган семантикалык түйүндөрдү түзөт
- `$scroll(cls)`: Скроллдоочу контейнер элементин түзөт
- `$root()`: `document.body` объектисин кайтарат

### Түйүн операциялары

- `$txt(el, text)`: `textContent` маанисин коёт; `null` же `undefined` берилсе, бош сапка айландырылат
- `$cls(el, cls)`: Элементтин `className` касиетин жаңы маани менен жаатат
- `$attr(el, key, val)`: Атрибут маанисин жазат; `val` `true` болсо бош атрибут жазылат, `false`, `null` же `undefined` болсо атрибут өчүрүлөт
- `$style(el, style_obj)`: Инлайн-стиль сабын же стиль объектисин түздөн-түз бириктирүүнү колдойт
- `$add(parent, ...child_li)`: Аягына жалпы түрдө бала түйүндөрдү кошот
- `$ins(parent, child, ref)`: `ref` түйүнүнүн алдына бала түйүндү киргизет (`ref` берилбесе, аягына кошот)
- `$rm(parent, child)`: Ата түйүндөн белгиленген бала түйүндү алып салат

### Окуя угуп туруу

- `$on(el, evt, fn)`: Окуя угуп турууну байланыштырып, аны ажыратуу функциясын кайтарат; ар платформалуу бирдиктүүлүк үчүн `tap` окуясы браузердеги `click` окуясына автоматтык түрдө карталанат
- `$esc(fn)`: `document.body` деңгээлинде `keyup` окуясындагы `Escape` баскычын угат; эгер фокус `INPUT` же `TEXTAREA` ичинде болсо, адегенде фокус алынат, андан кийин `fn()` аткарылат; байланыштырууну ажыратуу функциясын кайтарат

### css жана cssLoad

`@webc.site/web/css.js` файлынан импорттолот; өзүнчө пакеттелген жана онлайн URL аркылуу импорттолгон компоненттер үчүн стилдерди автоматтык түрдө орнотуп, кайталануудан сактоо кызмат көрсөтөт:

- `css(txt, root = document)`: Текст маалыматы боюнча `root` ичинде кайталануудан сактайт; адегенде `CSSStyleSheet` жана `adoptedStyleSheets` аркылуу киргизүүгө аракет кылат, колдообосо `<style>` түйүнүнө жазууга өтөт
- `cssLoad(url, doc = document)`: Стандартташтырылган URL боюнча кайталануудан сактайт жана `document.head` ичине `<link rel="stylesheet">` кошот

### clipWrite

`@webc.site/web/clip.js` файлынан импорттолот; браузердин `navigator.clipboard.writeText(text)` ыкмасын чакырып текстти буферге жазат.

### scrollBind

`@webc.site/web/scroll.js` файлынан импорттолот:

- `scrollBind(root, view, inner, bar, si, is_h = false)`: `view` жана `inner` элементтерине чалкалоодо көрсөтүлүүчү виртуалдык скролл тилкесин `bar` / сүрүлмөнү `si` байланыштырат; `ResizeObserver` жана микротасктар аркылуу өлчөмдөрдү автоматтык түрдө синхрондап, `[sync, unmount]` башкаруу кортежин кайтарат.
