# Hele koodi kuvamise konteiner ja üheklõpsuline kopeerimine

Hele tooniga, kergelt gradientse klaasistilist koodiblokid ja üheridade käsureakastid, integreeritud `Copy` ikooniga kopeerimisnupp.

## Kasutusnäide

```js
const [setText, unmount] = Code(host, 'bun x @webc.site/cli add Copy', 'sh', true)
```

## Parameetrid ja tagastusväärtused

- `dom`: perenoodi, kuhu küljendada
- `textGet`: koodi string või stringi tagastav funktsioon `() => string`
- `lang`: valikuline keeletunnus
- `inline`: kas aktiveerida üherida kompaktne käsurearežiim, vaikimisi `false`
- Tagastab `[setText, unmount]`: sisu uuendamise funktsioon ja küljenemise ning puhastamise funktsioon
