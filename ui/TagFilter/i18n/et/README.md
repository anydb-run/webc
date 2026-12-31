# Kaartide siltide järgi filtreerimiseks mõeldud rippmenüü

Hüdreeri serverist otse väljastatud `.TagFilter` rippmenüü (`ui/Select` DOM-i struktuur) interaktiivseks `Select`iks; sildi valimisel peida skoopis sobimatud `.TlCard` elemendid ning `.TlYear` elemendid, millel pole nähtavaid kaarte.

## Ühenduse võtmepunktid

Edasta `tagFilter(scope)`-ile juursõlm, mis sisaldab nii filtririba kui ka ajajoone kaarte. Filtreerimine mõjutab ainult seda konteinerit. Põhiveerg ja sahtel seotakse kumbki üks kord ning hävitamisel kutsutakse eraldi välja nende vastavad puhastusfunktsioonid. Valikulise teise parameetriga saab määrata algselt valitud sildi väärtuse; kui see ära jätta, on valitud kõik.

## Kasutusnäide

```js
// Leheküljelt otse väljastatud või kloonitud skoop sisaldab .TagFilter-i ja .TlCard[data-tag] elemente
const un = tagFilter(scope)
```

## Kokkulepped

- Valiku sõlmed on `.Opt[data-val]`; tühja `data-val` tähendab kõiki; `.OptTxt` on sildi nimi, valikuline `.OptMeta` näitab artiklite arvu
- Kaardid `.TlCard[data-tag]` kasutavad tühikutega eraldatud sildisluge
- Tagastab desinstallimise funktsiooni; kloonitud sahtli sisu puhul saab funktsiooni uuesti kutsuda, igaüks filtreerib iseseisvalt
