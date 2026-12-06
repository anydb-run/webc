# Grundmaterial und Design-Tokens für flüssiges Glas

Stellt für die gesamte Website einheitliche CSS-Designvariablen im `:root` sowie die Klasse `.Lg` für halbtransparente Oberflächen aus flüssigem Glas bereit. Hosts können die Variablen überschreiben, um das Thema anzupassen.

## Anwendungsbeispiel

```js
const panel = $div('Lg')
```

## Eingebaute Variablen und Stile

- Farb-Tokens: `--c-ink`, `--c-title`, `--c-txt`, `--c-sub`, `--c-muted`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`, `--c-line-h`
- Oberflächenverläufe: `--bg-glass`, `--bg-card`, `--bg-card-h`, `--bg-pop`, `--bg-code`, `--bg-main`, `--bg-err`
- Schatten und Schriftarten: `--sh-in`, `--sh-card`, `--sh-pop`, `--font-mono`
- Stilklasse `.Lg`: halbtransparenter Milchglas-Hintergrund, dünne Umrandung und ein heller Highlight-Streifen oben
