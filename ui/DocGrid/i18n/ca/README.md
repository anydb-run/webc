# Esquelet de disposició responsiva per a documentació i alineació de pàgines

Sistema de graella responsiu basat únicament en estils que reutilitza els tokens de disposició `Lg` per oferir el marc d'alineació amb amplada màxima `.PageW`, així com les normes de distribució per a documentació de tres columnes (`.DocGrid`) i demostracions de dues columnes (`.Col2`).

## Exemples d'ús

```js
import './ui/DocGrid/_.js'

const main = $div('PageW'),
  grid = $div('DocGrid WideSide')
```

## Descripció de les classes d'estil

- `.PageW`：reutilitza `--w-max` (per defecte, `1360px`) i `--pad-x`, i manté l'alineació a nivell de píxel amb `.Nav` (el contingut com la barra lateral ja no necessita compensació mitjançant marges negatius)
- `.DocGrid`: les tres columnes omplen tota l'amplada de `.PageW` (`--w-side` + `minmax(0, 1fr)` + `--w-toc`); en pantalles estretes, la columna dreta `.Toc` es plega automàticament i queda reduïda a una sola columna
- `.DocGrid.NoSide`：disposició de dues columnes quan no hi ha navegació a l'esquerra
- `.DocGrid.NoToc`: quan no hi ha índex a la dreta, s'allibera la columna dreta i es permet que la zona principal aprofiteï l'amplada restant (compatible amb `.WideSide` i `.NoSide`)
- `.DocGrid.WideSide`: eixampla la columna esquerra (`--w-side-wide`, adequada per a índexs de targetes cronològiques); per sota dels `860px`, es redueix a una sola columna
- `.Col2`：contenidor de dues columnes de la mateixa amplada (d'ús combinat amb les subcolumnes `.Col`); per sota de `900px`, es redueix a una sola columna
