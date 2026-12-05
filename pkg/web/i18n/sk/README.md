# @webc.site/web

Minimálna knižnica prvoúd pre prácu s DOM v prehliadači, bez virtuálneho DOM ani režiiu na rozbaľovanie šablón v runtime.

Všetky rozhrania v režime zostavenia [Lynx](https://lynxjs.org/) dokáže [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild) automaticky premapovať na ekvivalentné uzlové prvoúdy z [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx).

## Použitie

Príklad z [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/web/examples/basic.js):

```js
import { $add, $attr, $b, $cls, $div, $on, $style, $txt } from '@webc.site/web'
import { clipWrite } from '@webc.site/web/clip.js'

const TEXT = 'https://webc.site'

// Priloží stavovú lištu s akciou kopírovania po kliknutí a vráti funkciu na odpojenie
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

## Rozhranie

### Vytváranie uzlov

Nasledujúce funkcie vytvoria príslušný prvok s tagom a nastavia `className`, ak je predané neprázdne `cls`:

- `$new(tag, cls)`: vytvorí prvok podľa ľubovoľného názvu tagu
- `$div(cls)`, `$b(cls)`, `$span(cls)`, `$a(cls)`, `$img(cls)`: vytvoria bežné sémantické uzly
- `$scroll(cls)`: vytvorí prvok posuvného kontajnera
- `$root()`: vráti `document.body`

### Operácie s uzlami

- `$txt(el, text)`: nastaví `textContent`; ak je predané `null` alebo `undefined`, nastaví prázdny reťazec
- `$cls(el, cls)`: prepíše `className` prvku
- `$attr(el, key, val)`: zapíše hodnotu atribútu; ak je `val` hodnota `true`, zapíše prázdny atribút, ak je `false`, `null` alebo `undefined`, odstráni atribút
- `$style(el, style_obj)`: podporuje inline reťazec štýlu alebo priame zlúčenie objektu štýlu
- `$add(parent, ...child_li)`: vložuje množstvo poduzlov na koniec
- `$ins(parent, child, ref)`: vloží poduzel pred uzol `ref` (ak je `ref` vynechaný, pripojí sa na koniec)
- `$rm(parent, child)`: odstráni zadaný poduzel z rodičovského uzla

### Vášia udalostí

- `$on(el, evt, fn)`: priradí vasič udalosti a vráti funkciu na odpojenie; pre zaistenie konzistentnosti naprieč platformami sa názov udalosti `tap` automaticky mapuje na prehliadacové `click`
- `$esc(fn)`: na `document.body` naslúcha na stlačenie klávesy `Escape` pri `keyup`; ak je aktuálny focus v `INPUT` alebo `TEXTAREA`, najprv sa odberie focus, inak sa spustí `fn()`; vráti funkciu na odpojenie

### css a cssLoad

Importované z `@webc.site/web/css.js`; slúži na automatické pripojenie a dešlikáciu štýlov pre nezávislé balíky a komponenty importované z online URL:

- `css(txt, root = document)`: dešlikuje podľa textu na `root`; prioritne injektuje cez `CSSStyleSheet` a `adoptedStyleSheets`, pri nepodporovanom prostredí spíše do uzla `<style>`
- `cssLoad(url, doc = document)`: dešlikuje podľa normalizovanej URL; pripojí `<link rel="stylesheet">` do `document.head`

### clipWrite

Importované z `@webc.site/web/clip.js`; volá prehliadacové `navigator.clipboard.writeText(text)` na zápis textu.

### scrollBind

Importované z `@webc.site/web/scroll.js`:

- `scrollBind(root, view, inner, bar, si, is_h = false)`: na `view` a `inner` priradí virtuálny posuvný pásik `bar` s posúvačom `si` (ťahanie pri prejdení kurzorom); cez `ResizeObserver` a mikroúlohy automaticky synchronizuje rozmery; vráti kontrolnú dvojicu `[sync, unmount]`.
