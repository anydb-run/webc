# @webc.site/web

Et minimalistisk bibliotek over primitive native browser-DOM-operationer, uden virtual DOM eller runtime-mal-parsningsoverhead.

Alle grænseflader kan i [Lynx](https://lynxjs.org/)-bygemodus automatisk mappes af [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild) til ækvivalente [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx)-nodeprimærer.

## Brug

Eksemplet er fra [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/web/examples/basic.js):

```js
import { $add, $attr, $b, $cls, $div, $on, $style, $txt } from '@webc.site/web'
import { clipWrite } from '@webc.site/web/clip.js'

const TEXT = 'https://webc.site'

// Monter en statusbjælke med klik-kopier-handling og returner unmount-funktion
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

## Grænseflader

### Oprettelse af noder

Følgende funktioner opretter tilsvarende tag-elementer og sætter `className`, når en ikke-tom `cls` overføres:

- `$new(tag, cls)`: Opretter element med vilkårligt tagnavn
- `$div(cls)`, `$b(cls)`, `$span(cls)`, `$a(cls)`, `$img(cls)`: Opretter almindelige semantiske noder
- `$scroll(cls)`: Opretter et rullecontainer-element
- `$root()`: Returnerer `document.body`

### Nodeoperationer

- `$txt(el, text)`: Sætter `textContent`; ved `null` eller `undefined` sættes tom streng
- `$cls(el, cls)`: Overskriver elementets `className`
- `$attr(el, key, val)`: Skriver attributværdi; ved `val = true` skrives tom attribut, ved `false`, `null` eller `undefined` fjernes attributten
- `$style(el, style_obj)`: Understøtter inline-streng eller direkte fusion af styles-object
- `$add(parent, ...child_li)`: Tilføjer undernoder i mængde til enden
- `$ins(parent, child, ref)`: Indsætter undernode før `ref`-noden (ved udeladt `ref` tilføjes til enden)
- `$rm(parent, child)`: Fjerner angivet undernode fra forældrenoden

### Begivenhedsovervågning

- `$on(el, evt, fn)`: Binder begivenhedslytter og returner en afbindningsfunktion; for tværgående enhedlighed mappes begivenhedsnavnet `tap` automatisk til browserens `click`
- `$esc(fn)`: Lytter efter `Escape`-tastens `keyup` på `document.body`; hvis fokus aktuelt er i `INPUT` eller `TEXTAREA`, udføres blur først, ellers udløses `fn()`, og en afbindningsfunktion returneres

### css og cssLoad

Importeres fra `@webc.site/web/css.js`, til selvstændig pakning og online-URL-import af komponenter, der automatisk monterer deduplicerede styles:

- `css(txt, root = document)`: Deduplicerer mod `root` efter tekstindhold, foretrækker injektion via `CSSStyleSheet` og `adoptedStyleSheets`, nedgraderer til skrivning af `<style>`-node ved manglende understøttelse
- `cssLoad(url, doc = document)`: Deduplicerer efter normaliseret URL, tilføjer `<link rel="stylesheet">` til `document.head`

### clipWrite

Importeres fra `@webc.site/web/clip.js`, kalder browserens `navigator.clipboard.writeText(text)` for at skrive tekst.

### scrollBind

Importeres fra `@webc.site/web/scroll.js`:

- `scrollBind(root, view, inner, bar, si, is_h = false)`: Binder hover-drag-virtuelt scrollbar `bar` / glideknap `si` på `view` og `inner`, auto-synkroniserer størrelse via `ResizeObserver` og mikroopgaver, returnerer `[sync, unmount]`-styrketupel.
