# Indlæsningsanimation i ren CSS

Det er tilstrækkeligt at importere `Load` alene for at vise en ringformet indlæsningsanimation. Hvis `Lg` allerede er importeret på siden, overtages dens farveskema og glasbaggrund. Man kan også bruge `--c-load` til at indstille ringens farve. Komponenten tilpasser sig automatisk systemindstillinger for reducerede dynamiske effekter, uden JS-køretidseksport.

## Integrationspunkter

Placer `Load`-noden i det område, der afventer indlæsning. Når anmodningen startes, sættes beholderens `aria-busy`. Når den er afsluttet, fjernes indikatoren, og tilstanden genoprettes. Brug `Load Sm` inde i knappen og sæt samtidig den indbyggede `disabled`-egenskab. Det er den kaldende part, der styrer, hvornår knappen genaktiveres.

## Brugseksempel

```js
import './ui/Load/_.js'

const box = $div('LoadBox')
$add(box, $span('Load'))
```

## Beskrivelse af stilklasser

- `.Load`: Ringformet indlæsningsindikator på `24x24px` som standard
- `.Load.Sm`: Kompakt indikator på `16x16px` til inline-brug eller knapper
- `.Load.Big`: Iøjnefaldende indlæsningsindikator på `36x36px`
- `.LoadBox` viser indlæsningsanimationen centreret i indholdsområdet. Standardminimumshøjden er `120px`.
- `.LoadBox.LoadFloat` viser indlæsningsanimationen midt i viewporten. Den er velegnet til den fase, hvor popup-koden endnu ikke er downloadet, og der ikke findes en popup-beholder på siden. Den blokerer ikke for klik.
