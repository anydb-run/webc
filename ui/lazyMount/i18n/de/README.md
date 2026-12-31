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

## Bestehende Inhalte bedarfsgerecht anbinden

`lazyCached(host, un_li, [load, peek], render)` wird zusammen mit [preload](../preload/) verwendet. Bei vorhandenem Cache erfolgt die Darstellung synchron; beim ersten Laden wird der Fortschritt in einem temporären Knoten angezeigt. Schlägt das Laden fehl, wird die Ladefunktion beim erneuten Versuch erneut aufgerufen. Die Cleanup-Funktionen der Child-Views werden in dasselbe `un_li` aufgenommen und beim Verlassen der Seite gemeinsam freigegeben. Ist kein synchroner Cache-Lesezugriff erforderlich, kann `lazySlot(host, un_li, load, render)` direkt verwendet werden.

## Paralleles Laden

`lazyGroup(host, un_li, load_li, render)` ruft die einzelnen Ladefunktionen gleichzeitig auf und verwendet dabei eine gemeinsame Ladeanzeige. Sobald alle Ergebnisse vorliegen, empfängt `render` das Ergebnisarray in der ursprünglichen Reihenfolge. Kehren alle Ladefunktionen synchron zurück, erfolgt das Rendern direkt. Bei einem Fehler kann die gesamte Gruppe erneut geladen werden; in Kombination mit [loadCached](../preload/) können bereits erfolgreiche Ergebnisse wiederverwendet werden. Nach dem Entladen werden verspätet eintreffende Ergebnisse ignoriert.

Der letzte optionale Parameter `progress` von `lazyCached` und `lazySlot` ist standardmäßig auf `true` gesetzt. Für zusätzliche Inhalte, die den Hauptablauf nicht beeinflussen, kann `false` übergeben werden, um die Ladeanzeige zu unterdrücken; bei einem Fehler wird dennoch die Schaltfläche *Erneut versuchen* angezeigt.
