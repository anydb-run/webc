# Stili i shenjave të numërimit dhe i kapsulave të statusit

Shenjë mikroskopike qelqi me formë pilule, vetëm me stil (`.Badge`), e cila ndan me `.BtnC`/`.BtnP` sipërfaqen e qelqit (`--bg-ctl`), kornizën e hollë si flok dhe hijen e butë; si parazgjedhje përdor shifra me gjerësi të barabartë dhe përfshin variante semantike të integruara: standarde, kryesore, suksesi dhe paralajmërimi.

## Shembuj përdorimi

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Shpjegimi i klasave të stilit

- `.Badge`: Shenjë qelqi bazë me numërues (e lartë `20px`), aktivizon shifra me gjerësi të barabartë me `tabular-nums`
- `.Badge.Main`: Etiketë me tekst me kornizë në ngjyrën kryesore
- `.Badge.Ok`: Etiketë me tekst me kornizë të gjelbër
- `.Badge.Err`: Etiketë me tekst me kornizë të kuqe
