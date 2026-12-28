# Reaktiewe dokument- en bladsy-uitlyningsraamwerk

'n suiwer stylgebaseerde reaktiewe roostersisteem wat `Lg`-uitlegtokens hergebruik om 'n `.PageW`-maksimumbreedte-uitlyningskader, 'n driedelige dokumentindeling (`.DocGrid`) en 'n tweedelige demonstrasieindeling (`.Col2`) te verskaf.

## Toegangspunte

Voer die styl by die bladsy se toegangspunt in en plaas die bestaande nodusse in die volgorde van linkerpaneel, hoofinhoud en inhoudsopgawe. Indien daar geen inhoudsopgawe is nie, voeg `NoToc` by die houer; indien daar geen sypaneel is nie, voeg `NoSide` by. Oorskakeling tussen breekpunte word deur CSS hanteer; die bladsy hoef nie 'n venstergrootte-luisterder te registreer nie.

## Gebruikvoorbeelde

```js
import './ui/DocGrid/_.js'

const main = $div('PageW'),
  grid = $div('DocGrid WideSide')
```

## Beskrywing van stylklasse

- `.PageW`：Hergebruik `--w-max` (standaard `1360px`) en `--pad-x`, en hou dit links en regs presies op dieselfde pixelvlak as `.Nav` (sybalkinhoud en dergelike benodig nie langer negatiewe marge-kompensasie nie)
- `.DocGrid` laat die hoofinhoud die oorblywende breedte tussen die twee sypanele beslaan. Die sypaneel se maksimum breedte is `236px` en die inhoudsopgawe s'n `216px`; hulle word onderskeidelik tot `34%` en `24%` van die houer se breedte beperk. Wanneer die skermwydte nie `1100px` oorskry nie, word die regter-`.Toc` versteek; wanneer dit nie `760px` oorskry nie, word die uitleg tot 'n enkele kolom ingeklap.
- `.DocGrid.NoSide`: Twee-kolom-lay-out sonder linker navigasiebalk
- `.DocGrid.NoToc`: sonder 'n regterkantse inhoudsopgawe word die regterkolom beskikbaar gestel sodat die hoofinhoudsarea die oorblywende breedte kan benut (kan met `.WideSide` en `.NoSide` gekombineer word)
- `.DocGrid.WideSide` verhoog die sypaneel se maksimum breedte tot `252px`, wat geskik is vir tydlynkaarte. Wanneer die skermwydte nie `1180px` oorskry nie, word die inhoudsopgawe versteek; wanneer dit nie `860px` oorskry nie, word die uitleg tot 'n enkele kolom ingeklap.
- `.Col2` gebruik Flex om twee `.Col`-onderkolomme ewe breed te maak. Wanneer die skermwydte nie `900px` oorskry nie, word die twee kolomme bo-oor mekaar gerangskik.
