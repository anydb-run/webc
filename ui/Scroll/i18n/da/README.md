# Letvægtsbeholder til virtuel overlay-rullebjælke

Skjul den indbyggede rullebjælke og tegn flydende, trækkelige skydere langs både den vandrette og den lodrette akse.

## Brugseksempel

```js
const [inner, sync, unmount] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parametre og returværdier

- Værtknude med fast højde eller bredde
- `axis`: Rulle retning, `'v'` (lodret) eller `'h'` (vandret)
- `cls`：Føj en ekstra stilklasse til
- Returnerer `[inner, sync, unmount]`：indholdskontainer, funktion til genberegning af størrelse og destruktionsfunktion
