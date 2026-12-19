# Arddullau Badg Cyfrif a Phili Cyflwr

Badge pill mini gwydr arddullig yn unig (`.Badge`), yn rhannu wyneb gwydr (`--bg-ctl`), ffiniau gwallt a chysgodion meddal â `.BtnC`/`.BtnP`, gyda fformatio rhifau cyfartal fel diofyn, ac yn cynnwys amrywiadau semantig arferol, prif-liw, llwyddiant a rhybudd.

## Pwyntiau allweddol cysylltu

Ar ôl mewnforio'r arddull, ychwanegwch `Badge` at y nod cyfrif. Wrth ddiweddaru'r nifer, newidiwch y testun yn uniongyrchol; wrth newid y cyflwr, disodlwch y dosbarthiadau fel `Ok` a `Err`, heb angen cychwyn na thanygrifio. Pan fyddwch yn defnyddio lliwiau i fynegi cyflwr, cadwch y disgrifiad testunol ar yr un pryd.

## Enghreifftiau Defnydd

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Eglurhad Dosbarthi Arddull

- `.Badge`: pill gyfrif gwydr sylfaenol (uchder `20px`), yn galluogi rhifau cyfartal drwy `tabular-nums`
- `.Badge.Main`: label testun â thraedliw prif-liw
- `.Badge.Ok`: label testun â thraedliw gwyrdd
- `.Badge.Err`: label testun â thraedliw coch
