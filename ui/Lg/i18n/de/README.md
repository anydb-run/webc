# Grundmaterial und Design-Tokens für flüssiges Glas

Stellt websiteweit einheitliche CSS-Token für visuelle Gestaltung und Layout im `:root` sowie die Klasse `.Lg` für halbtransparente Flüssigglas-Oberflächen bereit; Hosts können die Variablen überschreiben, um Theme und Seitenbreite mit einem Handgriff anzupassen.

## Wichtige Hinweise zur Anbindung

Importieren Sie am Einstiegspunkt von Komponenten mit Glasmaterial `./ui/Lg/_.js`. Weisen Sie dem Container direkt die Klasse `Lg` zu oder beziehen Sie die folgenden Variablen in den Komponentensatz ein. Themenüberschreibungen werden auf dem jeweiligen Container vorgenommen; das Registrieren von JavaScript-Callbacks ist nicht erforderlich.

## Anwendungsbeispiel

```js
const panel = $div('Lg')
```

## Allgemeine Icons

Verwenden Sie `mask-image`, um `--ico-chevron` (Chevron), `--ico-check` (Häkchen) oder `--ico-clear` (rundes Löschesymbol) einzubinden, und nutzen Sie `currentColor`, um der Textfarbe zu folgen. Der Chevron zeigt standardmäßig nach rechts. Mit `scale var(--ico-forward-x) 1` wird Vorwärts angezeigt, mit `scale var(--ico-back-x) 1` Zurück. Die Ausrichtung folgt dem nächstgelegenen `dir="rtl"`- oder `dir="ltr"`-Container.

## Eingebaute Variablen und Stile

- Farbtoken: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Oberflächenverläufe und Titeltextur: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head` sowie die zentral definierten wiederverwendbaren Verläufe `--bg-ctl` (Glasfläche für Buttons/Auswahlfelder), `--bg-err` (Warnrot), `--bg-hint` (helle Tönung der Themenfarbe), `--bg-lift`/`--bg-lift-hot` (helle Erhebungsoberfläche bzw. Hover) und `--bg-code` (Code-Hintergrund); Komponenten werden direkt per `var(--bg-*)` referenziert, ohne dass für jedes Element ein eigener Fallback-Verlauf nötig ist
- Layout- und Rhythmustokens: `--w-max` (maximale globale Containerbreite, Standard `1360px`), `--pad-x` (Desktop `24px` / Mobil `16px`), `--sp-sec` (oberer Abstand bei Abschnittsüberschriften `16px` / Mobil `14px`), `--nav-top` (obere Verschiebung der fixierten Seitenleiste `68px`, wechselt im eingeklappten Zustand per `:root.NavHide` automatisch auf `16px`)
- `.Lg` bietet einen halbtransparenten Milchglas-Hintergrund, einen dünnen Rahmen und eine obere Lichtreflexion.
- `.LgPanel` liefert Rahmen, Schatten und Viewport-Größenbegrenzung für Dropdown-Popover-Ebenen. `.LgOption` verwendet Flex, um Optionsnamen und Hilfstext spaltweise auszurichten.
- `.LgEllipsis` rendert einzeiligen Text, der die verfügbare Breite überschreitet, als Auslassungspunkte. In einem verschachtelten Flex-Container setzen Sie für den komprimierbaren Elternelement `min-width: 0`.
