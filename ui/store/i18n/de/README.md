# Lokale Lese- und Schreibvorgänge für persistente Schlüsselwerte

Sichere Kapselung des Lese- und Schreibzugriffs auf Zeichenketten im Browser-`localStorage`, kompatibel mit SSR oder Umgebungen ohne Speicherberechtigungen.

## Anwendungsbeispiel

```js
import { storeRead, storeWrite } from './ui/store/_.js'

const cur = storeRead('webc_pm')
storeWrite('webc_pm', 'bun')
```

## Exportierte Schnittstellen

- `storeRead(key)：` Liest einen Zeichenketten-Schlüsselwert; bei fehlender Speicherumgebung oder leerem Wert wird eine leere Zeichenkette zurückgegeben
- `storeWrite(key, val)：` Schreibt einen Zeichenketten-Schlüsselwert; bei leerem `key` oder nicht unterstützter Umgebung wird der Vorgang stillschweigend übersprungen
