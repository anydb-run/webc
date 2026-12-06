# Stredový titulok s kovovým gradientom

Stredovo zarovnaná kombinácia hlavného a vedľajšieho titulku na vrchole stránky s jemným kovovým gradientom a nenáročným typografickým spracovaním podtitulku.

## Príklad použitia

```js
const [setTitle, setBrief, unmount] = H1(host, 'WebC', 'Jednoduchá multiplatformová knižnica komponentov')
```

## Parametre a návratové hodnoty

- `dom`: Umiestňovací uzol
- `title`: Text hlavného titulku
- `brief`: Text vedľajšieho titulku
- Navracia `[setTitle, setBrief, unmount]`: funkcie na aktualizáciu titulku, aktualizáciu podtitulku a čistenie pri odmontovaní
