# Container für Code-Anzeige in Helltönen mit Ein-Klick-Kopieren

Codeblöcke und einzeilige Befehlsfelder mit hellem, dezentem Verlauf und Glaslook, mit eingebautem `Copy`-Symbol-Kopierbutton.

## Anwendungsbeispiel

```js
const [setText, unmount] = Code(host, 'bun x @webc.site/cli add Copy', 'sh', true)
```

## Parameter und Rückgabewerte

- `dom`: Das anzubindende Host-Element
- `textGet`: Code-Zeichenkette oder Funktion zur Rückgabe einer Zeichenkette `() => string`
- `lang`: Optionale Sprachbezeichnung
- `inline`: Ob der kompakte einzeilige Befehlsmodus aktiviert werden soll; Standard: `false`
- Gibt `[setText, unmount]` zurück: Funktion zur Inhaltsaktualisierung und Bereinigungsfunktion zum Entfernen
