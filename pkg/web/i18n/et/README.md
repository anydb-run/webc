# @webc.site/web

Brauseri natiivne DOM minimaalse operatsiooniprimitiivide kogu, ilma virtuaal-DOMi ega ajakomponendi šabloonide lahtikirje koormuseta.

Kõik liidesed [Lynx](https://lynxjs.org/) koosterežiimis saab [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild) automaatselt kajastada vastavate [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) sõlmprimitiividega.

## Kasutamine

Näidis pärineb failist [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/web/examples/basic.js):

```js
import { $add, $attr, $b, $cls, $div, $on, $style, $txt } from '@webc.site/web'
import { clipWrite } from '@webc.site/web/clip.js'

const TEXT = 'https://webc.site'

// Kinnita klõpsul kopeerimisega olekiriba ja tagasta demonteerimisfunktsioon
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

## Liidesed

### Sõlme loomine

Järgmised funktsioonid loovad vastavad silt elemendid ja seavad `className`, kui on edastatud mitutühi `cls`:

- `$new(tag, cls)`: loob elemendi arbitrary sildnimega
- `$div(cls)`, `$b(cls)`, `$span(cls)`, `$a(cls)`, `$img(cls)`: loovad levinud semantilised sõlmed
- `$scroll(cls)`: loob kerimiscontainer elemendi
- `$root()`: tagastab `document.body`

### Sõlme operatsioonid

- `$txt(el, text)`: seab `textContent`-i; `null` või `undefined` korral asendab tühja sõnepaari
- `$cls(el, cls)`: kirjutab üle elemendi `className`
- `$attr(el, key, val)`: kirjutab omadusväärtuse; `true` korral kirjutab tühi omaduse, `false`, `null` või `undefined` korral eemaldab omaduse
- `$style(el, style_obj)`: toetab sisselülitatud stiilistringi või liidab otse stiilobjekti
- `$add(parent, ...child_li)`: lisab lõppu massina tütarsõlmed
- `$ins(parent, child, ref)`: sisestab tütarsõlme `ref` sõlme ette (`ref` puudumisel lisab lõppu)
- `$rm(parent, child)`: eemaldab määratud tütarsõlme esisest sõlmest

### Sündmusjärelevalve

- `$on(el, evt, fn)`: seob sündmusjärelevalve ja tagastab lahutamisfunktsiooni; platvormide vahelise ühtsuse saavutamiseks kaardistatakse sündmusnimi `tap` automaatselt brauseri `click`-iks
- `$esc(fn)`: jälgib `document.body`-l `keyup` sündmuse `Escape` klahvihingamist; kui praegune fookus asub `INPUT`-is või `TEXTAREA`-s, tehakse esmalt fookuse kaotamine, muidu käivitatakse `fn()` ja tagastatakse lahutamisfunktsioon

### css ja cssLoad

Importitakse `@webc.site/web/css.js`-st, et iseseisev pakkimine ja veebist URL-i kaudu importitud komponentide automaatne kinnitamine suudaks dubleeruvad stiilid dedupleerida:

- `css(txt, root = document)`: dedupleerib tekstisisu järgi `root`-i suhtes; esialgu sisestab `CSSStyleSheet`-i ja `adoptedStyleSheets`-i kaudu, toetuseta korral langetab `<style>` sõlme kirjutamisele
- `cssLoad(url, doc = document)`: dedupleerib normaliseeritud URL-i järgi, lisab `document.head`-i `<link rel="stylesheet">`

### clipWrite

Importitakse `@webc.site/web/clip.js`-st, kutsub brauseri `navigator.clipboard.writeText(text)` teksti kirjutamiseks.

### scrollBind

Importitakse `@webc.site/web/scroll.js`-st:

- `scrollBind(root, view, inner, bar, si, is_h = false)`: seob `view`-i ja `inner`-ile hõljumisel lohistamisel virtuaalse kerimisriba `bar` / liugluse `si`, sünteesib mõõtmeid automaatselt `ResizeObserver`-i ja mikrotehtude kaudu, tagastab `[sync, unmount]` juhtimistuple.
