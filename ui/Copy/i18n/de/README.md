# Ein-Klick-Icon-Schaltflächenkomponente (mit Tooltip und automatischer Rückstellung)

Beim Drüberfahren wird 「Kopieren」 angezeigt. Nach dem Schreiben in die Zwischenablage wird 「Kopiert」 angezeigt; wenn der Browser das Schreiben verweigert, wird 「Kopieren fehlgeschlagen」 angezeigt. Die Meldung setzt sich nach zwei Sekunden automatisch zurück.

## Wichtige Punkte zur Integration

Übergeben Sie die Funktion zum Abrufen des Textes an `Copy(dom, textGet)`. Um beispielsweise den Inhalt eines Eingabefeldes zu kopieren, verwenden Sie `Copy(dom, () => input.value)`, sodass der aktuelle Wert erst beim Klick gelesen wird. Bei Textänderungen ist ein erneutes Anbinden nicht erforderlich. Rufen Sie beim Verlassen der Seite die zurückgegebene Deinitialisierungsfunktion auf.

## Anwendungsbeispiel

```js
const unmount = Copy(container, () => 'https://webc.site')
```

## Parameterbeschreibung

- `dom`: Zielknoten zum Anhängen
- `textGet()`：Funktion, die bei jedem Klick den zu kopierenden Text liest und einen String zurückgeben muss
- Rückgabewert: `unmount()` – Bereinigungsfunktion, die Ereignisse, Timer und Sprach-Abonnements auflöst
