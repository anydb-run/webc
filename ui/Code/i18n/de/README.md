# Container für Code-Anzeige in Helltönen mit Ein-Klick-Kopieren

Codeblöcke und einzeilige Befehlsfelder mit hellem, dezentem Verlauf und Glaslook, mit eingebautem `Copy`-Symbol-Kopierbutton.

## Wichtige Punkte zur Anbindung

Um nur einen Textabschnitt anzuzeigen, verwenden Sie `Code(dom, text)`. Sprachkennzeichnung und Inline-Modus können weggelassen werden. Bei Befehlsänderungen rufen Sie direkt `setText(next)` auf – die Kopierfunktion liest dann den aktualisierten Inhalt. Zum Entfernen des Codeblocks rufen Sie `unmount()` auf, um die Kopierinteraktion ebenfalls aufzuräumen.

## Anwendungsbeispiel

```js
const [setText, unmount] = Code(host, 'bun x @webc.site/cli add Copy', 'sh', true)
```

## Parameter und Rückgabewerte

- `dom`: Das anzubindende Host-Element
- `text`: Ursprünglicher Code-String, der später durch `setText(text)` an Ort und Stelle aktualisiert wird
- `lang`: Optionale Sprachbezeichnung
- `inline`: Ob der kompakte einzeilige Befehlsmodus aktiviert werden soll; Standard: `false`
- Gibt `[setText, unmount]` zurück: Funktion zur Inhaltsaktualisierung und Bereinigungsfunktion zum Entfernen
- Wenn bereits ein Code-Knoten vorhanden ist, fügen Sie über den benannten Export `codeCopy(root, code)` eine Kopierfunktion zum Container hinzu. Die zurückgegebene Bereinigungsfunktion lässt sich aufrufen, um die Kopierfunktion zu entfernen, während der ursprüngliche Code erhalten bleibt.
