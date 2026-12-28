# Asynchrones Mounten von Modulen und Retry-Loader

Beim Laden wird [Load](../Load/) sofort angezeigt, bei einem Fehler ein Wiederholungs-Button. Nach dem Deinstallieren werden verspätete Ergebnisse ignoriert.

## Wichtige Punkte zur Integration

Erforderliche Parameter sind der Host und `loader(signal)`. Der Loader gibt ein Modul zurück; die Default-Funktion des Moduls akzeptiert den Host und kann eine Deinstallationsfunktion zurückgeben. Sowohl nach erfolgreichem Laden als auch nach Anzeige des Wiederholungs-Buttons wird die optionale `onReady()` ausgeführt. `errTextGet()` liefert den Text für den Wiederholungsversuch. Nach Aufruf der Deinstallationsfunktion werden verspätete Module nicht mehr gemountet.

## Anwendungsbeispiel

```js
import lazyMount from './ui/lazyMount/_.js'

const unmount = lazyMount(
  demo_box,
  () => import('./demo.js'),
  () => {},
  () => 'Laden fehlgeschlagen, zum Wiederholen klicken'
)
```

## Parameter und Rückgabewerte

- `host`: Das Container-Node, an das gemountet wird
- `loader`: Eine Modul-Ladefunktion, die ein Promise zurückgibt `() => import(...)`. Sie muss standardmäßig `(dom) => unmount` exportieren.
- `onReady`: Optionaler Abschluss-Callback (wird nach erfolgreichem Mounten oder nach Anzeige des Retry-Buttons ausgelöst)
- `errTextGet`: Optionale Funktion zum Abrufen der Fehlermeldung `() => string`
- Gibt die Bereinigungsfunktion `unmount()` zurück, die unvollständige Ladevorgänge abbricht und bereits gemountete Unterviews entfernt.

## Module und Daten gleichzeitig laden

`lazyView(host, load, render, failed?, onReady?, target?)` zeigt den Wartestatus in einem dedizierten Container an. Bei jedem Versuch wird ein neues `AbortSignal` an `load` übergeben. Im Erfolgsfall wird `render(result)` aufgerufen, das eine Bereinigungsfunktion zurückgeben kann. Für einen benutzerdefinierten Wiederholungs-Button wird `failed(button, host)` übergeben. `target` gibt das Element an, das den Busy-Status markiert.

Rufen Sie `lazyDialog(card, load, render, failed?)` im Render-Callback von [Box](../Box/) auf. Dadurch wird das Pop-up sofort fokussiert und mit `aria-busy` markiert. Geben Sie die zurückgegebene Bereinigungsfunktion an das Pop-up weiter, damit die Anfrage beim Schließen abgebrochen werden kann.

```js
const close = Box((card) =>
  lazyDialog(
    card,
    (signal) => Promise.all([import('./detail.js'), readDetail(signal)]),
    ([{ default: detail }, data]) => detail(card, data)
  )
)
```
