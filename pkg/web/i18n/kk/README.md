# @webc.site/web

Браузерге тапқышты DOM-ды қарапайым операциялық праймдер кітапханасы, виртуалды DOM және орындау кезінде шаблонды талдау шығынысыз.

Барлық интерфейстер [Lynx](https://lynxjs.org/) құрастыру режимінде [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild) арқылы эквивалентті [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) торап праймдеріне автоматты түрде сәйкестендіріледі.

## Пайдалану

Демонстрация [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/web/examples/basic.js) файлынан алынды:

```js
import { $add, $attr, $b, $cls, $div, $on, $style, $txt } from '@webc.site/web'
import { clipWrite } from '@webc.site/web/clip.js'

const TEXT = 'https://webc.site'

// Тінту арқылы көшіру іс-қимылы бар статус жолағын бекітіп, демонтаж функциясын қайтарады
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

### Тораптарды құру

Төмендегі функциялар сәйкес тег элементтерін құрып, бос емес `cls` берілген кезде `className`-ны орнатады:

- `$new(tag, cls)`: кез келген тег атауы бойынша элемент құрады
- `$div(cls)`, `$b(cls)`, `$span(cls)`, `$a(cls)`, `$img(cls)`: жиі қолданылатын семантикалық тораптарды құрады
- `$scroll(cls)`: сырғыту контейнер элементін құрады
- `$root()`: `document.body`-ны қайтарады

### Тораптармен жұмыс

- `$txt(el, text)`: `textContent`-ты орнатады, `null` немесе `undefined` берілгенде бос тізбекке қояды
- `$cls(el, cls)`: элементтің `className`-сын ауыстырады
- `$attr(el, key, val)`: қасиет мәнін жазып жібереді; `val` `true` болғанда бос қасиет жазылады, `false`, `null` немесе `undefined` болғанда қасиет жойылады
- `$style(el, style_obj)`: инлайн стиль тізбегін немесе стиль объектісін тікелей біріктіруді қолдайды
- `$add(parent, ...child_li)`: аяғына бала тораптарды жиынтық қосады
- `$ins(parent, child, ref)`: `ref` торабының алдына бала торапты қосады (`ref` алынғанда соңына қосады)
- `$rm(parent, child)`: ата торабынан белгіленген бала торапты алып тастайды

### Оқиғаларды бақылау

- `$on(el, evt, fn)`: оқиғаны бақылауды байланыстырып, бөлу функциясын қайтарады; платформааралық біркелкілікті қамтамасыз ету үшін `tap` оқиғасы браузерде автоматты түрде `click`-ке сәйкестендіріледі
- `$esc(fn)`: `document.body`-да `keyup` арқылы `Escape` түймесін бақылайды; қазіргі фокус `INPUT` немесе `TEXTAREA` ішінде болса, алдымен фокусты жою орындалады, өзгерше `fn()` іске қосылады, бөлу функциясын қайтарады

### css және cssLoad

`@webc.site/web/css.js`-тен импортталады, тәуелсіз жинау және онлайн URL арқылы импортталатын компоненттерге автоматты түрде дубликациясыз стильдерді бекіту үшін:

- `css(txt, root = document)`: мәтін мазмұны бойынша `root`-та дубликацияны жоқ етеді, бірінші кезекте `CSSStyleSheet` және `adoptedStyleSheets` арқылы енгізеді, қолдау болмаса `<style>` торабына жазуға өтеді
- `cssLoad(url, doc = document)`: нормативті URL бойынша дубликацияны жоқ етеді, `document.head`-ке `<link rel="stylesheet">` қосады

### clipWrite

`@webc.site/web/clip.js`-тен импортталады, браузердің `navigator.clipboard.writeText(text)` әдісі арқылы мәтінді жазып жібереді.

### scrollBind

`@webc.site/web/scroll.js`-тен импортталады:

- `scrollBind(root, view, inner, bar, si, is_h = false)`: `view` және `inner` элементтерінде үстіне тұру арқылы тартылатын виртуалды сырғыту жолағын (`bar`) және тайгерді (`si`) байланыстырады, `ResizeObserver` және микро-тапсырмалар арқылы өлшемдерді автоматты синхрондандырады, `[sync, unmount]` басқару тобын қайтарады.
