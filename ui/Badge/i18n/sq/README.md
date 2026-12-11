# Stili i shenjave të numërimit dhe i kapsulave të statusit

Shenjë kapsulë minimalistë me stil të pastër (`.Badge`), me numra në gjerësi të barabartë si parazgjedhje; përfshin variante semantike standarde, kryesore, të suksesit dhe paralajmërimi.

## Shembuj përdorimi

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Shpjegimi i klasave të stilit

- `.Badge`: Kapsulë bazë gri me kënde të rrumbullakosura për numërim, me numra në gjerësi të barabartë falë `tabular-nums`
- `.Badge.Main`: Etiketë e lehtë blu për statusin kryesor
- `.Badge.Ok`: Etiketë e lehtë e gjelbër për status pozitiv
- `.Badge.Err`: Etiketë e lehtë e kuqe për paralajmërim
