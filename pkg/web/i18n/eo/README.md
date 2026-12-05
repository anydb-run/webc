# @webc.site/web

Minimala biblioteko de krudaj operaciaj primitivoj por la denaska DOM de retumilo, sen kosto de virtuala DOM aŭ tempa analizo de ŝablonoj.

Ĉiuj interfaĉoj povas esti aŭtomate mapitaj al ekvivalentaj primitivaj nodoj de [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) per [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild) en la konstrumodo de [Lynx](https://lynxjs.org/).

## Uzo

La demonstrado devenas de [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/web/examples/basic.js):

```js
import { $add, $attr, $b, $cls, $div, $on, $style, $txt } from '@webc.site/web'
import { clipWrite } from '@webc.site/web/clip.js'

const TEXT = 'https://webc.site'

// Kunligu statobendon kun agado por kopii per klako kaj revenu la malkunligan funkcion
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

## Interfaĉoj

### Kreado de nodoj

La jenaj funkcioj kreas la respondajn elementojn de markoj kaj, se donita ne-nula `cls`, agordas la `className`:

- `$new(tag, cls)`: kreas elementon laŭ ajna marknomo
- `$div(cls)`, `$b(cls)`, `$span(cls)`, `$a(cls)`, `$img(cls)`: kreas oftajn semantikajn nodojn
- `$scroll(cls)`: kreas ruliĝan enhavilon
- `$root()`: revenas `document.body`

### Operacioj sur nodoj

- `$txt(el, text)`: agordas `textContent`; se donita `null` aŭ `undefined`, ĝi metas malplenan ĉenon
- `$cls(el, cls)`: supermetas la `className` de la elemento
- `$attr(el, key, val)`：skribas atributan valoron; kiam `val` estas `true`, ĝi skribas senvaloran atributon; kiam ĝi estas `false`, `null` aŭ `undefined`, ĝi forigas la atributon
- $style(el, style_obj)：subtenas enliniajn stilspecifajn ĉenojn aŭ rektan kunfandon de stilo-objektoj
- $add(parent, ...child_li)：amasope aldonas subnodojn ĉe la fino
- `$ins(parent, child, ref)`：Enmetu subnodojn antaŭ la nodon `ref` (se `ref` estas preterlasita, aldonu ilin ĉe la fino)
- `$rm(parent, child)`：Forigi la indikitajn infanajn nodojn de la gepatra nodo

### Aŭskultado de eventoj

- `$on(el, evt, fn)`：ligas eventan aŭskultilon kaj redonas funkcion por malkonigi ĝin; por realigi unuigitan funkciiĝon inter platformoj, la eventnomo `tap` estas aŭtomate mapita al la retumila `click`
- `$esc(fn)`: Ĝisendas la `Escape`-klavon de la `keyup`-evento sur `document.body`; se la aktuala fokuso estas en `INPUT` aŭ `TEXTAREA`, unue demetas la fokuson, alie aktivigas `fn()`, kaj revenigas la malbindan funkcion

### css kaj cssLoad

Enportita el `@webc.site/web/css.js`, por aŭtomata montado kaj deduplikigo de stiloj en sendependaj pakaĵoj kaj URL-importitaj komponentoj:

- `css(txt, root = document)`: Deduplikigas laŭ tekstenhavo kontraŭ `root`; preferante injektadon tra `CSSStyleSheet` kaj `adoptedStyleSheets`, se ne subtenate, skribas en `<style>`-nodon
- `cssLoad(url, doc = document)`: Deduplikigas laŭ normalizita URL kaj aldonas `<link rel="stylesheet">` al `document.head`

### clipWrite

Enportita el `@webc.site/web/clip.js`, vokas la retumilan `navigator.clipboard.writeText(text)` por skribi tekston.

### scrollBind

Enportita el `@webc.site/web/scroll.js`:

- `scrollBind(root, view, inner, bar, si, is_h = false)`: Ligas laŭrigitan virtualan rulumstrekon `bar` / ŝovilon `si` sur `view` kaj `inner`, aŭtomate sinkronigante grandeco'n per `ResizeObserver` kaj mikrotaskoj; revenigas la kontrolan tuplon `[sync, unmount]`.
