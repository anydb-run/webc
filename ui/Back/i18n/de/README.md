# Runder Milchglas-Rückgängig-Button

Runder Milchglas-Rückgängig-Button, der den Spezifikationen der globalen Werkzeug-Buttons entspricht und sowohl Link-Weiterleitungen als auch benutzerdefinierte Klick-Callbacks unterstützt.

## Wichtige Punkte zur Anbindung

Nur bei Verlinkung `Back(dom, href)` übergeben. Bei Routenanbindung zusätzlich `onTap(event)` übergeben – die Komponente unterdrückt die Standard-Weiterleitung des Links und der Callback bestimmt die Zieladresse. Für reine Buttons leere Adresse. Beim Entfernen der Navigation die zurückgegebene Cleanup-Funktion aufrufen.

## Anwendungsbeispiel

```js
const unmount = Back(nav_left, '/', () => history.back())
```

## Parameter und Rückgabewerte

- `dom`: Das zu mountende Host-Node
- `href`: Die Weiterleitungs-URL, Standardwert `'/'`; bei einem leeren String wird ein anklickbarer Button gerendert
- `onTap(e)`: Optionales Klick-Callback
- Rückgabewert: `unmount()` – eine Bereinigungsfunktion, die das Node entfernt sowie Event- und Sprach-Abonnements freigibt
