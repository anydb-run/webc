# @webc.site/web

Bibliotecă de primitive minimaliste pentru manipularea nativă a DOM-ului în browser, fără overhead-ul unui DOM virtual sau al analizei șablonelor la runtime.

Toate interfețele pot fi mapate automat la primitivele de noduri echivalente [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) de către [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild) în modul de construcție [Lynx](https://lynxjs.org/).

## Utilizare

Exemplul provine din [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/web/examples/basic.js):

```js
import { $add, $attr, $b, $cls, $div, $on, $style, $txt } from '@webc.site/web'
import { clipWrite } from '@webc.site/web/clip.js'

const TEXT = 'https://webc.site'

// Atașează o bară de stare cu acțiune de copiere la clic și returnează funcția de dezatașare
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

## Interfețe

### Crearea de noduri

Următoarele funcții creează elemente cu etichete corespunzătoare și, dacă se transmite un `cls` nenul, setează `className`:

- `$new(tag, cls)`: Creează un element pe baza oricărui nume de etichetă
- `$div(cls)`, `$b(cls)`, `$span(cls)`, `$a(cls)`, `$img(cls)`: Creează noduri semantice frecvent utilizate
- `$scroll(cls)`: Creează un element de tip container derulabil
- `$root()`: Returnează `document.body`

### Operațiuni pe noduri

- `$txt(el, text)`: Setează `textContent`; dacă se transmite `null` sau `undefined`, setează un șir vid
- `$cls(el, cls)`: Suprascrie `className` al elementului
- `$attr(el, key, val)`：scrie valoarea atributului; când `val` este `true`, scrie un atribut gol, iar când este `false`, `null` sau `undefined`, elimină atributul
- `$style(el, style_obj)`：acceptă șiruri de stil inline sau combină direct obiecte de stil
- `$add(parent, ...child_li)`：adaugă în masă noduri copil la sfârșit
- `$ins(parent, child, ref)`：Inserează un nod copil înaintea nodului `ref` (dacă `ref` este omis, nodul este adăugat la sfârșit)
- $rm(parent, child): elimină nodul copil specificat din nodul părinte

### Ascultare evenimente

- `$on(el, evt, fn)`：leagă un ascultător de evenimente și returnează funcția de dezlegare; pentru a realiza o unificare multi-platformă, numele evenimentului `tap` este mapat automat la `click` din browser
- `$esc(fn)`：Asigură ascultarea evenimentului `keyup` pentru tasta `Escape` pe `document.body`; dacă focusul se află în prezent într-un `INPUT` sau `TEXTAREA`, se declanșează mai întâi pierderea focusului, altfel se execută `fn()` și se returnează funcția de dezabonare.

### css și cssLoad

Importat din `@webc.site/web/css.js`, pentru a gestiona automat montarea și deduplicarea stilurilor în componentele ambalate independent și importate prin URL-uri online:

- `css(txt, root = document)`：elimină duplicatele din `root` pe baza conținutului textului, încercând mai întâi injectarea prin `CSSStyleSheet` și `adoptedStyleSheets`, iar dacă acestea nu sunt suportate, revine la scrierea într-un nod `<style>`
- cssLoad(url, doc = document): elimină duplicatele pe baza URL-ului standardizat și adaugă un element `<link rel="stylesheet">` la `document.head`

### clipWrite

Importați din `@webc.site/web/clip.js` și apelați `navigator.clipboard.writeText(text)` din browser pentru a scrie textul.

### scrollBind

Importare din `@webc.site/web/scroll.js`:

- `scrollBind(root, view, inner, bar, si, is_h = false)`：Leagă bara de derulare virtuală `bar` / cursorul `si` de `view` și `inner` pentru derularea prin trecerea mouse-ului peste ele, sincronizând automat dimensiunile prin `ResizeObserver` și micro-taske; returnează tuplul de control `[sync, unmount]`.
