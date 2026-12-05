# @webc.site/rx

Eine leichte, reaktive Primitiv-Bibliothek für funktionale Komponenten, die auf Array-Rückgaben anstelle von Klasseninstanzen basiert.

Stellt den veränderbaren Zustandscontainer `val`, den aus mehreren Quellen abgeleiteten Wert `calc` sowie die Nebenwirkungsbindung `bind` bereit – das gesamte Paket umfasst nur 30 Zeilen und hat keine externen Abhängigkeiten.

## Verwendung

Beispiel aus [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rx/examples/basic.js):

```js
import { bind, calc, val } from '@webc.site/rx'

// Reaktiven Wert erstellen [Lese-Funktion, Schreib-Funktion, Abonnement-Funktion] sowie abgeleitete berechnete Werte
const [count, countSet, countSub] = val(1),
  [doubled, stopCalc, doubledSub] = calc(
    [[count, countSet, countSub]],
    (n) => n * 2
  ),
  unBind = bind([doubled, stopCalc, doubledSub], (v) =>
    console.log('doubled:', v)
  )

// Zustand der Quelle aktualisieren, abgeleitete Neuberechnungen und Bindungs-Callbacks automatisch auslösen
countSet(3)

// Bindungen mit Seiteneffekten und abgeleitete Listener bereinigen
unBind()
stopCalc()
```

## Schnittstellen

### val

`val(init)` erstellt einen Zustandscontainer und gibt das Tupel `[get, set, sub]` zurück:

- `get()`: Liest den aktuellen Statuswert aus
- `set(next)`: Entfernt Duplikate durch Vergleich mit `Object.is`; bei einer Wertänderung werden alle Abonnenten benachrichtigt und der neue Wert zurückgegeben
- `sub(fn)`: Registriert den Änderungs-Callback `fn(cur)` und gibt eine Funktion zum Abbestellen zurück: `() => boolean`

### calc

leitet aus einem Array von Abhängigkeitsquellen einen schreibgeschützten reaktiven Wert ab und gibt ein Tupel `[get, stop, sub]` zurück:

- `dep_li`: Abhängigkeitsstatusliste, jedes Element ist eine reaktive Quelle im Format `[get, ..., sub]`
- `fn(...values)`: Eine rein funktionale Funktion, die die aktuellen Werte aller Abhängigkeiten entgegennimmt und daraus abgeleitete Ergebnisse berechnet.
- `stop()`: Hebt die Abonnementen für alle übergeordneten Abhängigkeiten auf einmal auf und kann beim Entfernen der Komponente aufgerufen werden.

### bind

ruft `fn(src[0]())` sofort mit dem aktuellen Wert auf und abonniert anschließend nachfolgende Änderungen.

Gibt eine Funktion zum Abbestellen zurück, die direkt mit dem Bereinigungsprozess von `unmount()` der Komponente kombiniert werden kann.
