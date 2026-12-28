# Arddullau Badg Cyfrif a Phili Cyflwr

Ail gwydr hanner drylwyn micro arddull-pur (`.Badge`), yn cyfuno cefndir lliw gwan, strwin dethryn a pherch uchaf bach, yn defnyddio gosod rhifau monosgyfil `11px` yn ddiof, gyda phum amrywiaeth semantig mewnol: safonol, lliw prif, llwyddiant, rhybudd ac gwall.

## Pwyntiau allweddol cysylltu

Ar ôl mewnforio'r arddull, ychwanegwch `Badge` at y nod cyfrif. Wrth ddiweddaru'r nifer, newidiwch y testun yn uniongyrchol; wrth newid y cyflwr, disodlwch y dosbarthiadau fel `Ok` a `Err`, heb angen cychwyn na thanygrifio. Pan fyddwch yn defnyddio lliwiau i fynegi cyflwr, cadwch y disgrifiad testunol ar yr un pryd.

## Enghreifftiau Defnydd

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Eglurhad Dosbarthi Arddull

- `.Badge`: pil gwydr cyfrif sylfaenol (uchder `20px`, maint ffont `11px`), yn galluogi rhifau monosgyfil `tabular-nums`
- `.Badge.Main`: label gyda chefn a strwin lliw prif gwan
- `.Badge.Ok`: label gyda chefn a strwin gwyrdd gwan
- `.Badge.Warn`: label gyda chefn a strwin amber gwan
- `.Badge.Err`: label gyda chefn a strwin coch gwan
