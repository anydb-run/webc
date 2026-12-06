# Bestimmung des Tastatureingabestatus und barrierefreie Auslösung

Bietet eine Bestimmung für editierbare Eingabeelemente sowie eine Bindung für die Tastenaktivierung über Enter / Space, die für benutzerdefinierte Schaltflächen und globale Hotkeys verwendet werden kann.

## Anwendungsbeispiel

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## Exportierte Schnittstellen

- `isEditable(el)`: Bestimmt, ob ein Knoten ein `INPUT`, `TEXTAREA`, `SELECT` oder ein editierbarer Bereich ist
- `onKeyTap(el, fn)`: Bindet die Auslösung über die Tasten `Enter` und `Space` an Knoten, die keine nativen Schaltflächen sind, und gibt die Funktion zum Trennen der Bindung zurück
