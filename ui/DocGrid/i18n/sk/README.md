# Reaktívna kostra rozloženia s dorovnaním dokumentácie a stránky

Čisto štýlový reaktívny mriežkový systém, ktorý opätovne využíva layoutové tokeny `Lg` a poskytuje rámec `.PageW` s maximálnou šírkou a dorovnaním, ako aj špecifikácie rozloženia pre trojstĺpcovú dokumentáciu (`.DocGrid`) a dvojstĺpcovú ukážku (`.Col2`).

## Príklad použitia

```js
import './ui/DocGrid/_.js'

const main = $div('PageW'),
  grid = $div('DocGrid WideSide')
```

## Popis štýlových tried

- `.PageW`：opätovne využíva `--w-max` (predvolene `1360px`) a `--pad-x` a zachováva pixelovo presné zarovnanie s `.Nav` vľavo i vpravo (vedľajšie panely a podobný obsah už nevyžadujú kompenzáciu pomocou záporných medzier)
- `.DocGrid`: tri stĺpce naplno využívajú šírku `.PageW` (`--w-side` + `minmax(0, 1fr)` + `--w-toc`); na úzkych obrazovkách sa pravý panel `.Toc` automaticky zbalí a rozloženie sa zmení na jedностĺpcové
- `.DocGrid.NoSide`: Dvojstĺpcové rozloženie bez ľavého navigačného panela
- `.DocGrid.NoToc`: bez pravého obsahu sa pravý stĺpec uvoľní, takže hlavná textová oblasť môže využiť zvyšnú šírku (možno kombinovať s `.WideSide` a `.NoSide`)
- `.DocGrid.WideSide`: rozširuje ľavý stĺpec (pomocou `--w-side-wide`, vhodné pre obsah s kartami časovej osi); pod `860px` sa zmení na jedностĺpcové rozloženie
- `.Col2`: Dvojstĺpcový kontajner s rovnakou šírkou stĺpcov (používa sa spolu s podstĺpcami `.Col`). Pod šírkou `900px` prejde do jedného stĺpca
