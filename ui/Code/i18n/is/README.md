# Grætt kóðasýningarumhverfi og eitt smelli til að afrita

Grætt kóðablokk og einnar línu skipulítil með vægum litabreytingum og glerkenndri yfirbyggingu, með innbyggðum `Copy`-táknhnappi til að afrita.

## Notkunardæmi

```js
const [setText, unmount] = Code(host, 'bun x @webc.site/cli add Copy', 'sh', true)
```

## Stikar og skilaröð

- `dom`: gesthnútur sem kóðinn er festur við
- `text`：Upphaflegur kóðastrengur, sem síðan er uppfærður á staðnum með `setText(text)`
- `lang`: valfrjálegt tungumálsauðkenni
- `inline`: hvort einnar línu þjappað skipulag sé virkt, sjálfgefið `false`
- Skilar `[setText, unmount]`: fall til að uppfæra efni og fall til að fjarlægja og hreinsa upp
