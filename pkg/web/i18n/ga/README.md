# @webc.site/web

Leabharlann phríomhúil shimplí don DOM dúchasach brabhsálaí, gan costas DOM fíorúil ná anailís teimpléad ag an am rite.

Sa mhód tógála [Lynx](https://lynxjs.org/), féadfar gach comhéadan a mhapáil go huathoibríoch ag [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild) chuig na príomhphointí comhfhreagracha de [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx).

## Úsáid

Tá an léirithe bunaithe ar [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/web/examples/basic.js):

```js
import { $add, $attr, $b, $cls, $div, $on, $style, $txt } from '@webc.site/web'
import { clipWrite } from '@webc.site/web/clip.js'

const TEXT = 'https://webc.site'

// Bain isteach barra stádais a bhfuil gníomh cóipeála ar chliceáil aige agus tabhair ar ais an fheidhm díbhainte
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

## Comhéadain

### Cruthú nóid

Cruthaíonn na feidhmeanna seo a leanas na heilimintí lipéid comhfhreagracha, agus socraíonn siad `className` má thugtar `cls` neamhfholamh isteach:

- `$new(tag, cls)`: Cruthaigh eilimint de réir ainm lipéid ar bith
- `$div(cls)`、`$b(cls)`、`$span(cls)`、`$a(cls)`、`$img(cls)`: Cruthaigh nóid chiallacha coitianta
- `$scroll(cls)`: Cruthaigh eilimint coimeádáin scrollaithe
- `$root()`: Tabhair ar ais `document.body`

### Oibríochtaí nóid

- `$txt(el, text)`: Socraigh `textContent`; má thugtar `null` nó `undefined` isteach, cuirtear string folamh ann
- `$cls(el, cls)`: Sáraigh `className` na heiliminte
- `$attr(el, key, val)`: Scríobh luach airtrí; má tá `val` cothrom le `true`, scríobhtar airtrí folamh, agus má tá `val` cothrom le `false`, `null` nó `undefined`, baintear an t-airtrí
- `$style(el, style_obj)`: Tacaíonn sé le string stíle líneach nó le hionad stíle a chomhcheangal go díreach
- `$add(parent, ...child_li)`: Cuir go leor páistí leis ag an deireadh
- `$ins(parent, child, ref)`: Ionsúigh páiste roimh an nóid `ref` (má fhaightear `ref` ar lár, cuir leis ag an deireadh)
- `$rm(parent, child)`: Bain an páiste sonraithe ón nóid thuismitheora

### Éisteacht le himeachtaí

- `$on(el, evt, fn)`: Ceangail éisteacht le himeacht agus tabhair ar ais an fheidhm dícheangail; chun aontacht idir ardáin a bhaint amach, mapáiltear an t-ainm imeachta `tap` go huathoibríoch chuig `click` an bhrabhsálaí
- `$esc(fn)`: Éist le brú `Escape` ar `keyup` i `document.body`; má tá an fócas faoi láthair laistigh de `INPUT` nó `TEXTAREA`, déantar an fócas a bhaint ar dtús, agus murach sin cuir `fn()` i bhfeidhm; tabhair ar ais an fheidhm dícheangail

### CSS agus cssLoad

Iompórtáil ó `@webc.site/web/css.js` chun stíleanna a dhí-athdháileadh agus a uaslódáil go huathoibríoch le haghaidh comhpháirteanna a phacáilear go neamhspleách nó a iompórtáiltear trí URL ar líne:

- `css(txt, root = document)`: Déan dí-athdháileadh ar `root` de réir an tsrutha téacs; cuir isteach ar dtús trí `CSSStyleSheet` agus `adoptedStyleSheets`, agus mura dtacaítear leis, scríobh isteach i nóid `<style>` mar réiteach cúltaca
- `cssLoad(url, doc = document)`: Déan dí-athdháileadh de réir URL caighdeánaithe agus cuir `<link rel="stylesheet">` leis `document.head`

### clipWrite

Iompórtáil ó `@webc.site/web/clip.js` chun `navigator.clipboard.writeText(text)` an bhrabhsálaí a ghairm agus téacs a scríobh isteach.

### scrollBind

Iompórtáil ó `@webc.site/web/scroll.js`:

- `scrollBind(root, view, inner, bar, si, is_h = false)`: Ceangail barra scrollaithe fíorúil `bar` agus sleamhnán `si` le `view` agus `inner` trí shíneadh agus tarraingt; comhshioncronaigh na toisí go huathoibríoch trí `ResizeObserver` agus míocróthascanna; tabhair ar ais an t-earnáil `[sync, unmount]` chun iad a rialú.
