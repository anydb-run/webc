# Zentrierte, geprägte Verlaufs-Überschrift

Kombination aus zentrierter Haupt- und Unterüberschrift für den Seitenkopf, die durch `background-clip: text` und einen Crisp-Innenschatten eine klare, gravierte Textur erzeugt.

## Anwendungsbeispiel

```js
const [setTitle, setBrief, unmount] = H1(host, 'WebC', 'Minimalistische plattformübergreifende Komponentenbibliothek')
```

## Parameter und Rückgabewerte

- `dom`: Das zu montierende Host-Element
- `title`: Text des Haupttitels
- `brief`: Text des Untertitels
- Gibt `[setTitle, setBrief, unmount]` zurück: Funktionen zum Aktualisieren des Titels, des Untertitels sowie zum Entfernen und Bereinigen
