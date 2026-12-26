# Tweerichtingskoppeling tussen lokale opslag en paginastatus

Koppel in de browser een string via sleutelnaam. Hergebruik [store](https://webc.site/zh/ui/store) om localStorage te lezen en te schrijven, [rx](https://webc.site/zh/ui/rx) om instanties op dezelfde pagina te synchroniseren, en [dom](https://webc.site/zh/ui/dom) om storage-luisteraars over tabbladen te delen.

```js
const [save, unbind] = storeBind('draft:title', (value) => {
  input.value = value
})
const off = $on(input, 'input', () => save(input.value))
const unmount = $un([unbind, off])
```

- `storeBind(key, apply)` neemt een niet-lege sleutelnaam en een updatefunctie aan. Bij de eerste koppeling wordt `apply(value)` onmiddellijk aangeroepen. Bij ontbreken van een record of niet-beschikbare opslag wordt een lege string doorgegeven.
- `save(value)` schrijft de string en informeert andere koppelingen met dezelfde naam, zonder terug te schrijven naar de initiator. Dubbele waarden worden niet doorgegeven. Bij wijziging of wissen van records in andere tabbladen wordt de sleutel opnieuw gelezen.
- Gebruik voor verschillende velden verschillende sleutelnamen. Zelfs bij niet-beschikbare opslag kunnen gemounte instanties op de huidige pagina nog worden gesynchroniseerd.
- `unbind()` verbreekt de koppeling en deactiveert de teruggestuurde schrijffunctie. Kan herhaaldelijk worden aangeroepen.
