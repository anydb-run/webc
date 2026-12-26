# Stredovo zarovnaná razená gradientová titulná hlavička

Slúži na stredovo zarovnanú kombináciu hlavného a vedľajšieho titulku v hornej časti stránky; pomocou `background-clip: text` a vnútorného tieňa Crisp dosahuje jasnú razenú textúru.

## Kľúčové body pripojenia

Pripevnení zavolajte `init(title, brief?)` na synchronizované nastavenie nadpisu a podnadpisu. Ak druhý parameter vynecháte, podnadpis sa vymaže. Pri prepnutí jazyka sa pôvodný uzol zachová; pri zničení stránky zavolajte `unmount()`.

## Príklad použitia

```js
const [init, unmount] = H1(host)
init('WebC', 'Jednoduchá multiplatformová knižnica komponentov')
```

## Parametre a návratové hodnoty

- `dom`: Umiestňovací uzol
- `title`: Text hlavného titulku
- `brief`: Text vedľajšieho titulku
- Vráti `[init, unmount]`, ktoré slúžia na aktualizáciu obsahu a odpojenie komponentu.
