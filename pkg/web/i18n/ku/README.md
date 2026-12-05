# @webc.site/web

Pirtûkxaneya pratîkên bingehîn ên DOM-ê yên xwezayî yên gerokê, bê DOM-ê virtual û bê xerckirina dema pêvajoyê ya şablonan.

Di moda avakirina [Lynx](https://lynxjs.org/) de, hemû înterfês dikarin bi [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild) bi awayekî xweber bên nexşandin li ser pratîkên nodeyên hevwazan ên [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx).

## Bikaranîn

Nimûne ji [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/web/examples/basic.js) hatiye:

```js
import { $add, $attr, $b, $cls, $div, $on, $style, $txt } from '@webc.site/web'
import { clipWrite } from '@webc.site/web/clip.js'

const TEXT = 'https://webc.site'

// Bara rewşê ya bi kiryara kopîkirina bi klîkê girêdin û fonksiyona rakirinê vegerînin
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

## Înterfês

### Afirandina nodeyan

Fonksiyonên jêrîn hêmanên etîketê yên têkildar diafirînin; heke `cls` ne-vala be, `className` jî tên danîn:

- `$new(tag, cls)`: Li gorî navê etîketê yê her cureyî hêmanekê diafirîne
- `$div(cls)`、`$b(cls)`、`$span(cls)`、`$a(cls)`、`$img(cls)`: Nodeyên semantîk ên gelemperî diafirînin
- `$scroll(cls)`: Hêmanek konteynira skrolê diafirîne
- `$root()`: `document.body` vedigerîne

### Operasyonên nodeyan

- `$txt(el, text)`: `textContent` datîne; heke `null` an `undefined` were şandin, wê wek stringeke vala datîne
- `$cls(el, cls)`: `className`-a hêmanê bi nûve dike
- `$attr(el, key, val)`: Nirxa taybetmendiyê dinivîse; heke `val` wek `true` be, taybetmendiyek vala dinivîse, heke `false`、`null` an `undefined` be, taybetmendiyê radike
- `$style(el, style_obj)`: Hem stringa şêwaza inline hem jî objeya şêwazê ya rasterast a yekbûyî piştgirî dike
- `$add(parent, ...child_li)`: Bi komekê nodeyên zarok ber bi dawiyê ve zêde dike
- `$ins(parent, child, ref)`: Zarok beramberî nodeya `ref` têxîne; heke `ref` neyê diyarkirin, ber bi dawiyê ve zêde dike
- `$rm(parent, child)`: Nodeya zarokê diyarkirî ji nodeya dêbav radike

### Guhdarîkirina bûyeran

- `$on(el, evt, fn)`: Guhdarîkara bûyerê girêdide û fonksiyona veqetandinê vedigerîne; ji bo yekbûna çend platforman, navê bûyerê `tap` bi xweber li `click`-a gerokê tê nexşandin
- `$esc(fn)`: Li ser `document.body` guhdarîya klîka `Escape` ya `keyup` dike; heke fokus niha di `INPUT` an `TEXTAREA` de be, pêşî bûyera windakirina fokusê pêk tîne, wekî din `fn()` dixebitîne û fonksiyona veqetandinê vedigerîne

### CSS û cssLoad

Ji `@webc.site/web/css.js` were importkirin; ji bo pakêtkirina serbixwe û importkirina pêkhateyan bi URL-ya serhêl, şêwazên ku ji nû ve tên girêdan û dubarebûnê xweber radike:

- `css(txt, root = document)`: Li gorî naveroka tekstê di `root` de dubarebûnan radike; pêşî hewl dide bi `CSSStyleSheet` û `adoptedStyleSheets` wan têxe, heke neyê piştgirîkirin bi awayekî paşveber bi nivîsandina di nodeya `<style>` de berdewam dike
- `cssLoad(url, doc = document)`: Li gorî URL-ya standardkirî dubarebûnan radike û `<link rel="stylesheet">` li `document.head` zêde dike

### clipWrite

Ji `@webc.site/web/clip.js` were importkirin; `navigator.clipboard.writeText(text)`-a gerokê bang dike da ku tekstê binivîse.

### scrollBind

Ji `@webc.site/web/scroll.js` were importkirin:

- `scrollBind(root, view, inner, bar, si, is_h = false)`: Li ser `view` û `inner` skrola virtual a bi kişandinê ya bi hoverê `bar` / slider `si` girêdide; bi `ResizeObserver` û microtaskan pîvanan xweber hevdem dike û tupleya kontrolê ya `[sync, unmount]` vedigerîne.
