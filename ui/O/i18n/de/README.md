# Untertitel für den blauen Ring-Bereich

Ein leichter Abschnittstitel mit einem hohlen blauen Ring-Marker in `#0071e3`, der die Anbindung zusätzlicher Steuerelemente auf der rechten Seite unterstützt.

## Wichtige Punkte zur Anbindung

Es genügt, `O(dom, title)` zu übergeben, um einen Unterabschnittstitel zu generieren. Wenn rechts Aktionsbuttons platziert werden sollen, `rightRender(extra)` bereitstellen und die Funktion zum Auflösen der Ereignisbezüge als Rückgabewert an die Titelkomponente zur Aufräumung übergeben. `setTitle(text)` aktualisiert den Titel, wobei der rechte Inhalt erhalten bleibt.

## Anwendungsbeispiel

```js
const [setTitle, unmount] = O(section_el, 'Komponentendokumentation')
```

## Parameter und Rückgabewerte

- `dom`: Das übergeordnete Knotenelement zum Anbinden
- `title`: Der Titeltext
- `rightRender(extra)`: Optionale Render-Funktion für den rechten Slot, kann eine Bereinigungsfunktion zurückgeben
- Gibt `[setTitle, unmount]` zurück: Aktualisierungsfunktion des Titels und Bereinigungsfunktion zum Entladen
