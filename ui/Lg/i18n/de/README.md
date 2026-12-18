# Grundmaterial und Design-Tokens für flüssiges Glas

Stellt websiteweit einheitliche CSS-Token für visuelle Gestaltung und Layout im `:root` sowie die Klasse `.Lg` für halbtransparente Flüssigglas-Oberflächen bereit; Hosts können die Variablen überschreiben, um Theme und Seitenbreite mit einem Handgriff anzupassen.

## Anwendungsbeispiel

```js
const panel = $div('Lg')
```

## Eingebaute Variablen und Stile

- Farbtoken: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Oberflächenverläufe und Titeltextur: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head` sowie die zentral definierten wiederverwendbaren Verläufe `--bg-ctl` (Glasfläche für Buttons/Auswahlfelder), `--bg-err` (Warnrot), `--bg-hint` (helle Tönung der Themenfarbe), `--bg-lift`/`--bg-lift-hot` (helle Erhebungsoberfläche bzw. Hover) und `--bg-code` (Code-Hintergrund); Komponenten werden direkt per `var(--bg-*)` referenziert, ohne dass für jedes Element ein eigener Fallback-Verlauf nötig ist
- Layout- und Rhythmustokens: `--w-max` (maximale globale Containerbreite, Standard `1360px`), `--pad-x` (Desktop `24px` / Mobil `16px`), `--sp-sec` (oberer Abstand bei Abschnittsüberschriften `16px` / Mobil `14px`), `--nav-top` (obere Verschiebung der fixierten Seitenleiste `68px`, wechselt im eingeklappten Zustand per `:root.NavHide` automatisch auf `16px`)
- Stilklasse `.Lg`: halbtransparenter Milchglas-Hintergrund, dünne Umrandung und ein heller Highlight-Streifen oben
