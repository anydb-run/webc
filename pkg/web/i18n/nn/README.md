# @webc.site/web

Eit minimalistisk primitivbibliotek for opphavleg browser-DOM-manipulering, utan virtuell DOM eller kjørstidsmal-analyseskostnad.

Alle interfas kan i [Lynx](https://lynxjs.org/) byggjemodus automatisk mappast over til ekvivalente [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) nodeprimitivar av [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild).

## Bruk

Demonstrasjonen kjem frå [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/web/examples/basic.js):

```js
import { $add, $attr, $b, $cls, $div, $on, $style, $txt } from '@webc.site/web'
import { clipWrite } from '@webc.site/web/clip.js'

const TEXT = 'https://webc.site'

// Monter ein statuslinje med klikk-til-kopier-handling og returner oppmonteringsfunksjonen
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

## Interfas

### Nodskap

Følgjande funksjonar skapar tilsvarande tag-element og set `className` når ein ikkje-tom `cls` vert overleidd:

- `$new(tag, cls)`: Skapar eit element med valfritt tag-namn
- `$div(cls)`, `$b(cls)`, `$span(cls)`, `$a(cls)`, `$img(cls)`: Skapar vanlege semantiske noder
- `$scroll(cls)`: Skaper ein skrollkontainer
- `$root()`: Returnerer `document.body`

### Nodemanipulering

- `$txt(el, text)`: Set `textContent`; set tom streng når `null` eller `undefined` vert overleidd
- `$cls(el, cls)`: Overskriv elementets `className`
- `$attr(el, key, val)`: Skriv attributtverdi; skriv tom attributt når `val` er `true`, fjern attributten når `false`, `null` eller `undefined`
- `$style(el, style_obj)`: Støttar inline-stilstreng eller direkte sammanslåing av stilobjekt
- `$add(parent, ...child_li)`: Legg til undernoder i hop til slutt
- `$ins(parent, child, ref)`: Set inn undernode før `ref`-noden (legg til til slutt når `ref` er utelaten)
- `$rm(parent, child)`: Fjern spesifisert undernode frå foreldrenoden

### Hendingssjåar

- `$on(el, evt, fn)`: Bind hendingssjåar og returner oppbindingsfunksjon; for plattform-ufavhengigheit vert hendingsnamnet `tap` automatisk mappat til browser-`click`
- `$esc(fn)`: Lyttar på `Escape`-tast ved `keyup` i `document.body`; om fokus no er inne i `INPUT` eller `TEXTAREA`, utfør først fjerning av fokus, annars aktiver `fn()`, og returner oppbindingsfunksjon

### css og cssLoad

Importert frå `@webc.site/web/css.js`, for at sjølvstendig pakking og komponentar importerte frå online URL skal automatisk montere dedupserte stilar:

- `css(txt, root = document)`: Dedupliserer `root` basert på tekstinnhald, foretrekkje innsprøyting via `CSSStyleSheet` og `adoptedStyleSheets`, nedgrader til å skrive `<style>`-node når ikkje støtta
- `cssLoad(url, doc = document)`: Dedupliserer basert på normalisert URL, legg til `<link rel="stylesheet">` i `document.head`

### clipWrite

Importert frå `@webc.site/web/clip.js`, kallar browseren sin `navigator.clipboard.writeText(text)` for å skrive tekst.

### scrollBind

Importert frå `@webc.site/web/scroll.js`:

- `scrollBind(root, view, inner, bar, si, is_h = false)`: Bind hover-dra virtuelle rullebjelke `bar` / glidebalk `si` på `view` og `inner`, synkroniser dimensjonar automatisk via `ResizeObserver` og mikroppgåver, returner kontrolltupelen `[sync, unmount]`.
