# Cynhwysydd arddangos cod golau a chopïo â un clic

Blociau cod a fframiau gorchymwysiadau un llinell â gwead gwydr a graddiant ysgafn, gyda phwysau `Copy` gopïo â eicon wedi'u fewnosod.

## Pwyntiau allweddol cysylltu

Pan fydd dim ond un darn o destun i'w ddangos, defnyddiwch `Code(dom, text)`. Gellir hepgor nodiadau iaith a phatrymau mewn-llinell. Pan fydd y gorchymyn yn newid, galwch `setText(next)` yn uniongyrchol; bydd y botwm copïo'n darllen y cynnwys wedi'i ddiweddaru. Pan fyddwch yn tynnu'r bloc cod, galwch `unmount()` i lanhau'r rhyngweithio copïo hefyd.

## Enghreifftiau o ddefnydd

```js
const [setText, unmount] = Code(host, 'bun x @webc.site/cli add Copy', 'sh', true)
```

## Paramedrau a gwerthoedd dychwelyddol

- `dom`: nod hos i'w osod arno
- `text`: ychyd o destun cod cychwynnol, a ddiweddarir yn lleol nes ymlaen trwy `setText(text)`
- `lang`: dynodwr iaith ddewisol
- `inline`: a yw modd gorchymwysiadau un llinell cydlyn ar goll, os yn gwreiddiol `false`
- Dychwelydd `[setText, unmount]`: ffwythiant diweddaru cynnwys a ffwythiant glanhau dadosoddi
- Pan fydd nod cod eisoes yn bodoli, defnyddiwch allforio enwedig `codeCopy(root, code)` i ychwanegu botwm copïo at y cynhwysydd. Gall y ffwythiant glanhau a ddychwelir gan y galw dynnu'r botwm ac adael y cod gwreiddiol yn ddigyfnewid.
