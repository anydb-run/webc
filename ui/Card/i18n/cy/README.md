# Cerdiau a rhestrau gwydr matte di-dor

Cerdiau cysylltiadau/gweithrediadau â phriodwedd gwydr hanner tryloyw a rhestr grid addasol; pan fydd y llygoden dros y rhain, mae saeth denau yn ymddangos ar y dde ac maent yn cefnogi goleuo cyflwr gweithredol.

## Pwyntiau allweddol cysylltu

Galwch `Card(dom)` i'w osod. Pan ddefnyddir `init(item_li, index?)` i ddangos dolenni arferol, mae'r porwr yn trin y llywio. Ar dderbyniad `onPick(item, index)`, mae clicio'n newid y ddewisyn yn gyntaf, yna'n pasio'r cofnod gwreiddiol a'r dindis i'r galwad ôl, i'r cymhwysiad drin y llywio. Defnyddiwch `setActive(-1)` i glirio'r arwyddo, a galwch `unmount()` wrth adael y dudalen.

## Enghraifft o ddefnydd

```js
const [init, setActive, unmount] = Card(host, openCard)
init([['Copy', 'Cydran copïo â un clic', '/Copy']], 0)
```

## Paramedrau ac allforion

- Mae `Card(dom, onPick?)` yn dychwelyd `[init, setActive, unmount]`. Mae pob cofnod yn fformat `[name, brief, href?]`. Pan fydd `init` yn hepgor y dindis, mae'n cadw'r safle dewis sy'n dal yn ddilys.
- Allforio enwedig `cardOne(dom, name, brief, href, onTap)`: mae'n gosod cerdyn sengl ac yn dychwelyd `unmount()`
- `.Card > .Name` yn defnyddio fflex llorweddol a chaniatáu rhewi, er dangos labeli statws ochr yn ochr wrth y teitl yn haws
- `.Card.Draft`: amryliad statws drafyn, yn defnyddio ffinyn tenau darnog ambr a chysgrin gwyddonol cynnes, er gwahaniaethu eitemau heb eu cyhoeddi yn y modd datblygu
