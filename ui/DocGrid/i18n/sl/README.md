# Odzivni ogrodje za dokumente in poravnana postavitev strani

Čisto slogovni odzivni mrežni sistem, ki ponovno uporablja postavitvene žetone `Lg` ter zagotavlja pravila za največjo poravnano okvirno širino `.PageW`, tristopenjske dokumente (`.DocGrid`) in dvostopenjske predstavitve (`.Col2`).

## Primer uporabe

```js
import './ui/DocGrid/_.js'

const main = $div('PageW'),
  grid = $div('DocGrid WideSide')
```

## Opis slogovnih razredov

- `.PageW`：ponovno uporabi `--w-max` (privzeto `1360px`) in `--pad-x` ter ohrani levo-desno pikselsko poravnavo z `.Nav` (za stransko vrstico in podobne elemente ni več potrebna kompenzacija z negativnim razmikom)
- `.DocGrid`: tri stebri zapolnijo `.PageW` (`--w-side` + `minmax(0, 1fr)` + `--w-toc`), na ozkih zaslonih se desni `.Toc` samodejno zloži in zloži v en stolpec
- `.DocGrid.NoSide`: postavitev z dvema stolpcema brez leve navigacije
- `.DocGrid.NoToc`: brez desnega kazala se sprosti desni stolpec, tako da lahko glavno besedilo izkoristi preostalo širino (podpira kombinacije z `.WideSide` in `.NoSide`)
- `.DocGrid.WideSide`: razširi levi stolpec (`--w-side-wide`, primeren za kazalo s karticami časovnice), pod `860px` se zloži v en stolpec
- `.Col2`: vsebnik z dvema enako širokima stolpcema (uporablja se s podstolpcema `.Col`), pod `900px` pa se zloži v en stolpec
