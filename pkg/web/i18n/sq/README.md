# @webc.site/web

Bibliotekë primitive minimale për manipulimin e drejtpërdrejtë të DOM-it nga shfletuesi, pa kosto shtesë nga DOM-i virtual ose analizimi i shablloneve në kohën e ekzekutimit.

Të gjitha ndërfaqet mund të mapohen automatikisht, nën mënyrën e ndërtimit të [Lynx](https://lynxjs.org/), nga [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild) te primitet e korrespondueshme të nyjeve të [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx).

## Përdorimi

Demonstrimi vjen nga [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/web/examples/basic.js):

```js
import { $add, $attr, $b, $cls, $div, $on, $style, $txt } from '@webc.site/web'
import { clipWrite } from '@webc.site/web/clip.js'

const TEXT = 'https://webc.site'

// Ngarkon një shirit gjendjeje me veprim kopjimi me klikim dhe kthen funksionin e çinstalimit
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

## Ndërfaqet

### Krijimi i nyjeve

Funksionet e mëposhtme krijojnë elementet përkatëse të etiketave dhe, kur i kalohet një `cls` jozero, vendosin `className`:

- `$new(tag, cls)`: Krijon një element sipas emrit të dëshiruar të etiketës
- `$div(cls)`, `$b(cls)`, `$span(cls)`, `$a(cls)`, `$img(cls)`: Krijon nyje semantike të përdorura shpesh
- `$scroll(cls)`: Krijon një element kontejneri me rrjedhje
- `$root()`: Kthen `document.body`

### Veprimet mbi nyjet

- `$txt(el, text)`: Vendos `textContent`; kur i kalohet `null` ose `undefined`, e bën vargun bosh
- `$cls(el, cls)`: Zëvendëson `className` të elementit
- `$attr(el, key, val)`：shkruan vlerën e atributit; kur `val` është `true`, shkruan një atribut pa vlerë, ndërsa kur është `false`, `null` ose `undefined`, e heq atributin
- $style(el, style_obj): Mbështet vargje stili inline ose bashkimin e drejtpërdrejtë të objekteve të stilit
- `$add(parent, ...child_li)`：Shton me shumicë në fund nënnyje
- `$ins(parent, child, ref)`：Para nyarrit një nënfrymë para nyjës `ref` (nëse `ref` mungon, shtohet në fund)
- $rm(parent, child): Hiqni nënnyjën e caktuar nga nyja prind

### Monitorimi i ngjarjeve

- `$on(el, evt, fn)`：lidh dëgjuesin e ngjarjes dhe kthen funksionin për ta shkëputur; për të realizuar njësi ndër platforma, emri i ngjarjes `tap` mapohet automatikisht me `click` të shfletuesit
- `$esc(fn)`：ndjek butonin `Escape` të `keyup` në `document.body`; nëse fokusin aktual e ka brenda `INPUT` ose `TEXTAREA`, fillimisht e zhvendos fokusin, përndryshe aktivizon `fn()` dhe kthen funksionin e çlidhjes

### css dhe cssLoad

Importohet nga `@webc.site/web/css.js`, për paketim të pavarur dhe për të hequr automatikisht stilet e dyfishta kur komponentët importohen përmes URL-ve online:

- `css(txt, root = document)`：Nga përmbajtja e tekstit, heq duplikatat nga `root`; përparësi i jepet injektimit përmes `CSSStyleSheet` dhe `adoptedStyleSheets`, ndërsa kur nuk mbështetet, shkruhet si zgjidhje rezervë brenda një nyje `<style>`
- cssLoad(url, doc = document): sipas URL-së së normalizuar, largon duplikatat dhe shton `<link rel="stylesheet">` në `document.head`

### clipWrite

Importoni nga `@webc.site/web/clip.js` dhe thirrni `navigator.clipboard.writeText(text)` të shfletuesit për të shkruar tekstin.

### scrollBind

Importoni nga `@webc.site/web/scroll.js`:

- `scrollBind(root, view, inner, bar, si, is_h = false)`: Lidh shiritin virtual të rrëshqitjes me rrëshqitje `bar` / sllidin `si` me `view` dhe `inner` gjatë mbajtjes së treguesit mbi to; sinkronizon automatikisht përmasat përmes `ResizeObserver` dhe mikrodetyrave, duke kthyer një tuple kontrolli `[sync, unmount]`.
