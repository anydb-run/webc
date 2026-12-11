# Grundmaterial und Design-Tokens für flüssiges Glas

Stellt websiteweit einheitliche CSS-Token für visuelle Gestaltung und Layout im `:root` sowie die Klasse `.Lg` für halbtransparente Flüssigglas-Oberflächen bereit; Hosts können die Variablen überschreiben, um Theme und Seitenbreite mit einem Handgriff anzupassen.

## Anwendungsbeispiel

```js
const panel = $div('Lg')
```

## Eingebaute Variablen und Stile

- Farbtoken: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Oberflächenverläufe und Titeltextur: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`
- Layout- und Rhythmustoken: `--w-max` (globale maximale Containerbreite, standardmäßig `1360px`), `--inset-x` (optische Innenabstandskompensation für Pills/Seitenleisten `21px`), `--pad-x` (Desktop `24px` / Mobil `16px`), `--sp-sec` (oberer Abstand von Abschnittsüberschriften `16px` / Mobil `14px`), `--nav-top` (oberer Versatz der haftenden Seitenleiste `68px`; im eingeklappten Zustand von `:root.NavHide` automatisch auf `16px` umgestellt)
- Stilklasse `.Lg`: halbtransparenter Milchglas-Hintergrund, dünne Umrandung und ein heller Highlight-Streifen oben
