# Reaktivní kostra rozložení dokumentace a zarovnání stránky

Čistě stylový reaktivní gridový systém, který znovu využívá layoutové tokeny `Lg` a definuje specifikace rozložení pro obrys maximální šířky `.PageW`, třísloupcovou dokumentaci (`.DocGrid`) i dvousloupcové ukázky (`.Col2`).

## Příklady použití

```js
import './ui/DocGrid/_.js'

const main = $div('PageW'),
  grid = $div('DocGrid WideSide')
```

## Popis stylových tříd

- `.PageW`：Používá `--w-max` (výchozí `1360px`) a `--pad-x` a zajišťuje pixelově přesné zarovnání s `.Nav` doleva a doprava (pro boční panel a podobné prvky již není potřeba kompenzace pomocí záporného marginu).
- `.DocGrid`: tři sloupce naplno vyplňují `.PageW` (`--w-side` + `minmax(0, 1fr)` + `--w-toc`); na úzkých obrazovkách se pravý sloupec `.Toc` automaticky sbalí a rozložení se převede na jediný sloupec
- `.DocGrid.NoSide`: Dvousloupcový layout bez levé navigace
- `.DocGrid.NoToc`: bez pravého obsahu se uvolní pravý sloupec, takže hlavní textová oblast může využít zbývající šířku (lze kombinovat s `.WideSide` a `.NoSide`)
- `.DocGrid.WideSide`: rozšíří levý sloupec (`--w-side-wide`, vhodné pro obsah s kartami časové osy); pod `860px` se rozložení sbalí do jednoho sloupce
- `.Col2`: Kontejner pro dva stejně široké sloupce (používá se s podsloupci `.Col`); pod `900px` se sbalí do jednoho sloupce
