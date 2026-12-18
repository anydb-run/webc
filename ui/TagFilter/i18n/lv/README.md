# Nolaižamā izvēlne kāršu filtrēšanai pēc tagiem

Hydratējiet servera tieši renderēto `.TagFilter` nolaižamo izvēlni (DOM struktūru no `ui/Select`) par interaktīvu `Select`; pēc taga izvēles slēpiet scope ietvaros neatbilstošos `.TlCard` elementus un `.TlYear` elementus, kuros nav redzamu kāršu.

## Lietošanas piemērs

```js
// Lappusē tieši renderētajā vai klonētajā scope atrodas .TagFilter un .TlCard[data-tag]
const un = tagFilter(scope)
```

## Konvencijas

- Izvēles opciju mezgliem ir klase `.Opt[data-val]`; tukšs `data-val` nozīmē visu. `.OptTxt` norāda taga nosaukumu, bet opcionālais `.OptMeta` — ierakstu skaitu.
- Kārtēm ir klase `.TlCard[data-tag]`, kuras vērtība ir ar atstarpēm atdalīti tagu slugi.
- Atgriež atinstalēšanas funkciju; klonētajam izvilknes saturam funkciju var izsaukt atkārtoti, un katrai kopijai filtrēšana notiek neatkarīgi.
