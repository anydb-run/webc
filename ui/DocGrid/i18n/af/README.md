# Reaktiewe dokument- en bladsy-uitlyningsraamwerk

'n suiwer stylgebaseerde reaktiewe roostersisteem wat `Lg`-uitlegtokens hergebruik om 'n `.PageW`-maksimumbreedte-uitlyningskader, 'n driedelige dokumentindeling (`.DocGrid`) en 'n tweedelige demonstrasieindeling (`.Col2`) te verskaf.

## Gebruikvoorbeelde

```js
import './ui/DocGrid/_.js'

const main = $div('PageW'),
  grid = $div('DocGrid WideSide')
```

## Beskrywing van stylklasse

- `.PageW`：Hergebruik `--w-max` (standaard `1360px`) en `--pad-x`, en hou dit links en regs presies op dieselfde pixelvlak as `.Nav` (sybalkinhoud en dergelike benodig nie langer negatiewe marge-kompensasie nie)
- `.DocGrid`: die drie kolomme vul `.PageW` volledig (`--w-side` + `minmax(0, 1fr)` + `--w-toc`); op smal skerms word die regterkantse `.Toc` outomaties ingeklap en tot 'n enkele kolom saamgetrek
- `.DocGrid.NoSide`: Twee-kolom-lay-out sonder linker navigasiebalk
- `.DocGrid.NoToc`: sonder 'n regterkantse inhoudsopgawe word die regterkolom beskikbaar gestel sodat die hoofinhoudsarea die oorblywende breedte kan benut (kan met `.WideSide` en `.NoSide` gekombineer word)
- `.DocGrid.WideSide`: breid die linkerkolom uit (`--w-side-wide`, geskik vir 'n tydlynkaart-inhoudsopgawe); onder `860px` word dit tot 'n enkele kolom saamgetrek
- `.Col2`: Twee-kolom-container met gelyke breedtes (gebruik saam met `.Col`-subkolomme); ingetrek na 'n enkele kolom onder `900px`
