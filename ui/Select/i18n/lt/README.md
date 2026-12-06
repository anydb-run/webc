# Lengvas natyvus išskleidžiamasis pasirinkiklis

Lengvas išskleidžiamasis valdiklis, naudojantis permatomą natyvų `select` su neutralaus stiklo tekstūros etikete, išlaikantis natyvų iššokančiojo meniu veikimą tiek darbalaukyje, tiek mobiliuosiuose įrenginiuose.

## Naudojimo pavyzdys

```js
const [setVal, getVal, unmount] = Select(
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
- Grąžina `[setVal, getVal, unmount]`: reikšmės nustatymo, reikšmės gavimo bei atjungimo ir išvalymo funkcijas
