# Skystojo stiklo išskleidžiamasis pasirinkimo valdiklis

Grynai funkcinis, pritaikytas matinio stiklo pakabinamas išskleidžiamasis pasirinkimo valdiklis, palaikantis galimybių teksto dinaminį atnaujinimą paleidimo metu, perjungimą klaviatūros krypties klavišais ir uždarymą paspaudus už valdiklio ribų.

## Naudojimo pavyzdys

```js
const { setVal, getVal, setOpts, unmount } = Select(
  host,
  [
    ['bun', 'bun'],
    ['npx', 'npx'],
    ['deno', 'deno']
  ],
  'bun',
  (val) => console.log(val)
)
```

## Parametrai ir grąžinamosios reikšmės

- `dom`: prijungimo šeimininko mazgas
- `opt_li`: parinkčių tuple sąrašas `[[value, label, meta?], ...]`, `meta` – dešinėje esantis sumažinto pabrėžimo pagalbinis tekstas, pvz., straipsnių skaičius, naudojant vienodo pločio skaičius
- `val`: numatytoji pasirinkta reikšmė
- Parinkčių mazgai turi `data-val` (vertė), `.OptTxt` (tekstas) ir neprivalomą `.OptMeta` (pagalbinis tekstas), kad po klonavimo būtų galima iš naujo hidruoti pagal DOM
- `onChange(val)`: parinkties pasikeitimo atgalinio iškvietimo funkcija
- Grąžina `{ setVal, getVal, setOpts, unmount }`: vertės nustatymas, vertės gavimas, galimybių dinaminis atnaujinimas ir išmontavimo bei valymo funkcija
