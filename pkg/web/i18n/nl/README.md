# @webc.site/web

Een minimalistische primitievenbibliotheek voor DOM-manipulatie op basis van de browser-eigen DOM, zonder overhead van virtuele DOM of runtime-sjablonparsing.

Alle interfaces worden in de [Lynx](https://lynxjs.org/) buildmodus automatisch gemappt door [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild) naar de equivalente knoopprimitieven van [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx).

## Gebruik

Demonstratie uit [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/web/examples/basic.js):

```js
import { $add, $attr, $b, $cls, $div, $on, $style, $txt } from '@webc.site/web'
import { clipWrite } from '@webc.site/web/clip.js'

const TEXT = 'https://webc.site'

// Koppel een statusbalk met een klik-om-te-kopiëren-actie en geef de ontkoppelingsfunctie terug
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

## Interfaces

### Knoopcreatie

De onderstaande functies maken het bijbehorende tag-element aan en stellen `className` in wanneer een niet-lege `cls` wordt doorgegeven:

- `$new(tag, cls)`: Maakt een element aan met een willekeurige tagnaam
- `$div(cls)`, `$b(cls)`, `$span(cls)`, `$a(cls)`, `$img(cls)`: Maakt gangbare semantische knooppunten aan
- `$scroll(cls)`: Maakt een scrollcontainer-element aan
- `$root()`: Geeft `document.body` terug

### Knoopoperaties

- `$txt(el, text)`: Stelt `textContent` in; bij doorgeven van `null` of `undefined` wordt een lege string gezet
- `$cls(el, cls)`: Overschrijft de `className` van het element
- `$attr(el, key, val)`: Schrijft een attribuutwaarde; wanneer `val` `true` is, wordt een leeg attribuut geschreven; bij `false`, `null` of `undefined` wordt het attribuut verwijderd
- `$style(el, style_obj)`: Ondersteunt inline stylestrings of directe samenvoeging van styleobjecten
- `$add(parent, ...child_li)`: Voegt batchsgewijs dochterknooppunten toe aan het einde
- `$ins(parent, child, ref)`: Voegt een dochterknoop in vóór het `ref`-knoop (indien `ref` wordt weggelaten, wordt het aan het einde toegevoegd)
- `$rm(parent, child)`: Verwijdert het opgegeven dochterknoop uit de ouderknoop

### Evenluisterring

- `$on(el, evt, fn)`: Binds een evenluisteraar en geeft een ontkoppelingsfunctie terug; voor consistente cross-platform gedrag wordt de evennaam `tap` automatisch gemappt naar de browser `click`
- `$esc(fn)`: Luistert op `document.body` naar de `Escape`-toets bij `keyup`; indien de focus zich in een `INPUT`- of `TEXTAREA`-element bevindt, wordt eerst de focus verwijderd, anders wordt `fn()` aangeroepen; geeft een ontkoppelingsfunctie terug

### css en cssLoad

Wordt geïmporteerd vanuit `@webc.site/web/css.js`, voor automatische stijlontdubbeling bij losse bundling en componenten die via een online-URL worden geïmporteerd:

- `css(txt, root = document)`: Ontdubbelt op basis van de tekstinhoud ten opzichte van `root`; injecteert met voorkeur via `CSSStyleSheet` en `adoptedStyleSheets`, met terugval naar een `<style>`-knoop indien niet ondersteund
- `cssLoad(url, doc = document)`: Ontdubbelt op basis van een genormaliseerde URL en voegt een `<link rel="stylesheet">` toe aan `document.head`

### clipWrite

Wordt geïmporteerd vanuit `@webc.site/web/clip.js` en roept de browserfunctie `navigator.clipboard.writeText(text)` aan om tekst te schrijven.

### scrollBind

Wordt geïmporteerd vanuit `@webc.site/web/scroll.js`:

- `scrollBind(root, view, inner, bar, si, is_h = false)`: Binds een hover- en sleepvirtuele scrollbar `bar` / schuifregelaar `si` aan `view` en `inner`; syncroniseert maten automatisch via `ResizeObserver` en microtaken; geeft de controle-tuple `[sync, unmount]` terug.
