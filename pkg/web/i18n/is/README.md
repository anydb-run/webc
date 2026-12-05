# @webc.site/web

Einfalt safn fyrir innbyggðar DOM-aðgerðir í vafra, án kostnaðar vegna sýndar-DOM eða skiljungar á sniðmátum í keyrslu.

Allar viðmótin geta í [Lynx](https://lynxjs.org/) smíðaaðferðinni verið sjálfkrafa vörpuð af [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild) yfir á samsvarandi [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) hnútprimitíf.

## Notkun

Dæmið kemur úr [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/web/examples/basic.js):

```js
import { $add, $attr, $b, $cls, $div, $on, $style, $txt } from '@webc.site/web'
import { clipWrite } from '@webc.site/web/clip.js'

const TEXT = 'https://webc.site'

// Festu stöðustiku með smellihernaði til að afrita og skila afsetningarfalli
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

## Viðmót

### Hnútsmótun

Eftirfarandi föll búa til samsvarandi tákneiningar og stilla `className` þegar ótómur `cls` er gefinn upp:

- `$new(tag, cls)`: Býr til einingu út frá hvaða táknnafni sem er
- `$div(cls)`、`$b(cls)`、`$span(cls)`、`$a(cls)`、`$img(cls)`: Búa til algenga merkingarhnúta
- `$scroll(cls)`: Býr til rúllanlegt innihaldsgeymir
- `$root()`: Skilar `document.body`

### Hnútaaðgerðir

- `$txt(el, text)`: Stillir `textContent`; ef `null` eða `undefined` er gefið upp verður strengurinn tómur
- `$cls(el, cls)`: Yfirskrifar `className` einingarinnar
- `$attr(el, key, val)`：Skrifa gildi eiginleika; þegar `val` er `true` er tómur eiginleiki skrifaður, en þegar `val` er `false`, `null` eða `undefined` er eiginleikinn fjarlægður.
- `$style(el, style_obj)`：Styður bæði innfelld stílgildi á strengformi og beina samruna stílhluta
- `$add(parent, ...child_li)`：Bætir fjölda undirhnúta við í lokinn
- `$ins(parent, child, ref)`：Innsettu undirhnútinn fyrir framan `ref`-hnútinn (ef `ref` er sleppt er honum bætt við í lok)
- `$rm(parent, child)`：Fjarlægja tiltekinn undirhnút frá yfirhnút

### Atburðareftirlit

- `$on(el, evt, fn)`：Bindir atburðarathyglis og skilar falli til að losa bindingu; til að tryggja samræmda virkni yfir mismunandi umhverfi er atburðarnafnið `tap` sjálfkrafa virst yfir í `click` í vafranum
- `$esc(fn)`：Hlustar á `Escape`-takkann í `keyup`-atburði á `document.body`; ef núverandi fókus er innan `INPUT` eða `TEXTAREA` er fókusinu fyrst fjarlægt, annars er `fn()` keyrt og afgangsfall er skilað.

### css og cssLoad

Innflutt frá `@webc.site/web/css.js`, til sjálfstæðrar pakkanir og íhluta með netið URL-innflutningi, til sjálfvirkrar festingar og tvítekningafjarlægingar stíla:

- `css(txt, root = document)`: Fjarlægir tvítekningar úr `root` út frá textainnihaldi; setur fyrst inn með `CSSStyleSheet` og `adoptedStyleSheets`, en ef ekki styðst skrifar niður í `<style>`-hnút
- `cssLoad(url, doc = document)`：Fjarlægja tvítekningar samkvæmt staðlaðri URL og bæta við `<link rel="stylesheet">` í `document.head`

### clipWrite

Fluttu frá `@webc.site/web/clip.js` og kallaðu á `navigator.clipboard.writeText(text)` í vafranum til að skrifa textann.

### scrollBind

Frá `@webc.site/web/scroll.js` innflutt:

- `scrollBind(root, view, inner, bar, si, is_h = false)`：Tengir fastan sýndarhlífarhlíf `bar` / glíðara `si` við `view` og `inner`, samstillir stærðir sjálfkrafa með `ResizeObserver` og örverkefnum og skilar stýringartuplinu `[sync, unmount]`.
