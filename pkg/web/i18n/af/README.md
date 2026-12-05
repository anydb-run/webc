# @webc.site/web

’n Minimalistiese oorspronklike-biblioteek vir natuurlike DOM-bediening in blaaier, sonder die oorhead van ’n virtuele DOM of tydsberekening-sjabloonontleding.

Al die koppelvlakke kan in die [Lynx](https://lynxjs.org/)-boumodus outomaties deur [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild) na ekwivalente [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx)-knoop-oorspronklike funksies toegewys word.

## Gebruik

Die demonstrasie kom uit [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/web/examples/basic.js):

```js
import { $add, $attr, $b, $cls, $div, $on, $style, $txt } from '@webc.site/web'
import { clipWrite } from '@webc.site/web/clip.js'

const TEXT = 'https://webc.site'

// Hang ’n statusbalk met ’n klik-kopieeraksie aan en gee die ontkoppelingsfunksie terug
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

## Koppelvlakke

### Knoop-skepping

Die volgende funksies skep die ooreenstemmende etiketelemente en stel `className` wanneer ’n nie-leë `cls` oorgedra word:

- `$new(tag, cls)`: Skep ’n element volgens enige etiketnaam
- `$div(cls)`, `$b(cls)`, `$span(cls)`, `$a(cls)`, `$img(cls)`: Skep algemeen gebruikte semantiese knope
- `$scroll(cls)`: Skep ’n rolbare houerelement
- `$root()`: Gee `document.body` terug

### Knoop-bediening

- `$txt(el, text)`: Stel `textContent`; wanneer `null` of `undefined` oorgedra word, maak dit die string leeg
- `$cls(el, cls)`: Oorskry die element se `className`
- `$attr(el, key, val)`：skryf die eienskapwaarde; wanneer `val` `true` is, skryf dit ’n leë eienskap; wanneer dit `false`, `null` of `undefined` is, verwyder dit die eienskap
- `$style(el, style_obj)`：Ondersteun inline-stylstringe of regstreekse saamvoeging van stylobjekte
- `$add(parent, ...child_li)`：Voeg kindknope massaal aan die einde by
- `$ins(parent, child, ref)` : Voeg ’n kindknooppunt voor die `ref`-knooppunt in (as `ref` weggelaat word, word dit aan die einde bygevoeg)
- `$rm(parent, child)`：Verwyder die gespesifiseerde subknooppunt uit die ouerknooppunt

### Luisteraar vir gebeurtenisse

- `$on(el, evt, fn)`：Koppel ’n gebeurtenis-luisteraar en gee die ontkoppelingsfunksie terug; om eenvormigheid oor verskillende platforms te verseker, word die gebeurtenisnaam `tap` outomaties na die blaaier se `click` toegewys
- `$esc(fn)`：Luister in `document.body` vir die `Escape`-toets se `keyup`; indien die fokus tans binne `INPUT` of `TEXTAREA` is, ontkoppel eers die fokus, andersins roep `fn()` aan en gee die ontkoppelingsfunksie terug

### css en cssLoad

Voer in vanaf `@webc.site/web/css.js` vir onafhanklike verpakking en outomatiese herhalingsverwydering van style by aanlyn URL-ingevoegde komponente:

- `css(txt, root = document)`: Verwyder herhalings in `root` volgens die teksinhoud; probeer eers om dit deur `CSSStyleSheet` en `adoptedStyleSheets` in te spuit, en val terug op skryf na ’n `<style>`-node indien dit nie ondersteun word nie:
- `cssLoad(url, doc = document)`：Duplicaatverwydering volgens genormaliseerde URL, en voeg `<link rel="stylesheet">` by `document.head` toe

### clipWrite

Voer vanuit `@webc.site/web/clip.js` in en roep die blaaier se `navigator.clipboard.writeText(text)` aan om teks te skryf.

### scrollBind

Voer in vanaf `@webc.site/web/scroll.js`:

- `scrollBind(root, view, inner, bar, si, is_h = false)`: Bind die virtuele rolbalie `bar` / skuifknop `si` aan `view` en `inner` vir sleeprolbeweging tydens hover; sinchroniseer afmetings outomaties deur `ResizeObserver` en mikro-take, en gee die beheer-tuple `[sync, unmount]` terug.
