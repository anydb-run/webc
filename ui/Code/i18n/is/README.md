# Grætt kóðasýningarumhverfi og eitt smelli til að afrita

Grætt kóðablokk og einnar línu skipulítil með vægum litabreytingum og glerkenndri yfirbyggingu, með innbyggðum `Copy`-táknhnappi til að afrita.

## Lykilatriði við inntengingu

Þegar aðeins ein textalína er sýnd skal nota `Code(dom, text)`. Málskilyrði og innlínusmiði má sleppa. Þegar efniviður skipunar breytist skal kalla `setText(next)` beint; afritunartakki les þá uppfærða efnivið. Þegar kóðablokk er fjarlægð skal kalla `unmount()` til að hreinsa afritunarvirkni einnig.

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
- Þegar kóðahnútur er fyrir hendi skal nota nafngreint útflutning `codeCopy(root, code)` til að bæta afritunartakka við í innihaldsgeir. Með því að kalla hreinsunarfallið sem er skilað má fjarlægja takkann án þess að eyða upprunalega kóðanum.
