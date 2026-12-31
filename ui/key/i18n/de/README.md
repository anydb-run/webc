# Bestimmung des Tastatureingabestatus und barrierefreie Auslösung

Bietet eine Bestimmung für editierbare Eingabeelemente sowie eine Bindung für die Tastenaktivierung über Enter / Space, die für benutzerdefinierte Schaltflächen und globale Hotkeys verwendet werden kann.

## Wichtige Punkte zur Anbindung

Beim Anbinden der Tastaturaktivierung an benutzerdefinierte Steuerelemente binden Sie mit `onKeyTap(el, fn)` die Enter- und Leertaste. Rufen Sie beim Entfernen die zurückgegebene Entbindungsfunktion auf. Native Schaltflächen verfügen bereits über ein Tastaturaktivierungsverhalten. Für Seitentastenkombinationen können Sie zunächst `isEditable(event.target)` verwenden, um Texteingabefelder auszuschließen.

## Anwendungsbeispiel

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## Exportierte Schnittstellen

- `isEditable(el)`: Bestimmt, ob ein Knoten ein `INPUT`, `TEXTAREA`, `SELECT` oder ein editierbarer Bereich ist
- `onKeyTap(el, fn)`: Bindet die Auslösung über die Tasten `Enter` und `Space` an Knoten, die keine nativen Schaltflächen sind, und gibt die Funktion zum Trennen der Bindung zurück

## Listen, Raster und Registerkarten

- `verticalStep(event)` gibt bei der Pfeiltaste nach oben `-1` und bei der Pfeiltaste nach unten `1` zurück.
- `horizontalStep(event, root?)` verarbeitet die Pfeiltasten nach links und rechts entsprechend der Lesrichtung. Standardmäßig wird die Dokumentenrichtung verwendet; wird ein Container übergeben, erfolgt die Bestimmung anhand der tatsächlichen Anordnungsrichtung des Containers.
- Beide Funktionen unterbinden nur das Standardverhalten der entsprechenden Pfeiltasten. Für andere Tasten, Tasteneingaben während der Zeichenerstellung durch die Eingabemethode sowie bereits verarbeitete Ereignisse wird `0` zurückgegeben.
- `cycleIndex(index, delta, size)` springt mit der Schrittweite `1` oder `-1` am Listenanfang bzw. -ende in einen Schleifenmodus. Bei keiner Auswahl wird beim ersten bzw. letzten Element begonnen; bei einer leeren Liste wird `-1` zurückgegeben.
