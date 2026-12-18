# Asynchrones Mounten von Modulen und Retry-Loader

Ein reines JS-Tool zum asynchronen Mounten von Sandboxes. Während des Mountvorgangs wird automatisch die rein CSS-basierte Ladeanimation [Load](../Load/) angezeigt. Es behandelt zudem Renegate-Abbrüche bei dynamischen `import()`-Aufrufen, Fehlerbehandlung sowie die Darstellung eines „Nochmal versuchen“-Buttons. Beim Entfernen werden die Lebenszyklen der Untermodule automatisch bereinigt.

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
