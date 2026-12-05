# @webc.site/web

Ett minimalistiskt bibliotek för nativa DOM-primitiver, utan virtuell DOM eller kostnader för körtidens malltolkning.

Alla gränssnitt kan under [Lynx](https://lynxjs.org/)-byggläget automatiskt mappas av [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild) till ekvivalenta [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx)-nodprimitiver.

## Användning

Demonstration från [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/web/examples/basic.js):

```js
import { $add, $attr, $b, $cls, $div, $on, $style, $txt } from '@webc.site/web'
import { clipWrite } from '@webc.site/web/clip.js'

const TEXT = 'https://webc.site'

// Montera ett statusfält med klick-för-kopieringsfunktion och returnera en avmonteringsfunktion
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

## Gränssnitt

### Nodskap

Följande funktioner skapar motsvarande taggelement och sätter `className` när en icke-tom `cls` skickas in:

- `$new(tag, cls)`: Skapar ett element med valfri taggnamn
- `$div(cls)`, `$b(cls)`, `$span(cls)`, `$a(cls)`, `$img(cls)`: Skapar vanliga semantiska noder
- `$scroll(cls)`: Skapar ett rullbart containerelement
- `$root()`: Returnerar `document.body`

### Nodoperationer

- `$txt(el, text)`: Sätter `textContent`; överförs `null` eller `undefined` sätts ett tomt strängvärde
- `$cls(el, cls)`: Överstyr elementets `className`
- `$attr(el, key, val)`: Skriver in ett attributvärde; när `val` är `true` skrivs ett tomt attribut, medan `false`, `null` eller `undefined` tar bort attributet
- `$style(el, style_obj)`: Stödjer antingen en inline-stilsträng eller direkta sammanslagning av ett stilobjekt
- `$add(parent, ...child_li)`: Läder flera undernoder i slutet på en gång
- `$ins(parent, child, ref)`: Infogar undernoden innan `ref`-noden (vid utelämnad `ref` läggs den i slutet)
- `$rm(parent, child)`: Tar bort angiven undernod från föräldernoden

### Händelselyssnare

- `$on(el, evt, fn)`: Binder en händelselyssnare och returnerar en avbindningsfunktion; för enhetlighet över plattformar mappas händelsenamnet `tap` automatiskt till webblansarens `click`
- `$esc(fn)`: Lyssnar på `Escape` i `keyup` på `document.body`; om fokus för närvarande ligger i en `INPUT` eller `TEXTAREA` utförs en defokusering först, annars utlöses `fn()`, och en avbindningsfunktion returneras

### css och cssLoad

Importerad från `@webc.site/web/css.js`, för oberoende bundling och online-URL-import av komponenter som automatiskt monterar deduplicerade stilar:

- `css(txt, root = document)`: Deduplicerar baserat på textinnehåll för `root`, föredrar injicering via `CSSStyleSheet` och `adoptedStyleSheets`; vid ej stöd återskrivs till en `<style>`-nod
- `cssLoad(url, doc = document)`: Deduplicerar baserat på normaliserad URL, lägger till `<link rel="stylesheet">` i `document.head`

### clipWrite

Importerad från `@webc.site/web/clip.js`, anropar webblansarens `navigator.clipboard.writeText(text)` för att skriva text.

### scrollBind

Importerad från `@webc.site/web/scroll.js`:

- `scrollBind(root, view, inner, bar, si, is_h = false)`: Binder en hover-drag virtuella scrollbar `bar` / glida `si` på `view` och `inner`, med automatisk storlekssynk via `ResizeObserver` och mikrouppgifter, returnerar `[sync, unmount]`-styrtupel.
