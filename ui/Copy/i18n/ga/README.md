# Comhpháirt cnaipe cóipeála aon-click (le fógra státais rath agus athshocrú uathoibríoch)

Comhpháirt chóipeála ilardáin, a riteann ar an Web agus ar Lynx trí chéad chumhachtaí feidhmeacha amháin.

## Sampla úsáide

```js
import Copy from './Copy/_.js'

const unmount = Copy(container, () => 'https://webc.site')
```

## Cur síos ar na paraiméadair

- `dom`：nód ceangailte an sprioc
- `textGet`：fheidhm `() => string` a léann an téacs le cóipeáil nuair a chliceáiltear ar “Cóipeáil”
- `unmount()` — feidhm glantacháin a scriosann na himeachtaí agus fo-scríbhinní teanga
