# Reaktívna kostra rozloženia s dorovnaním dokumentácie a stránky

Čisto štýlový reaktívny mriežkový systém, ktorý opätovne využíva layoutové tokeny `Lg` a poskytuje rámec `.PageW` s maximálnou šírkou a dorovnaním, ako aj špecifikácie rozloženia pre trojstĺpcovú dokumentáciu (`.DocGrid`) a dvojstĺpcovú ukážku (`.Col2`).

## Kľúčové body integrácie

Na vstupnej stránke importujte štýly a vložte existujúce uzly v poradí ľavý bočný panel, hlavný obsah a obsah. Ak chýba obsah, pridajte kontajneru `NoToc`; ak chýba bočný panel, pridajte `NoSide`. Prepínanie medzi rozloženiami zabezpečuje CSS, stránka teda nemusí registrovať odpočúvanie rozmerov okna.

## Príklad použitia

```js
import './ui/DocGrid/_.js'

const main = $div('PageW'),
  grid = $div('DocGrid WideSide')
```

## Popis štýlových tried

- `.PageW`：opätovne využíva `--w-max` (predvolene `1360px`) a `--pad-x` a zachováva pixelovo presné zarovnanie s `.Nav` vľavo i vpravo (vedľajšie panely a podobný obsah už nevyžadujú kompenzáciu pomocou záporných medzier)
- `.DocGrid` zabezpečí, že hlavný obsah zaberie zvyšnú šírku medzi oboma bočnými panelmi. Maximálna šírka bočného panela je `236px`, maximálna šírka obsahu `216px`, pričom ich šírka je obmedzená na `34%`, respektíve `24%` šírky kontajnera. Ak šírka zobrazeného priestoru nepresahuje `1100px`, pravý `.Toc` sa skryje; ak nepresahuje `760px`, rozloženie sa zbalí do jedného stĺpca.
- `.DocGrid.NoSide`: Dvojstĺpcové rozloženie bez ľavého navigačného panela
- `.DocGrid.NoToc`: bez pravého obsahu sa pravý stĺpec uvoľní, takže hlavná textová oblasť môže využiť zvyšnú šírku (možno kombinovať s `.WideSide` a `.NoSide`)
- `.DocGrid.WideSide` zvyšuje maximálnu šírku bočného panela na `252px`, čo je vhodné pre časové karty. Ak šírka zobrazeného priestoru nepresahuje `1180px`, obsah sa skryje; ak nepresahuje `860px`, rozloženie sa zbalí do jedného stĺpca.
- `.Col2` pomocou flexu nastaví dve podkolóny `.Col` na rovnakú šírku. Ak šírka zobrazeného priestoru nepresahuje `900px`, oba stĺpce sa usporiadajú nad sebou.
