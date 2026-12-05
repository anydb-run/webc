# @webc.site/web

Eine minimalistische Primitiv-Bibliothek für native DOM-Operationen im Browser, ohne Overhead durch virtuelles DOM oder Laufzeit-Template-Parsing.

Alle Schnittstellen können im Build-Modus von [Lynx](https://lynxjs.org/) durch [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild) automatisch auf äquivalente Knoten-Primitiven von [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) abgebildet werden.

## Verwendung

Die Demo stammt aus [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/web/examples/basic.js):

```js
import { $add, $attr, $b, $cls, $div, $on, $style, $txt } from '@webc.site/web'
import { clipWrite } from '@webc.site/web/clip.js'

const TEXT = 'https://webc.site'

// Eine Statusleiste mit Klick-zu-Kopieren-Funktion anhängen und die Deinstallationsfunktion zurückgeben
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

## Schnittstellen

### Knotenerstellung

Die folgenden Funktionen erstellen die entsprechenden Tag-Elemente und setzen bei einem nicht leeren `cls` den `className`:

- `$new(tag, cls)`: Erstellt ein Element nach beliebigen Tag-Namen
- `$div(cls)`, `$b(cls)`, `$span(cls)`, `$a(cls)`, `$img(cls)`: Erstellt häufig verwendete semantische Knoten
- `$scroll(cls)`: Erstellt ein Scroll-Container-Element
- `$root()`: Gibt `document.body` zurück

### Knotenoperationen

- `$txt(el, text)`: Setzt `textContent`; bei `null` oder `undefined` wird der Wert auf einen leeren String gesetzt
- `$cls(el, cls)`: Überschreibt den `className` des Elements
- `$attr(el, key, val)`: Schreibt einen Attributwert; bei `true` wird ein leeres Attribut geschrieben, bei `false`, `null` oder `undefined` wird das Attribut entfernt
- `$style(el, style_obj)`: Unterstützt sowohl Inline-Stil-Strings als auch direkte Stilobjekte zur Zusammenführung
- `$add(parent, ...child_li)`: Fügt mehrere Kindknoten am Ende hinzu
- `$ins(parent, child, ref)`: Fügt den Kindknoten vor dem `ref`-Knoten ein (wenn `ref` weggelassen wird, am Ende anhängen)
- `$rm(parent, child)`: Entfernt den angegebenen Kindknoten vom Elternknoten

### Ereignisüberwachung

- `$on(el, evt, fn)`: Bindet ein Ereignis und gibt die Funktion zum Trennen der Bindung zurück; zur plattformübergreifenden Vereinheitlichung wird der Ereignisname `tap` automatisch auf das Browser-Ereignis `click` abgebildet
- `$esc(fn)`: Überwacht die `Escape`-Taste beim `keyup`-Ereignis auf `document.body`; befindet sich der aktuelle Fokus in einem `INPUT` oder `TEXTAREA`, wird zunächst der Fokus entfernt, andernfalls wird `fn()` ausgelöst. Gibt die Funktion zum Trennen der Bindung zurück.

### CSS und cssLoad

Aus `@webc.site/web/css.js` importieren, um unabhängig verpackte und über Online-URLs importierte Komponenten automatisch zu laden und doppelte Stile zu vermeiden:

- `css(txt, root = document)`: Entfernt Duplikate für `root` basierend auf dem Textinhalt; versucht zunächst die Injektion über `CSSStyleSheet` und `adoptedStyleSheets`, bei Nichtunterstützung wird stattdessen ein `<style>`-Knoten geschrieben
- `cssLoad(url, doc = document)`: Entfernt Duplikate basierend auf der normalisierten URL und fügt einen `<link rel="stylesheet">`-Tag in `document.head` ein

### clipWrite

Aus `@webc.site/web/clip.js` importieren, um `navigator.clipboard.writeText(text)` des Browsers aufzurufen und Text zu schreiben.

### scrollBind

Aus `@webc.site/web/scroll.js` importieren:

- `scrollBind(root, view, inner, bar, si, is_h = false)`: Bindet schwebende, per Drag-and-Drop steuerbare virtuelle Scrollbalken `bar` / Schieber `si` an `view` und `inner`. Die Größen werden über `ResizeObserver` und Mikroaufgaben automatisch synchronisiert. Gibt ein Tupel `[sync, unmount]` zur Steuerung zurück.
