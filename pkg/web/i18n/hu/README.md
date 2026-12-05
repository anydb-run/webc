# @webc.site/web

Minimális, nyers böngésző-DOM-műveletekhez szánt primitív könyvtár, virtuális DOM és futásidejű sablonfeldolgozás költsége nélkül.

Minden interfész a [Lynx](https://lynxjs.org/) fordítási módban automatikusan a megfelelő [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) csomópont-primitívekre leképezhető a [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild) révén.

## Használat

A demonstráció a [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/web/examples/basic.js) példáiból származik:

```js
import { $add, $attr, $b, $cls, $div, $on, $style, $txt } from '@webc.site/web'
import { clipWrite } from '@webc.site/web/clip.js'

const TEXT = 'https://webc.site'

// Felépít egy kattintás-másolásos művelettel rendelkező állapotjelző sávot, és eltávolítási függvényt ad vissza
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

## Interfészek

### Csomópontok létrehozása

Az alábbi függvények a megadott címkéhez megfelelő elemeket hoznak létre, és nem üres `cls` esetén beállítják a `className`-t:

- `$new(tag, cls)`: elemet hoz létre tetszőleges címkenevvel
- `$div(cls)`, `$b(cls)`, `$span(cls)`, `$a(cls)`, `$img(cls)`: gyakori szemantikus csomópontok létrehozása
- `$scroll(cls)`: görgető tartályelem létrehozása
- `$root()`: `document.body` visszaadása

### Csomópont-műveletek

- `$txt(el, text)`: `textContent` beállítása; `null` vagy `undefined` esetén üres karakterlápcsat ad be
- `$cls(el, cls)`: az elem `className`-jának felülírása
- `$attr(el, key, val)`: attribútumérték beírása; `true` esetén üres attribútum beírása, `false`, `null` vagy `undefined` esetén az attribútum törlése
- `$style(el, style_obj)`: belső stílus karakterláncot vagy stílusobjektum közvetlen összeolvasztását támogatja
- `$add(parent, ...child_li)`: gyerekelemek tömeges hozzáadása a vég
- `$ins(parent, child, ref)`: Beszúrja a gyerekelemet a `ref` elem előtt (a `ref` elhagyása esetén a végére kerül)
- `$rm(parent, child)`: Eltávolítja a megadott gyerekelemet a szülőelemből

### Eseményfigyelők

- `$on(el, evt, fn)`: Regisztrálja az eseményfigyelőt és visszatéríti a levezetési függvényt; a platvormok közötti egységesítés érdekében a `tap` eseménynév automatikusan a böngésző `click` eseményére van leképezve
- `$esc(fn)`: A `document.body`-n figyeli a `keyup` esemény `Escape` billentyűjegyét; ha a fókusznak van `INPUT` vagy `TEXTAREA` elemben, először fókuszmentést hajt végre, egyébként a `fn()`-t indítja el, és visszatéríti a levezetési függvényt

### css és cssLoad

A `@webc.site/web/css.js`-ből importálva, az önálló csomagolás és az online URL-eken keresztül importált komponensek stílusainak automatikus csatolásához és duplikációmentesítéséhez:

- `css(txt, root = document)`: A szövegtartalom alapján duplikációmentesít a `root`-on; elsődlegesen `CSSStyleSheet` és `adoptedStyleSheets` révén injektál, ha nincs támogatva, akkor `<style>` csomópontba ír
- `cssLoad(url, doc = document)`: Normalizált URL alapján duplikációmentesít, és `<link rel="stylesheet">` elemet ad hozzá a `document.head`-hez

### clipWrite

A `@webc.site/web/clip.js`-ből importálva, a böngésző `navigator.clipboard.writeText(text)` funkcióját hívja szöveg beírásához.

### scrollBind

A `@webc.site/web/scroll.js`-ből importálva:

- `scrollBind(root, view, inner, bar, si, is_h = false)`: A `view` és `inner` elemeken kötözi a hoverkor húzható virtuális görgetősávot `bar` és csúszkáját `si`; a `ResizeObserver` és a mikrofeladatok révén automatikusan szinkronizálja a méreteket, és `[sync, unmount]` irányítási tuple-t ad vissza.
