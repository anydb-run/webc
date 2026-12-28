# Lokale Lese- und Schreibvorgänge für persistente Schlüsselwerte

Sichere Kapselung des Lese- und Schreibzugriffs auf Zeichenketten im Browser-`localStorage`, kompatibel mit SSR oder Umgebungen ohne Speicherberechtigungen.

## Wichtige Punkte zur Anbindung

Übergeben Sie einen nicht leeren Speicher-Schlüssel und einen Wert-String. `storeRead(key)` gibt einen leeren String zurück, wenn kein Datensatz vorhanden ist oder der Speicher nicht verfügbar ist. Wenn strukturierte Daten gespeichert werden müssen, wählt der Aufrufer die Kodierungsmethode. Verschiedene Komponenten verwenden unabhängige Schlüssel, um zu vermeiden, dass die Einstellungen gegenseitig überschrieben werden.

## Anwendungsbeispiel

```js
import { storeRead, storeWrite } from './ui/store/_.js'

const cur = storeRead('webc_pm')
storeWrite('webc_pm', 'bun')
```

## Exportierte Schnittstellen

- `storeRead(key)：` Liest einen Zeichenketten-Schlüsselwert; bei fehlender Speicherumgebung oder leerem Wert wird eine leere Zeichenkette zurückgegeben
- `storeWrite(key, val)：` Schreibt einen Zeichenketten-Schlüsselwert; bei leerem `key` oder nicht unterstützter Umgebung wird der Vorgang stillschweigend übersprungen
