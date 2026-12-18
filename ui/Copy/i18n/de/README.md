# Ein-Klick-Icon-Schaltflächenkomponente (mit Tooltip und automatischer Rückstellung)

Kompakte Icon-Kopiersteuerung, die nach Hover oder Klick den Status über einen schwebenden Tooltip anzeigt und sich nach zwei Sekunden automatisch zurücksetzt.

## Anwendungsbeispiel

```js
const unmount = Copy(container, () => 'https://webc.site')
```

## Parameterbeschreibung

- `dom`: Zielknoten zum Anhängen
- `textGet()`：Funktion, die bei jedem Klick den zu kopierenden Text liest und einen String zurückgeben muss
- Rückgabewert: `unmount()` – Bereinigungsfunktion, die Ereignisse, Timer und Sprach-Abonnements auflöst
