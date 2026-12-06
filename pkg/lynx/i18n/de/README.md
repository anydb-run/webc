# @webc.site/lynx

React-freie Element-PAPI-Kapselung und Dual-Thread-Mehrsprach-Bridge-Bibliothek für [Lynx](https://lynxjs.org/).

Stellt Knotenprimitiven bereit, deren Signaturen mit denen von [@webc.site/web](https://www.npmjs.com/package/@webc.site/web) übereinstimmen, sodass derselbe Component-Code ohne Framework-Laufzeitschicht direkt als `main.lynx.bundle` kompiliert werden kann.

## Verwendung

Beispiel aus [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/lynx/examples/basic.js):

```js
import {
  $add,
  $b,
  $cls,
  $div,
  $on,
  $txt,
  eventDispatch
} from '@webc.site/lynx'
import { pageInit, renderFlagSet } from '@webc.site/lynx/page.js'

// Die plattformübergreifende Counter-View am Lynx-Seitenwurzelknoten anhängen
const mount = (page) => {
  let count = 0
  const box = $div('Counter'),
    btn = $b('Btn'),
    label = $div('Label')

  $txt(btn, 'Add')
  $txt(label, 'Count: 0')
  $add(box, btn, label)
  $add(page, box)

  const unTap = $on(btn, 'tap', () => {
    ++count
    $cls(box, 'Counter Active')
    $txt(label, 'Count: ' + count)
  })

  return () => {
    unTap()
  }
}

export default mount
```

Beim Start von Haupt- und Hintergrund-Thread können `mtsI18nBind`, `btsI18nBind` und `eventDispatch` jeweils angeschlossen werden, um Rendering und das Abrufen bei Bedarf abzuschließen:

```js
globalThis.__webcEvent = eventDispatch
```

## Schnittstellen

### Knoten- und Event-Primitiven

Der Standard-Einstiegspunkt exportiert eine Primitiv-Sammlung, deren Signaturen mit der Web-Seite übereinstimmen:

- Knotenerstellung: `$new`, `$div`, `$b`, `$btn`, `$span`, `$a` (abgebildet auf `__CreateView` / `__CreateText` / `__CreateElement`), `$img` (`__CreateImage`), `$scroll` (`__CreateScrollView`) und `$root()`
- Knotenaktualisierung: `$txt(el, text)` (intern anhand einer `WeakMap` werden `__CreateText` und `__CreateRawText` verwaltet und in einen Mikroauftrags-Refresh zusammengefasst), `$cls`, `$toggle(el, cls, on)` (basiert auf `WeakMap<Set>`, fügt Klassen inkrementell hinzu oder entfernt sie und synchronisiert `__SetClasses`, gibt ein boolesches Ergebnis zurück), `$attr`, `$style`, `$add`, `$ins`, `$rm`
- Event-Mechanismus: `$on(el, evt, fn)` multiplexiert `__AddEvent` basierend auf Token und Callback-Mengen (mappt `click` auf `tap`); `eventDispatch(token, evt_data)` leitet über den globalen Einstiegspunkt registrierte Callbacks aus
- Kompatibilitäts-Platzhalter: `$esc()` gibt eine No-Op-Debind-Funktion zurück, damit Application-Code sie bedingungslos aufrufen kann

### Seitenlebenszyklus und Aktualisierung

Import aus `@webc.site/lynx/page.js`:

- `pageInit(page)`: erfasst den Seitenwurzelknoten `PAGE` und die `__GetElementUniqueID`-Kennung
- `renderFlagSet(flag)`: markiert, ob sich die Synchron-First-Frame-Render-Phase befindet; währenddessen werden keine zusätzlichen Microtask-Updates in die Queue gestellt
- `flushSchedule()` / `flushNow()`: bundelt mehrere DOM-Primitiv-Änderungen in einem Microtask und ruft `__FlushElementTree` einheitlich auf

### Dual-Thread-Sprachpaket-Bridge

Import aus `@webc.site/lynx/bridge.js` (die Konstantennamen `MSG_I18N_LOAD` und `MSG_I18N_DATA` sind in `const.js` definiert):

- `mtsI18nBind(onMessage, i18nApply)`: lauscht im Haupt-Thread auf `webc:i18n:data`, schreibt das empfangene Sprachpaket in den Laufzeit-Cache und löst eine Seitenaktualisierung aus
- `btsI18nBind(page, lang_map, fetchFn = globalThis.fetch)`: lauscht im Hintergrund-Thread auf `webc:i18n:load`, requestet das kompakte JSON-Paket für die in `lang_map` angegebene Sprache und übergibt es an den Haupt-Thread

### clipWrite

Import aus `@webc.site/lynx/clip.js`, schreibt über `globalThis.NativeModules?.bridge?.send('clipboard:write', text)` den Clipboard-Inhalt an den Host.

### scrollBind

Import aus `@webc.site/lynx/scroll.js`:

- `scrollBind(root, view, _inner, bar, si, is_h = false)`: setzt die Scrollrichtung des `scroll-view`, blendet systemseitige Scrollbalken aus, lauscht auf `scroll`- und `contentsizechanged`-Events zur Synchronisation der Slider-Position und -Transparenz und gibt `[sync, unmount]` zurück.
