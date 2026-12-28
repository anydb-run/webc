# Nahtloser Seiden-Hintergrund mit sanftem Glanz

Liefert einen einheitlichen, hellgrau-weißen Seiden-Hintergrund mit sanftem Glanz sowie eine grundlegende Layout-Reset für die gesamte Website. Über `.Bg` wiederverwendbar für eigenständige Canvas-Container.

## Wichtige Integrationsschritte

Am Einstiegspunkt der Anwendung `import './ui/Bg/_.js'` einmal importieren, um die Hintergrund- und Schriftregeln für die gesamte Seite anzuwenden. Für lokale Container die Klasse `Bg` verwenden. Keine Mount-Callbacks oder Unmount-Handles.

## Anwendungsbeispiel

```js
const canvas = $div('Bg')
```

## Stilbeschreibung

- In `@layer base` für `html, :host` einheitlich die globale serifenlose variable Schrift `t`, sanftes Scrollen und Schriftglättung festlegen, um die lokale Priorität von Komponenten nicht zu überschreiben
- Für `html, body` automatisch den festen Viewport-Hintergrund `svg/bg.svg` und die Haupttextfarbe `var(--c-ink, #111)` setzen
- Für `code, kbd, samp, pre` und die Utility-Klasse `.Mono` (einschließlich `.Mono > input` / `.Mono > textarea`) einheitlich die Monospace-Schrift `c` konfigurieren und für Formularsteuerelemente `font-family: inherit` aktivieren
- Die Stilklasse `.Bg` kann direkt zur Hintergrundfüllung einzelner Bereiche verwendet werden
