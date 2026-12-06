# Letvægtet container til virtuelle overlay-rullebjælker på begge ender

Skjul de indbyggede rullebjælker, og tegn flydende, trækkelige skydere langs både den vandrette og lodrette akse, med kompatibilitet til Web og Lynx `scroll-view`.

## Brugseksempel

```js
const [inner, unmount, sync] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parametre og returværdier

- Værtknude med fast højde eller bredde
- `axis`: Rulle retning, `'v'` (lodret) eller `'h'` (vandret)
- `cls`：Føj en ekstra stilklasse til
- returnerer `[inner, unmount, sync]`: indholdskontainer, destruktionsfunktion og funktion til genberegning af størrelse
