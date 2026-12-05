# @webc.site/web

Et minimalistisk bibliotek for direkte DOM-operasjoner i nettleseren, uten overhead fra virtuell DOM eller runtime-parsing av maler.

Alle grensesnittene kan i [Lynx](https://lynxjs.org/)-byggemodus automatisk mappes til tilsvarende node-primitiveer i [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) ved hjelp av [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild).

## Bruk

Demonstrasjonen er hentet fra [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/web/examples/basic.js):

```js
import { $add, $attr, $b, $cls, $div, $on, $style, $txt } from '@webc.site/web'
import { clipWrite } from '@webc.site/web/clip.js'

const TEXT = 'https://webc.site'

// Fest en statuslinje med en klikk-og-kopier-aksjon og returner en avinstalleringsfunksjon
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

## Grensesnitt

### Opprettelse av noder

Følgende funksjoner oppretter tilsvarende elementer, og setter `className` dersom en ikke-tom `cls` oppgis:

- `$new(tag, cls)`: Oppretter et element med et vilkårlig elementnavn
- `$div(cls)`, `$b(cls)`, `$span(cls)`, `$a(cls)`, `$img(cls)`: Oppretter vanlige semantiske noder
- `$scroll(cls)`: Oppretter et rullbart containerelement
- `$root()`: Returnerer `document.body`

### Nodeoperasjoner

- `$txt(el, text)`: Setter `textContent`; dersom `null` eller `undefined` oppgis, settes verdien til en tom streng
- `$cls(el, cls)`: Overskriver elementets `className`
- `$attr(el, key, val)`: Skriver en attributtverdi; dersom `val` er `true`, skrives en tom attributt, mens `false`, `null` eller `undefined` fjerner attributtet
- `$style(el, style_obj)`: Støtter både inline-stilstrenger og direkte sammenslåing av stilobjekter
- `$add(parent, ...child_li)`: Legger til flere barn i slutten av forelderen
- `$ins(parent, child, ref)`: Setter inn et barn før `ref`-noden; dersom `ref` utelates, legges barnet til i slutten
- `$rm(parent, child)`: Fjerner et spesifikt barn fra forelderen

### Hendelseslytting

- `$on(el, evt, fn)`: Binder en hendelseslistener og returnerer en funksjon for å fjerne bindingen; for å sikre enhetlighet på tvers av plattformer mappes hendelsesnavnet `tap` automatisk til nettleserens `click`
- `$esc(fn)`: Lytter etter `Escape`-tasten på `keyup`-hendelsen i `document.body`; dersom fokus for øyeblikket er i en `INPUT` eller `TEXTAREA`, utløses først tap av fokus, ellers kjøres `fn()`. Returnerer en funksjon for å fjerne lytteren

### CSS og cssLoad

Importeres fra `@webc.site/web/css.js` for å automatisk feste og deduplisere stiler ved selvstendig pakking og import av komponenter via nettadresser:

- `css(txt, root = document)`: Dedupliserer `root` basert på tekstinnholdet. Prøver først å injisere stilen via `CSSStyleSheet` og `adoptedStyleSheets`, og går ved manglende støtte over til å skrive stilen inn i en `<style>`-node
- `cssLoad(url, doc = document)`: Dedupliserer basert på standardisert nettadresse og legger til en `<link rel="stylesheet">` i `document.head`

### clipWrite

Importeres fra `@webc.site/web/clip.js` for å kalle nettleserens `navigator.clipboard.writeText(text)` og skrive tekst til utklippstavlen.

### scrollBind

Importeres fra `@webc.site/web/scroll.js`:

- `scrollBind(root, view, inner, bar, si, is_h = false)`: Binder virtuelle rullefelt `bar` og sklisser `si` for svev- og dra-operasjoner på `view` og `inner`. Synkroniserer automatisk størrelsene ved hjelp av `ResizeObserver` og mikrooppgaver, og returnerer kontrolltuplet `[sync, unmount]`.
