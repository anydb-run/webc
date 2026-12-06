# Roghnóir íseal-tarraingthe nádúrtha éadrom

Comhpháirt íseal-tarraingthe éadrom a úsáideann `select` nádúrtha trédhearcach le lipéad gloine neodrach os a chionn, ag coimeád an eispéireas pop suas nádúrtha ar deisce agus ar ghluaisfhón araon.

## Sampla úsáide

```js
const [setVal, getVal, unmount] = Select(
  host,
  ['bun', 'npx', 'deno'],
  'bun',
  (val) => console.log(val)
)
```

## Paraiméid agus luachanna ar ais

- `dom`: an nóid óstach le ceangal
- `opt_li`: liosta roghanna; tacaíonn sí le aile shreinge nó le aile dhá-thoiseach `[value, label]`
- `val`: an luach roghnaithe réamhshocraithe
- `onChange(val)`: glaoch ar ais nuair a athraíonn an rogha
- Filíonn `[setVal, getVal, unmount]`: fheidhmeanna chun luach a shocrú, luach a fháil agus é a dhí-ghrúsadh
