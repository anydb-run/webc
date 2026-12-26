# Esquelet de disposició responsiva per a documentació i alineació de pàgines

Sistema de graella responsiu basat únicament en estils que reutilitza els tokens de disposició `Lg` per oferir el marc d'alineació amb amplada màxima `.PageW`, així com les normes de distribució per a documentació de tres columnes (`.DocGrid`) i demostracions de dues columnes (`.Col2`).

## Punts claus d'integració

Importeu els estils a l'entrada de la pàgina i introduïu els nodes existents en l'ordre de barra lateral esquerra, cos principal i índex. Si no hi ha índex, afegiu `NoToc` al contenidor; si no hi ha barra lateral, afegiu `NoSide`. El canvi de punts de ruptura el gestiona el CSS; la pàgina no necessita registrar cap escolta de la mida de la finestra.

## Exemples d'ús

```js
import './ui/DocGrid/_.js'

const main = $div('PageW'),
  grid = $div('DocGrid WideSide')
```

## Descripció de les classes d'estil

- `.PageW`：reutilitza `--w-max` (per defecte, `1360px`) i `--pad-x`, i manté l'alineació a nivell de píxel amb `.Nav` (el contingut com la barra lateral ja no necessita compensació mitjançant marges negatius)
- `.DocGrid` fa que el cos principal ocupi l'amplada restant entre les dues barres laterals. La barra lateral té una amplada màxima de `236px` i l'índex, de `216px`; a més, cadascuna queda limitada al `34%` i al `24%` de l'amplada del contenidor, respectivament. Quan l'amplada de la finestra no superi els `1100px`, s'amaga la `.Toc` dreta; quan no superi els `760px`, es redueix a una sola columna.
- `.DocGrid.NoSide`：disposició de dues columnes quan no hi ha navegació a l'esquerra
- `.DocGrid.NoToc`: quan no hi ha índex a la dreta, s'allibera la columna dreta i es permet que la zona principal aprofiteï l'amplada restant (compatible amb `.WideSide` i `.NoSide`)
- `.DocGrid.WideSide` augmenta l'amplada màxima de la barra lateral fins als `252px`, cosa que resulta adequada per a targetes de línia temporal. Quan l'amplada de la finestra no superi els `1180px`, s'amaga l'índex; quan no superi els `860px`, es redueix a una sola columna.
- `.Col2` utilitza Flex perquè les dues subcolumnes `.Col` tinguin la mateixa amplada. Quan l'amplada de la finestra no superi els `900px`, les dues columnes s'alineen verticalment.
