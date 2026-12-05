# @webc.site/web

Liburuategi minimalista bat, nabigatzailearen DOM jatorriko primitiba-eragiketarako; ez du DOM birtuala ez exekuzio-denborako template-analisia gainkargarik.

Interfaze guztiak [Lynx](https://lynxjs.org/) eraikuntza moduan automatikoki mapatzen dira [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild) bidez, eta baliokide diren [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) nodo primitibeetara iristen dira.

## Erabilera

Demoa [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/web/examples/basic.js) fitxategitik:

```js
import { $add, $attr, $b, $cls, $div, $on, $style, $txt } from '@webc.site/web'
import { clipWrite } from '@webc.site/web/clip.js'

const TEXT = 'https://webc.site'

// Muntatu klik-ekopiako egoera-barra eta deskonposizio-funtziora itzuli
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

## Interfazeak

### Nodo sortzea

Funtzio hauek etiketaren elementua sortzen dute, eta `className` ezartzen dute `cls` hutsik ez bada:

- `$new(tag, cls)`: edozein etiketa-izenarekin elementua sortzen du
- `$div(cls)`, `$b(cls)`, `$span(cls)`, `$a(cls)`, `$img(cls)`: ohiko semantika-nodoak sortzen ditu
- `$scroll(cls)`: scroll kontainer-elementua sortzen du
- `$root()`: `document.body` itzultzen du

### Nodo eragiketak

- `$txt(el, text)`: `textContent` ezartzen du; `null` edo `undefined` jasotzen duenean kate hutsa jartzen du
- `$cls(el, cls)`: elementuaren `className` gainditzen du
- `$attr(el, key, val)`: atributu-balioa idazten du; `val` `true` bada atributu hutsa idazten da, `false`, `null` edo `undefined` bada atributua ezabatzen da
- `$style(el, style_obj)`: inline estilo-kateak edo estilo-objektuak zuzenean onartzen ditu
- `$add(parent, ...child_li)`: ema-nodoari amaieran haur-nodoak bulkada-gehitzen ditu
- `$ins(parent, child, ref)`: haur-nodoa `ref` nodoaren aurrean txertatzen du (`ref` utzita, amaiera gehitzen du)
- `$rm(parent, child)`: ema-nodoan zehaztutako haur-nodoa kentzen du

### Gertaera entzuleak

- `$on(el, evt, fn)`: gertaera-entzulea lotzen du eta deskonpondu-funtziora itzultzen du; transplataforma uniformetasuna lortzeko, `tap` gertaera-izena nabigatzailearen `click`-ra automatikoki mapatzen da
- `$esc(fn)`: `document.body`-n `keyup` gertaeraren `Escape` tekla entzuten du; fokua `INPUT` edo `TEXTAREA` barruan badago, lehen desfokusatzen du, bestela `fn()` abiarazten du, eta deskonpondu-funtziora itzultzen du

### css eta cssLoad

`@webc.site/web/css.js` modulatik inportatzen da, pakete autonomo eta URL online moduko osagaiak automatikoki muntatuko dituen estilo-deduplikazioa egiteko:

- `css(txt, root = document)`: testu-edukien arabera `root`-ean deduplikatzen du, lehentasunez `CSSStyleSheet` eta `adoptedStyleSheets` bidez injezitzen du; eusten ez bada `<style>` nodoan idazten du
- `cssLoad(url, doc = document)`: normalizatu URL-en arabera deduplikatzen du, eta `document.head`-era `<link rel="stylesheet">` gehitzen du

### clipWrite

`@webc.site/web/clip.js` modulatik inportatzen da, nabigatzailearen `navigator.clipboard.writeText(text)` deituz testua idazteko.

### scrollBind

`@webc.site/web/scroll.js` modulatik inportatzen da:

- `scrollBind(root, view, inner, bar, si, is_h = false)`: `view` eta `inner` gainean hover/arrastatu bideko birtual-zerarraldia `bar` / deslizadorea `si` lotzen du, `ResizeObserver` eta mikrotasak bidez tamaina automatikoki sinkronizatuz, eta `[sync, unmount]` kontrol-txiplea itzultzen du.
