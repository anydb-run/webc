# Zentrierte, geprägte Verlaufs-Überschrift

Kombination aus zentrierter Haupt- und Unterüberschrift für den Seitenkopf, die durch `background-clip: text` und einen Crisp-Innenschatten eine klare, gravierte Textur erzeugt.

## Wichtige Punkte zur Anbindung

Nach dem Mounten `init(title, brief?)` aufrufen, um Titel und Untertitel synchron zu setzen. Wird der zweite Parameter weggelassen, wird der Untertitel gelöscht. Bei einem Sprachwechsel bleibt der ursprüngliche Knoten erhalten; beim Zerstören der Seite `unmount()` aufrufen.

## Anwendungsbeispiel

```js
const [init, unmount] = H1(host)
init('WebC', 'Minimale plattformübergreifende Komponentenbibliothek')
```

## Parameter und Rückgabewerte

- `dom`: Das zu montierende Host-Element
- `title`: Text des Haupttitels
- `brief`: Text des Untertitels
- Gibt `[init, unmount]` zurück, um den Inhalt zu aktualisieren und die Komponente abzubauen.
