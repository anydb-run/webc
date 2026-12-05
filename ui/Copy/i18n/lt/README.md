# Vieno paspaudimo kopijavimo mygtuko komponentas (su sėkmės pranešimu ir automatiniu atstatymu)

Kelių platformų kopijavimo valdiklis, veikiantis pagal tas pačias funkcines priemones tiek Web, tiek Lynx aplinkoje.

## Naudojimo pavyzdys

```js
import Copy from './Copy/_.js'

const unmount = Copy(container, () => 'https://webc.site')
```

## Parametrų aprašymas

- `dom`: tvirtinimo tikslinis mazgas
- `textGet`: funkcija, skaitanti kopijuojamą tekstą paspaudus `() => string`
- Grąžinama vertė: `unmount()` valymo funkcija, naikinanči įvykius ir kalbos prenumeratą
