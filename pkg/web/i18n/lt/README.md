# @webc.site/web

Minimalios naršyklės DOM manipuliacijų primityvų biblioteka, be virtualaus DOM ir laiko vykdyti šablonų interpretavimo kaštų.

Visos API sąsajos, naudojant [Lynx](https://lynxjs.org/) suprojektavimo režimą, gali būti automatiškai atvaizduojamos per [©webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild) į atitinkamus [©webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) mazgų primityvus.

## Naudojimas

Demonstracija iš [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/web/examples/basic.js):

```js
import { $add, $attr, $b, $cls, $div, $on, $style, $txt } from '@webc.site/web'
import { clipWrite } from '@webc.site/web/clip.js'

const TEXT = 'https://webc.site'

// Prijungti statuso juostą su spustelėjimo kopijavimo veiksmu ir grąžinti atjungimo funkciją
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

## Sąsajos

### Mazgų kūrimas

Žemiau esančios funkcijos sukuria atitinkamų žymčių elementus, o kai perduodama neliuktuota `cls`, nustato `className`:

- `$new(tag, cls)`: sukuria elementą pagal bet kokį žymės pavadinimą
- `$div(cls)`, `$b(cls)`, `$span(cls)`, `$a(cls)`, `$img(cls)`: sukuria dažnai naudojamas semantines mazgas
- `$scroll(cls)`: sukuria slenkamojo turinio konteinerio elementą
- `$root()`: grąžina `document.body`

### Mazgų manipuliacijos

- `$txt(el, text)`: nustato `textContent`; perduodant `null` arba `undefined`, nustatoma tuščia eilutė
- `$cls(el, cls)`: perrašo elemento `className`
- `$attr(el, key, val)`: užrašo atributo reikšmę; kai `val` yra `true`, užrašomas tuščias atributas, kai `false`, `null` arba `undefined`, atributas pašalinamas
- `$style(el, style_obj)`: palaiko tiesinio stiliaus eilutę arba tiesioginį stilių objektų sujungimą
- `$add(parent, ...child_li)`: masiškai prideda mazgų galui
- `$ins(parent, child, ref)`: įterpia mazgą prieš `ref` mazgą (proleidyjant `ref`, pridedama galui)
- `$rm(parent, child)`: iš tėvinio mazgo pašalina nurodytą mazgą

### Įvykių stebėjimas

- `$on(el, evt, fn)`: sujungia įvykio stebėtoją ir grąžina atjungimo funkciją; siekiant tarpplatforminio vieningumo, įvykdo pavadinimas `tap` automatiškai atvaizduojamas į naršyklės `click`
- `$esc(fn)`: `document.body` stebi `keyup` `Escape` klavišą; jei dabartinė fokusuota yra `INPUT` arba `TEXTAREA`, pirmiausia atliekamas fokuso atmetimas, kitaip paleidžiama `fn()`, ir grąžinama atjungimo funkcija

### css ir cssLoad

Importuojama iš `@webc.site/web/css.js`, skirta nepriklausomam pakavimui ir URL importu komponentų automatiniam stilių deduplikavimui:

- `css(txt, root = document)`: deduplikuoja pagal `root` tekstinį turinį, pirmenybė teikiama `CSSStyleSheet` ir `adoptedStyleSheets` įterpimui, nepalaikant perjungiamas į `<style>` mazgą
- `cssLoad(url, doc = document)`: deduplikuoja pagal normalizuotą URL, į `document.head` prideda `<link rel="stylesheet">`

### clipWrite

Importuojama iš `@webc.site/web/clip.js`, paleidžiama naršyklės `navigator.clipboard.writeText(text)` teksto rašymui.

### scrollBind

Importuojama iš `@webc.site/web/scroll.js`:

- `scrollBind(root, view, inner, bar, si, is_h = false)`: `view` ir `inner` sujungia užkabojimo-tempimo virtualų slenksno stulpelį `bar` / slinktuką `si`, per `ResizeObserver` ir mikro-uzduotis automatiškai sinchronizuoja matmenis, grąžina `[sync, unmount]` valdymo kurtelę.
