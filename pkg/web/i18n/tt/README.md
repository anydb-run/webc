# @webc.site/web

Браузерның тумыштан килгән DOM-ы белән эш итү өчен минималь операцияләр китапханәсе; виртуаль DOM һәм эш вакытында шаблонарны анализлау чыгымнары юк.

Барлык интерфейсларны [Lynx](https://lynxjs.org/) төзү режимында [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild) ярдәмендә тиң [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) төен операцияләренә автоматик рәвештә бәйләп була.

## Куллану

Демонстрация [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/web/examples/basic.js) файлыннан алынган:

```js
import { $add, $attr, $b, $cls, $div, $on, $style, $txt } from '@webc.site/web'
import { clipWrite } from '@webc.site/web/clip.js'

const TEXT = 'https://webc.site'

// Басып күчерү гамәле булган хәл юлсын беркетә һәм аны бетерү функциясен кайтара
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

## Интерфейслар

### Төеннәр булдыру

Түбәндәге функцияләр тиешле тег элементларын булдыра һәм буш булмаган `cls` күчерелгәндә `className` үзлеген билгели:

- `$new(tag, cls)` — теләсә нинди тег исеме буенча элемент булдыра
- `$div(cls)`、`$b(cls)`、`$span(cls)`、`$a(cls)`、`$img(cls)` — еш кулланыла торган семантик төеннәр булдыра
- `$scroll(cls)` — күчерелә торган контейнер элементы булдыра
- `$root()` — `document.body` элементын кайтара

### Төеннәр белән эш итү

- `$txt(el, text)` — `textContent` үзлеген билгели; `null` яки `undefined` күчерелгәндә юлны буш юлга әйләндерә
- `$cls(el, cls)` — элементның `className` үзлеген яңартып билгели
- `$attr(el, key, val)`：атрибут кыйммәтен язу; `val` — `true` булса, буш атрибут яза, ә `false`, `null` яки `undefined` булса, атрибутны бетерә
- `$style(el, style_obj)`：Инлайн стильләр юлларын яки турыдан-туры стильләр объектын берләштерүне хуплый
- `$add(parent, ...child_li)`：соңга берьюлы берничә бала төенен өстәү
- `$ins(parent, child, ref)`：`ref` төенен алдыннан бала төенен өстәү (`ref` күрсәтелмәсә, ахырга өстәлә)
- $rm(parent, child)：ата төеннән билгеләнгән бала төенне бетерү

### Вакыйгаларны тыңлау

- `$on(el, evt, fn)`：вакыйга тыңлаучысын бәйләп, аны өзү функциясен кайтара; төрле платформаларны бердәй итү өчен, `tap` вакыйга исеме браузердагы `click` вакыйгасына автоматик рәвештә туры китерелә
- `$esc(fn)`：`document.body` өчен `keyup` вакыйгасында `Escape` төймәсен күзәтә; әгәр хәзерге фокус `INPUT` яки `TEXTAREA` эчендә булса, башта фокустан чыгу гамәлен башкара, югыйсә `fn()` функциясен эшләтеп җибәрә һәм бәйләнешне өзү функциясен кайтара

### css һәм cssLoad

`@webc.site/web/css.js` файлыннан импортлау — аерым пакетлау һәм онлайн URL аша импортланган компоненттар өсөн стильдәрҙе автоматик тоташтырыуҙа ҡабатланыуҙан ҡотола:

- `css(txt, root = document)` — текст йөкмәткеһе буйынса `root` өсөн ҡабатланыуҙан ҡотола; тәү сиратта `CSSStyleSheet` һәм `adoptedStyleSheets` аша индерелә, мөмкин булмаһа, `<style>` төйөнөнә яҙыуға күсә
- `cssLoad(url, doc = document)`：стандартлаштырылган URL буенча кабатлануын бетереп, `document.head` өстенә `<link rel="stylesheet">` өсти.

### clipWrite

`@webc.site/web/clip.js` файлыннан импортлап, браузерның `navigator.clipboard.writeText(text)` ысулын чакырып, текстны язарга.

### scrollBind

`@webc.site/web/scroll.js` файлыннан импорт:

- `scrollBind(root, view, inner, bar, si, is_h = false)` — `view` һәм `inner` элементларына күчеш вакытында тартып идарә ителә торган виртуаль скроллбар `bar` / слайдер `si` элементларын бәйләү; `ResizeObserver` һәм микро-тапшырулар ярдәмендә үлчәмнәрне автоматик синхронлаштыра, үзгәртүләрне контрольдә тоту өчен `[sync, unmount]` кортежын кайтара.
