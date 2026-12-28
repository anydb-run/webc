# Dewislen isgogi ar gyfer hidlo cardiau yn ôl tag

Hydratwch y dewislen `.TagFilter` a gynhyrchir gan y gwasanaeth (strwythur DOM `ui/Select`) yn `Select` rhyngweithiol; ar ôl dewis tag, cuddiwch y `.TlCard` nad ydynt yn cyfateb o fewn y scope a'r `.TlYear` heb gardiau gweladwy.

## Pwyntiau allweddol integreiddio

Rhowch y nod gwraidd sy'n cynnwys y bar hidlo a'r cerdyn llinell amser ar yr un pryd i `tagFilter(scope)`. Dim ond y cynhwysydd hwnnw y mae'r hidlo yn effeithio arno. Mae'r prif far a'r drôr yn cael eu clymu unwaith yr un, a phan gânt eu dinistrio, gelwir eu ffwythiannau glanhau priodol. Gellir defnyddio'r ail baramedr dewisol i bennu gwerth y tag a ddewiswyd yn gychwynnol; os hepgorir ef, dewisir pob un.

## Enghraifft o ddefnydd

```js
// Mae'r scope a gynhyrchir yn uniongyrchol ar y dudalen neu a glonwyd yn cynnwys .TagFilter a .TlCard[data-tag]
const un = tagFilter(scope)
```

## Confensiynau

- Nodau dewis `.Opt[data-val]`, mae `data-val` gwag yn golygu 'pob un'; `.OptTxt` yw enw'r tag, ac `.OptMeta` (dewisol) yw nifer yr erthyglau
- Mae'r cardiau `.TlCard[data-tag]` yn cynnwys slugiau tagiau wedi'u gwahanu gan agweddau
- Dychwela ffwythiant dadgysylltu; gellir ei alw eto ar gynnwys y ddres a glonwyd, pob un yn hidlu'n annibynnol
