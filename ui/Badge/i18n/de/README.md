# Zähl-Badges und Status-Pill-Stile

Rein stilklassengestütztes, halbtransparentes Glas-Mikro-Pill-Badge (`.Badge`) mit hellem Farbuntergrund, feiner Kontur und oberem Mikro-Highlight, standardmäßig `11px` fester Breitenschrift für Ziffern, fünf semantische Varianten: Standard, Primärfarbe, Erfolg, Warnung und Fehler.

## Anbindung – Wichtige Punkte

Nach dem Import der Stile einfach `Badge` auf den Zählknoten setzen. Zur Aktualisierung der Menge den Text direkt ändern, beim Umschalten des Status die Klassen `Ok`, `Err` usw. austauschen – ohne Initialisierung oder Abonnement. Wenn der Status über Farben ausgedrückt wird, die Textbeschreibung beibehalten.

## Anwendungsbeispiele

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Beschreibung der Stilklassen

- `.Badge`: Basis-Glas-Zähler-Pill (`20px` hoch, `11px` Schriftgröße), aktiviert `tabular-nums` (feste Breitenschrift)
- `.Badge.Main`: Label mit Primärfarb-Ton, hellem Untergrund und Kontur
- `.Badge.Ok`: Label mit Grün-Ton, hellem Untergrund und Kontur
- `.Badge.Warn`: Label mit Amber-Ton, hellem Untergrund und Kontur
- `.Badge.Err`: Label mit Rot-Ton, hellem Untergrund und Kontur
