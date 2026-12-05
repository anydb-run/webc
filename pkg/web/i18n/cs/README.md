# @webc.site/web

Knihovna minimálních primitiv pro operace s nativním DOM prohlížeče, bez virtual DOM ani overheadu při analýze šablon za běhu.

Všechna rozhraní v sestavovacím režimu [Lynx](https://lynxjs.org/) lze pomocí [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild) automaticky mapovat na ekvivalentní uzlová primitiva [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx).

## Použití

Ukázka z [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/web/examples/basic.js):

```js
import { $add, $attr, $b, $cls, $div, $on, $style, $txt } from '@webc.site/web'
import { clipWrite } from '@webc.site/web/clip.js'

const TEXT = 'https://webc.site'

// Připevní stavový panel s akcí kopírování při kliknutí a vrátí funkci pro odmontování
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

## Rozhraní

### Vytváření uzlů

Následující funkce vytvářejí elementy odpovídajících tagů a při předání nenulového `cls` nastaví `className`:

- `$new(tag, cls)`: vytvoří element podle libovolného názvu tagu
- `$div(cls)`, `$b(cls)`, `$span(cls)`, `$a(cls)`, `$img(cls)`: vytvoří běžné sémantické uzly
- `$scroll(cls)`: vytvoří element scrollujícího kontejneru
- `$root()`: vrátí `document.body`

### Operace s uzly

- `$txt(el, text)`: nastaví `textContent`, při předání `null` nebo `undefined` nastaví prázdný řetězec
- `$cls(el, cls)`: přepíše `className` elementu
- `$attr(el, key, val)`: zapíše hodnotu atributu; při `val` rovném `true` zapíše prázdný atribut, při `false`, `null` nebo `undefined` odstraní atribut
- `$style(el, style_obj)`: podporuje inline styl v podobě řetězce nebo přímé sloučení objektu stylů
- `$add(parent, ...child_li)`: hromadně připojí uzly na konec
- `$ins(parent, child, ref)`: vloží uzel před uzel `ref` (pokud `ref` je vynechán, připojí na konec)
- `$rm(parent, child)`: odstraní zadaný uzel z rodičovského uzlu

### Naslouchání událostem

- `$on(el, evt, fn)`: naváže naslouchání události a vrátí funkci pro odpojení; pro konzistenci napříč platformami se název události `tap` automaticky mapuje na `click` v prohlížeči
- `$esc(fn)`: na `document.body` naslouchá klávesě `Escape` při události `keyup`; pokud je aktuální fokus uvnitř `INPUT` nebo `TEXTAREA`, nejprve provede ztrátu fokusu, jinak spustí `fn()`, a vrátí funkci pro odpojení

### css a cssLoad

Importováno z `@webc.site/web/css.js`, slouží k automatickému připojení deduplikovaných stylů pro samostatné balení i komponenty importované z online URL:

- `css(txt, root = document)`: deduplikuje podle textového obsahu pro `root`, preferenčně injektuje přes `CSSStyleSheet` a `adoptedStyleSheets`, při nepodpoření přejde na zápis do elementu `<style>`
- `cssLoad(url, doc = document)`: deduplikuje podle normalizované URL, připojí `<link rel="stylesheet">` do `document.head`

### clipWrite

Importováno z `@webc.site/web/clip.js`, volá `navigator.clipboard.writeText(text)` v prohlížeči pro zápis textu.

### scrollBind

Importováno z `@webc.site/web/scroll.js`:

- `scrollBind(root, view, inner, bar, si, is_h = false)`: naváže na `view` a `inner` virtuální scroll bar `bar` / posuvník `si` s taháním při najetí myši, velikosti automaticky synchronizuje přes `ResizeObserver` a mikrotasky, vrací řídicí dvojici `[sync, unmount]`.
