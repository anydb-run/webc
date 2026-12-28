# Stili i shenjave të numërimit dhe i kapsulave të statusit

Shenjë hapllake mikroskopike gjysmëtransparente me stil të pastër xhami (`.Badge`), e kombinuar me sfond të zbehur ngjyrash, kufizim të hollë dhe refleks të lehtë në krye; domosdoshmërisht përdor tipografi me shifra tabelore në `11px`, me të integruar pesë variante semantike: standarde, kryesore, sukses, paralajmërim dhe gabim.

## Pika kryesore të integrimi

Pasi të importoni stilet, thjesht shtoni `Badge` te nyja e numërimit. Kur përditësoni sasinë, ndryshoni tekstin drejtpërdrejt; kur ndërroni gjendjen, zëvendësoni klasat si `Ok`, `Err` etj., pa nevojë për inicializim ose abonim. Kur përdorni ngjyrat për të shprehur gjendjen, ruani njëkohësisht shpjegimin me tekst.

## Shembuj përdorimi

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Shpjegimi i klasave të stilit

- `.Badge`: hapllake bazë xhami për numërim (lartësi `20px`, madhësi shkruaji `11px`), me aktivizim të shifrave tabelore `tabular-nums`
- `.Badge.Main`: etiketë me sfond të zbehur dhe kufizim ngjyre kryesore
- `.Badge.Ok`: etiketë me sfond të zbehur dhe kufizim ngjyre jeshile
- `.Badge.Warn`: etiketë me sfond të zbehur dhe kufizim ngjyre amber
- `.Badge.Err`: etiketë me sfond të zbehur dhe kufizim ngjyre e kuqe
