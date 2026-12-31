# Skystojo stiklo išskleidžiamasis pasirinkimo valdiklis

Grynai funkcinis, pritaikytas matinio stiklo pakabinamas išskleidžiamasis pasirinkimo valdiklis, palaikantis galimybių teksto dinaminį atnaujinimą paleidimo metu, perjungimą klaviatūros krypties klavišais ir uždarymą paspaudus už valdiklio ribų.

## Prieigos pagrindai

Elementą žymėkite `[value, label, meta?]`. Vartotojui pasirinkus, suveikia `onChange(value)`. Iššaukus `setVal(value)`, reikšmė pagal nutylėjimą atnaujinama tyliai; jei reikia sinchroninio pranešimo, perduokite `setVal(value, true)`. `init(opt_li, val?)` sinchroniškai atnaujina parinktis ir pasirinktą reikšmę; praleidus reikšmę, išlieka vis dar galiojantis pasirinkimas, antraip – pirmasis elementas. Išmontuojant iššaukite `unmount()`.

## Naudojimo pavyzdys

```js
const { init, setVal, getVal, unmount } = Select(host, onChange)
init([
  ['bun', 'bun'],
  ['npx', 'npx'],
  ['deno', 'deno']
], 'bun')
```

## Parametrai ir grąžinamosios reikšmės

- `dom`: prijungimo šeimininko mazgas
- `opt_li`: parinkčių tuple sąrašas `[[value, label, meta?], ...]`, `meta` – dešinėje esantis sumažinto pabrėžimo pagalbinis tekstas, pvz., straipsnių skaičius, naudojant vienodo pločio skaičius
- `val`: numatytoji pasirinkta reikšmė
- Parinkčių mazgai turi `data-val` (vertė), `.OptTxt` (tekstas) ir neprivalomą `.OptMeta` (pagalbinis tekstas), kad po klonavimo būtų galima iš naujo hidruoti pagal DOM
- `onChange(val)`: parinkties pasikeitimo atgalinio iškvietimo funkcija
- `Select(dom, onChange?)` grąžina `{ init, setVal, getVal, unmount }`. `getVal()` nuskaito dabartinę reikšmę, o `init` nesukelia `onChange`.
