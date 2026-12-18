# Kaartide siltide järgi filtreerimiseks mõeldud rippmenüü

Hüdreeri serverist otse väljastatud `.TagFilter` rippmenüü (`ui/Select` DOM-i struktuur) interaktiivseks `Select`iks; sildi valimisel peida skoopis sobimatud `.TlCard` elemendid ning `.TlYear` elemendid, millel pole nähtavaid kaarte.

## Kasutusnäide

```js
// Leheküljelt otse väljastatud või kloonitud skoop sisaldab .TagFilter-i ja .TlCard[data-tag] elemente
const un = tagFilter(scope)
```

## Kokkulepped

- Valiku sõlmed on `.Opt[data-val]`; tühja `data-val` tähendab kõiki; `.OptTxt` on sildi nimi, valikuline `.OptMeta` näitab artiklite arvu
- Kaardid `.TlCard[data-tag]` kasutavad tühikutega eraldatud sildisluge
- Tagastab desinstallimise funktsiooni; kloonitud sahtli sisu puhul saab funktsiooni uuesti kutsuda, igaüks filtreerib iseseisvalt
