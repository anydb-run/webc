# Untertitel für den blauen Ring-Bereich

Ein leichter Abschnittstitel mit einem hohlen blauen Ring-Marker in `#0071e3`, der die Anbindung zusätzlicher Steuerelemente auf der rechten Seite unterstützt.

## Anwendungsbeispiel

```js
const [setTitle, unmount] = O(section_el, 'Komponentendokumentation')
```

## Parameter und Rückgabewerte

- `dom`: Das übergeordnete Knotenelement zum Anbinden
- `title`: Der Titeltext
- `rightRender(extra)`: Optionale Render-Funktion für den rechten Slot, kann eine Bereinigungsfunktion zurückgeben
- Gibt `[setTitle, unmount]` zurück: Aktualisierungsfunktion des Titels und Bereinigungsfunktion zum Entladen
