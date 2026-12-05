# @webc.site/web

Pārlūka natīvās DOM minimālas manipulēšanas primitīvu bibliotēka bez virtuālās DOM un izpildes laika šablonu pārskaitīšanas pārslodzes.

Visas saskarnes [Lynx](https://lynxjs.org/) būvēšanas režīmā var tikt automātiski kartētas ar [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild) līdzvērtīgām [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) mezgla primitīvēm.

## Lietošana

Demonstrācija no [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/web/examples/basic.js):

```js
import { $add, $attr, $b, $cls, $div, $on, $style, $txt } from '@webc.site/web'
import { clipWrite } from '@webc.site/web/clip.js'

const TEXT = 'https://webc.site'

// Pievieno statusa joslu ar noklikšķināšanas-likošanas darbību un atgriež atvienošanas funkciju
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

## Saskarnes

### Mezglu izveide

Šīs funkcijas izveido atbilstošus birkju elementus un iestata `className`, ja tiek pārietāta netukša `cls`:

- `$new(tag, cls)`: Izveido elementu pēc jebkura birkas nosaukuma
- `$div(cls)`, `$b(cls)`, `$span(cls)`, `$a(cls)`, `$img(cls)`: Izveido bieži lietotos semantiskos mezglus
- `$scroll(cls)`: Izveido ritināšanas konteinera elementu
- `$root()`: Atgriež `document.body`

### Mezglu operācijas

- `$txt(el, text)`: Iestata `textContent`; ja tiek pārietāta `null` vai `undefined`, iestata tukšu virkni
- `$cls(el, cls)`: Pārklāj elementa `className`
- `$attr(el, key, val)`: Raksta atribūta vērtību; ja `val` ir `true`, raksta tukšu atribūtu, ja `false`, `null` vai `undefined`, noņem atribūtu
- `$style(el, style_obj)`: Atbalsta iekļautā stila virkni vai tiešu stila objekta apvienošanu
- `$add(parent, ...child_li)`: Grupā pievieno bērnu mezglus beigās
- `$ins(parent, child, ref)`: Ievieto bērnu mezglu pirms `ref` mezgla (ja `ref` ir izlaists, pievieno beigās)
- `$rm(parent, child)`: Noņem norādīto bērnu mezglu no vecāka mezgla

### Notikumu klausīšanās

- `$on(el, evt, fn)`: Saista notikuma klausītāju un atgriež atsaites funkciju; lai nodrošinātu vienveidību starp platformām, notikuma nosaukums `tap` tiek automātiski kartēts kā pārlūka `click`
- `$esc(fn)`: Uz `document.body` klausās `Escape` taustiņa `keyup`; ja fokuss atrodas `INPUT` vai `TEXTAREA` elementā, vispirms izpilda fokusa zudumu, pretējā gadījumā izsauc `fn()`, un atgriež atsaites funkciju

### css un cssLoad

Ievadīts no `@webc.site/web/css.js`, automātiskai stilu deduplikācijai neatkarīgajā saistīšanā un tiešsaistes URL komponentu ievadīšanā:

- `css(txt, root = document)`: Deduplikācija pēc teksta satura attiecībā uz `root`, prioritāti dodot `CSSStyleSheet` un `adoptedStyleSheets` ievadīšanai; ja atbalsts nav pieejams, raksta `<style>` mezglu
- `cssLoad(url, doc = document)`: Deduplikācija pēc normalizēta URL, pievieno `<link rel="stylesheet">` uz `document.head`

### clipWrite

Ievadīts no `@webc.site/web/clip.js`, izsauk pārlūka `navigator.clipboard.writeText(text)` teksta rakstīšanai.

### scrollBind

Ievadīts no `@webc.site/web/scroll.js`:

- `scrollBind(root, view, inner, bar, si, is_h = false)`: Saista karognīšanas-vilkšanas virtuālo ritināšanas joslu `bar` / slēdzeni `si` uz `view` un `inner`, automātiski sinhronizē izmērus ar `ResizeObserver` un mikrouzdevumiem, atgriež `[sync, unmount]` vadības telpi.
