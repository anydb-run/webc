# @webc.site/web

Ultralahek knjižni preprimitivov za operacije z nativnim brskalniškim DOM, brez virtuelnega DOM in stroškov razreševanja predlog v času izvajanja.

Vsi vmesniki v načinu gradnje [Lynx](https://lynxjs.org/) se samodejno preslikajo prek [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild) v ekvivalentne primitive vozlišč [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx).

## Uporaba

Prikaz iz [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/web/examples/basic.js):

```js
import { $add, $attr, $b, $cls, $div, $on, $style, $txt } from '@webc.site/web'
import { clipWrite } from '@webc.site/web/clip.js'

const TEXT = 'https://webc.site'

// Namesti trak stanja s klikom za kopiranje in vrne funkcijo za odmontiranje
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

## Vmesnik

### Ustvarjanje vozlišč

Naslednje funkcije ustvarijo elemente z ustrezno oznako in nastavijo `className`, če je podana nenična `cls`:

- `$new(tag, cls)`: ustvarjanje elementa po poljubnem imenu oznake
- `$div(cls)`, `$b(cls)`, `$span(cls)`, `$a(cls)`, `$img(cls)`: ustvarjanje pogostih semantičnih vozlišč
- `$scroll(cls)`: ustvarjanje drsnega kontejnerskega elementa
- `$root()`: vrne `document.body`

### Operacije z vozlišči

- `$txt(el, text)`: nastavi `textContent`; ob prenosu `null` ali `undefined` postavi prazen niz
- `$cls(el, cls)`: prepiše `className` elementa
- `$attr(el, key, val)`: zapiše vrednost lastnosti; če je `val` enak `true`, zapiše prazno lastnost, če je `false`, `null` ali `undefined`, odstrani lastnost
- `$style(el, style_obj)`: podpira niz vgrajenih slogov ali neposredno združevanje objekta slogov
- `$add(parent, ...child_li)`: na konec doda več podrejenih vozlišč hkrati
- `$ins(parent, child, ref)`: vstavi podrejeno vozlišče pred vozlišče `ref` (če `ref` izpustite, se doda na konec)
- `$rm(parent, child)`: odstrani določeno podrejeno vozlišče iz nadrejenega vozlišča

### Poslušanje dogodkov

- `$on(el, evt, fn)`: veže poslušalca dogodka in vrne funkcijo za odvezo; za doslednost med platformami se ime dogodka `tap` samodejno preslika v brskalniški `click`
- `$esc(fn)`: na `document.body` posluša tipko `Escape` ob `keyup`; če je trenutno osredotočenje v `INPUT` ali `TEXTAREA`, najprej odvzame osredotočenje, sicer sproži `fn()`, in vrne funkcijo za odvezo

### css in cssLoad

Uvoženo iz `@webc.site/web/css.js`, za samodejno namestitev in odstranjevanje podvojenih slogov v ločenem pakiranju ter komponentah, uvoženih s spletnega URL:

- `css(txt, root = document)`：na podlagi vsebine besedila odstrani podvojke iz `root`, pri čemer najprej poskuša vložiti list slogov prek `CSSStyleSheet` in `adoptedStyleSheets`, ob neuspehu pa jih zaobilazno zapiše v vozlišče `<style>`
- cssLoad(url, doc = document): po standardiziranem URL-ju odstrani podvajanja in v `document.head` doda `<link rel="stylesheet">`

### clipWrite

Uvozite iz `@webc.site/web/clip.js` in pokličite `navigator.clipboard.writeText(text)` v brskalniku, da vstavite besedilo.

### scrollBind

Uvozi iz `@webc.site/web/scroll.js`:

- `scrollBind(root, view, inner, bar, si, is_h = false)`：Na `view` in `inner` veže virtualni drsnik `bar` / kljukico `si` za vlečenje ob hojniku, ki samodejno sinhronizira dimenzije prek `ResizeObserver` in mikro-nalog; vrača tuple `[sync, unmount]` za nadzor.
