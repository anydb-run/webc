# Bemaßungs-Overlay für technische Zeichnungen

Vektor-Overlay, das Echtzeit-Maßwerte auf der WebGPU-Fläche darstellt. Bleibt auf HiDPI-Displays scharf, verursacht keinen zusätzlichen VRAM-Verbrauch für Texturen oder Shader-Overhead und entlädt die Knoten automatisch, sobald die Maßstäbe eingeklappt sind.

```js
const [update, unmount] = Dim3d(
  host,
  [
    [40.6, -8.575, 13.85, 0],
    [-40, 37.8, 18, 0, 'Ø ']
  ],
  { span: 128, font_size: 3.1, ink: [0.086, 0.314, 0.761] }
)

update([1, 1], rect.width / 64, 1)
unmount()
```

- `Dim3d(host, spec_li, opt?)`: `host` ist der Container, der das Overlay trägt; `spec_li` ist ein Array von Bemaßungs-Tupeln `[x, y, value_units, align, prefix]`, wobei `align` den Wert `0` (linksbündig), `1` (zentriert) oder `2` (rechtsbündig) annimmt und `prefix` optional ist (z. B. das Durchmesserzeichen `Ø `).
- Optionen `opt`: `span` (Viewport-Seitenlänge, Standard: `128`), `font_size` (Schriftgröße in SVG-Benutzereinheiten, Standard: `3.25`), `ink` (normalisiertes RGB-Array), `flip_y` (ob die Y-Achse invertiert wird, um WebGUs Konvention mit nach oben = positiv zu entsprechen, Standard: `true`), `count` (ob beim Fortschritt hochgezählt wird, Standard: `true`), `slide` (Einschiebeversatz, Standard: `1.6`), `decimals` (Anzahl der Dezimalstellen, Standard: `2`).
- `update(prog_li, unit?, alpha?)`: Aktualisiert die Zahlen und Positionen anhand des Fortschritts (`0..1`) pro Element und eines Echtzeit-Skalierungsfaktors; wird bei Fortschritt nahe `1` automatisch auf den exakten Endwert gesnapt und DOM-Schreibvorgänge übersprungen, wenn sich nichts geändert hat; gibt zurück, ob in der aktuellen Frame ein Update stattgefunden hat.
- Grenzfälle: Es werden keine Einheitensuffixe angezeigt und Monospace-Ziffern verwendet, um Zähl-Jitter zu vermeiden; beträgt die Transparenz aller Bemaßungen ≤ `0.002`, wird der `<svg>`-Knoten automatisch entfernt; `unmount()` ist idempotent aufrufbar.
