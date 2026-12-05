# @webc.site/web

Бібліятэка мінімалістычных прымітываў аперацый над натыўным DOM браўзера, без віртуальнага DOM і выдаткаў на разбор шаблонаў у рантайме.

Усе інтэрфейсы ў рэжыме зборкі [Lynx](https://lynxjs.org/) могуць быць аўтаматычна адлюстраваны з дапамогай [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild) на эквівалентныя прымітывы вузлоў [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx).

## Выкарыстанне

Дэманстрацыя з [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/web/examples/basic.js):

```js
import { $add, $attr, $b, $cls, $div, $on, $style, $txt } from '@webc.site/web'
import { clipWrite } from '@webc.site/web/clip.js'

const TEXT = 'https://webc.site'

// Мантаванне статуснай панэлі з дзеяннем капіравання па кліку і вяртанне функцыі дэмантавання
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

## Інтэрфейсы

### Стварэнне вузлоў

Наступныя функцыі ствараюць элементы адпаведнага тэга і ўсталёўваюць `className`, калі перададзены непусты `cls`:

- `$new(tag, cls)`: стварае элемент з адвольным імем тэга
- `$div(cls)`, `$b(cls)`, `$span(cls)`, `$a(cls)`, `$img(cls)`: ствараюць агульнаўжываныя семантычныя вузлы
- `$scroll(cls)`: стварае элемент кантэйнера пракруткі
- `$root()`: вяртае `document.body`

### Аперацыі з вузламі

- `$txt(el, text)`: усталёўвае `textContent`; калі перададзены `null` або `undefined`, усталёўвае пусты радок
- `$cls(el, cls)`: перазапісвае `className` элемента
- `$attr(el, key, val)`: запісвае значэнне атрыбута; калі `val` роўна `true`, запісвае пусты атрыбут; калі `false`, `null` або `undefined`, выдаляе атрыбут
- `$style(el, style_obj)`: падтрымлівае радок убудаваных стыляў або непасрэднае аб’яднанне аб’екта стыляў
- `$add(parent, ...child_li)`: далучае даччыныя вузлы ў канец пакетна
- `$ins(parent, child, ref)`: устаўляе даччыны вузел перад вузлом `ref` (калі `ref` прапушчаны, далучае ў канец)
- `$rm(parent, child)`: выдаляе пазначаны даччыны вузел з бацькоўскага вузла

### Прослухоўванне падзей

- `$on(el, evt, fn)`: прывязвае праслухоўнік падзей і вяртае функцыю адвязкі; для забеспячэння міжплатформавай уніфікацыі імя падзеі `tap` аўтаматычна адлюстроўваецца на браўзерную падзею `click`
- `$esc(fn)`: на `document.body` слухае націск `Escape` у `keyup`; калі фокус цяпер унутры `INPUT` або `TEXTAREA`, спачатку здымае фокус, інакш выклікае `fn()`, і вяртае функцыю адвязкі

### css і cssLoad

Імпартуецца з `@webc.site/web/css.js`; для самастойнай зборкі і кампанентаў, якія імпартуюцца па анлайн-URL, аўтаматычна мантуе стылі без дублявання:

- `css(txt, root = document)`: дэдубліруе па тэкставым змесце адносна `root`, пераважна ўводзіць праз `CSSStyleSheet` і `adoptedStyleSheets`, а калі гэта не падтрымліваецца — запісвае ў вузел `<style>` як запасны варыянт
- `cssLoad(url, doc = document)`: дэдубліруе па нармалізаваным URL, далучае `<link rel="stylesheet">` да `document.head`

### clipWrite

Імпартуецца з `@webc.site/web/clip.js`; выклікае браўзерны `navigator.clipboard.writeText(text)` для запісу тэксту.

### scrollBind

Імпартуецца з `@webc.site/web/scroll.js`:

- `scrollBind(root, view, inner, bar, si, is_h = false)`: прывязвае да `view` і `inner` віртуальную паласу пракруткі `bar` / паўзунок `si` з магчымасцю навядзення і перацягвання, аўтаматычна сінхранізуе памеры праз `ResizeObserver` і мікразадачы, вяртае кіруючы картэж `[sync, unmount]`.
