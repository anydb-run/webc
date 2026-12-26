# Ceangal dhá-threallach idir stóráil áitiúil agus staid an leathanaigh

Sa bhrabhsálaí, ceanglaítear sreanga de réir ainm an eochair. Athúsáidtear [store](https://webc.site/zh/ui/store) chun localStorage a léamh agus a scríobh, [rx](https://webc.site/zh/ui/rx) chun samhlacha ar an leathanach céanna a shioncronú, agus [dom](https://webc.site/zh/ui/dom) chun éisteacht le storage a roinnt thar leabharlainne.

```js
const [save, unbind] = storeBind('draft:title', (value) => {
  input.value = value
})
const off = $on(input, 'input', () => save(input.value))
const unmount = $un([unbind, off])
```

- Glacann `storeBind(key, apply)` le hainm eochrach neamhfholamh agus feidhm nuashonraithe. Nuair a cheanglaítear den chéad uair, glactar le `apply(value)` láithreach. Mura bhfuil taifead ann nó mura bhfuil stóráil ar fáil, cuirtear sreang fholamh isteach.
- Scríobhann `save(value)` an sreang agus cuireann sé na ceangaltachtaí eile den ainm céanna ar eolas, gan a scríobh ar ais chuig an bhfoinse. Ní chuirtear ar eolas i gcás luachanna atá arís. Nuair a athraítear nó a ghlanann taifead thar leabharlainne, léitear an eochair arís.
- Úsáidtear ainmneacha eochrach éagsúla do réimsí éagsúla. Fiú nuair nach bhfuil stóráil ar fáil, is féidir na samhlacha atá ceangailte ar an leathanach reatha a shioncronú.
- Dícheanglaíonn `unbind()` an ceangal agus múchann an feidhm scríbhneoireachta a d'fhilleadh an t-urú seo. Is féidir í a ghairm go minic.
