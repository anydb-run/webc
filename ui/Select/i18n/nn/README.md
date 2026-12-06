# Lettvektig native nedtrekksveljar

Ein lettvektig nedtrekkskontroll som legg ein nøytral, glasaktig etikett over ein gjennomsiktig native `select`, med native oppspelsoppleving både på skrivebord og mobil.

## Bruksempel

```js
const [setVal, getVal, unmount] = Select(
  host,
  ['bun', 'npx', 'deno'],
  'bun',
  (val) => console.log(val)
)
```

## Parametrar og returverdiar

- `dom`: Vertsnoden som skal festast
- `opt_li`: Liste over alternativ, støttar anten strengmatrise eller todimensjonal matrise med `[value, label]`
- `val`: Verdien som er valt som standard
- `onChange(val)`: Tilbakekallfunksjon ved endring av alternativ
- Returnerer `[setVal, getVal, unmount]`: Funksjonar for å setje verdi, hente verdi og for avmontering og oprydding
