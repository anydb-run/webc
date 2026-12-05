# @webc.site/web

Minimalistička knjižnica prirora za rad s domaćim DOM-om preglednika, bez virtualnog DOM-a ni troškova analiziranja predloška u vrijeme izvođenja.

Svi sučelji u [Lynx](https://lynxjs.org/) načinu izgradnje automatski se mapiraju putem [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild) na ekvivalentne [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) čvorne prirora.

## Upotreba

Demonstracija iz [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/web/examples/basic.js):

```js
import { $add, $attr, $b, $cls, $div, $on, $style, $txt } from '@webc.site/web'
import { clipWrite } from '@webc.site/web/clip.js'

const TEXT = 'https://webc.site'

// Poveži traku stanja s akcijom kopiranja klikom i vrati funkciju odvajanja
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

## Sučelje

### Stvaranje čvorova

Sljedeće funkcije stvaraju odgovarajuće elemente s oznakama i postavljaju `className` kada se preda neprazan `cls`:

- `$new(tag, cls)` – stvara element prema bilo kojem nazivu oznake
- `$div(cls)`, `$b(cls)`, `$span(cls)`, `$a(cls)`, `$img(cls)` – stvaranje čestih semantičkih čvorova
- `$scroll(cls)` – stvara kontejner za kretanje
- `$root()` – vraća `document.body`

### Operacije s čvorovima

- `$txt(el, text)` – postavlja `textContent`; pri prenošenju `null` ili `undefined` postavlja prazan niz znakova
- `$cls(el, cls)` – nadopisuje `className` elementa
- `$attr(el, key, val)` – upisuje vrijednost atributa; kada je `val` `true`, upisuje prazan atribut, a kada je `false`, `null` ili `undefined`, uklanja atribut
- `$style(el, style_obj)` – podržava niz znakova inline stilova ili izravno spajanje objekta stilova
- `$add(parent, ...child_li)` – bulk dodaje potčvorove na kraj
- `$ins(parent, child, ref)` – ubacuje potčvor ispred čvora `ref` (ako se izostavi `ref`, dodaje se na kraj)
- `$rm(parent, child)` – uklanja zadani potčvor iz roditeljskog čvora

### Praćenje događaja

- `$on(el, evt, fn)` – veže praćenje događaja i vraća funkciju odvajanja; radi uniformnosti između platformi, naziv događaja `tap` automatski se mapira na `click` preglednika
- `$esc(fn)` – na `document.body` prati tip `Escape` u `keyup`; ako je trenutna fokusa unutar `INPUT` ili `TEXTAREA`, prvo se izvrši gubitak fokusa, inače se pokreće `fn()`, i vraća funkciju odvajanja

### css i cssLoad

Uvozi se iz `@webc.site/web/css.js`, za automats

- `css(txt, root = document)`: uklanja duplikate na temelju sadržaja teksta u `root`, prioritetno ubacuje stilove putem `CSSStyleSheet` i `adoptedStyleSheets`, a kod nepodržanosti vraća se na zapis u čvor `<style>`
- `cssLoad(url, doc = document)`: uklanja duplikate prema normiranom URL-u i dodaje `<link rel="stylesheet">` u `document.head`

### clipWrite

Uvozi se iz `@webc.site/web/clip.js` i poziva pregledničku metodu `navigator.clipboard.writeText(text)` za pisanje teksta.

### scrollBind

Uvozi se iz `@webc.site/web/scroll.js`:

- `scrollBind(root, view, inner, bar, si, is_h = false)`: na `view` i `inner` vezuje virtualnu traku za skrolanje `bar` / klizač `si` s podrškom za klizanje i povlačenje, automatski sinhronizira dimenzije putem `ResizeObserver` i mikroposlova te vraća kontrolnu metu `[sync, unmount]`.
