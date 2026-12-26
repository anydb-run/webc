# Automatische Text-Schriftgrößenanpassung

Mithilfe von Offscreen-Canvas-Messung und dynamischer Programmierung für Zeilenumbrüche wird automatisch die ausgewogenste Schriftgröße berechnet, die exakt zur Containerbreite passt – bei null DOM-Reflow.

## Wichtige Einbindungspunkte

Standard-Export: `textFit(el, min_size = 16, max_size = 26, prop = '', max_lines = 4)`. Gibt `[sync, stop]` zurück. Bei Angabe von `prop` wird die angegebene CSS-Variable geschrieben (z. B. `'--hero-size'`), andernfalls wird direkt `fontSize` gesetzt.

Die Komponente wird beim Mounten einmal sofort berechnet; dabei wird das `watchLayout` aus `dom/resize.js` wiederverwendet, um gleichzeitig auf `ResizeObserver`, `document.fonts.ready` und `loadingdone` zu hören. Nach einem Text- oder Sprachwechsel wird `sync()` aufgerufen, um die Ansicht zu aktualisieren. Ist der Inhalt leer oder beträgt die Containerbreite `0`, wird die Aktualisierung übersprungen. Ein Aufruf von `stop()` hebt die Listener auf und entfernt die gesetzten Inline-Stile oder Variablen.

Der reine Algorithmeneingangspunkt `ui/textFit/fit.js` ist DOM-unabhängig und kann einzeln importiert sowie in Tests oder beim Build wiederverwendet werden.

## Verwendungsbeispiel

```js
const [sync, stop] = textFit(brief_el, 16, 26, '--hero-size')
// Manuell auslösen nach Textänderung
sync()
// Aufräumen bei Unmount
stop()
```

## Parameter und Rückgabewert

- `el`: Textelement, für das die Schriftgröße adaptiert wird
- `min_size = 16`: Minimale Schriftgröße (px)
- `max_size = 26`: Maximale Schriftgröße (px)
- `prop = ''`: Ziel-CSS-Variable; bei leerem Wert wird `el.style.fontSize` geschrieben
- `max_lines = 4`: Maximale zulässige Zeilenanzahl
- Gibt `[sync, stop]` zurück: Manuelle Neuberechnungsfunktion und idempotente Aufräumfunktion
