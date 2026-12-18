# Cynhwysydd arddangos cod golau a chopïo â un clic

Blociau cod a fframiau gorchymwysiadau un llinell â gwead gwydr a graddiant ysgafn, gyda phwysau `Copy` gopïo â eicon wedi'u fewnosod.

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
