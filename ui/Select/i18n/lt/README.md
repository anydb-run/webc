# Skystojo stiklo išskleidžiamasis pasirinkimo valdiklis

Grynai funkcinis, pritaikytas matinio stiklo pakabinamas išskleidžiamasis pasirinkimo valdiklis, palaikantis galimybių teksto dinaminį atnaujinimą paleidimo metu, perjungimą klaviatūros krypties klavišais ir uždarymą paspaudus už valdiklio ribų.

## Naudojimo pavyzdys

```js
const { setVal, getVal, setOpts, unmount } = Select(
  host,
  ['bun', 'npx', 'deno'],
  'bun',
  (val) => console.log(val)
)
```

## Parametrai ir grąžinamosios reikšmės

- `dom`: prijungimo šeimininko mazgas
- `opt_li`: parinkčių sąrašas, palaikantis eilučių masyvą arba dvimatį masyvą `[value, label]`
- `val`: numatytoji pasirinkta reikšmė
- `onChange(val)`: parinkties pasikeitimo atgalinio iškvietimo funkcija
- Grąžina `{ setVal, getVal, setOpts, unmount }`: vertės nustatymas, vertės gavimas, galimybių dinaminis atnaujinimas ir išmontavimo bei valymo funkcija
