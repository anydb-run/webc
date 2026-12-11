# Stredovo zarovnaná razená gradientová titulná hlavička

Slúži na stredovo zarovnanú kombináciu hlavného a vedľajšieho titulku v hornej časti stránky; pomocou `background-clip: text` a vnútorného tieňa Crisp dosahuje jasnú razenú textúru.

## Príklad použitia

```js
const [setTitle, setBrief, unmount] = H1(host, 'WebC', 'Jednoduchá multiplatformová knižnica komponentov')
```

## Parametre a návratové hodnoty

- `dom`: Umiestňovací uzol
- `title`: Text hlavného titulku
- `brief`: Text vedľajšieho titulku
- Navracia `[setTitle, setBrief, unmount]`: funkcie na aktualizáciu titulku, aktualizáciu podtitulku a čistenie pri odmontovaní
