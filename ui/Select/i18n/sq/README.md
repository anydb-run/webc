# Përzgjedhës rëtinë me xham të lëngshëm

Kontroll i përzgjedhjes rëtinë lundruese me efekt xhami të frosur, i personalizuar me funksion të pastër; mbështet përditësimin dinamik të tekstit të opsioneve gjatë ekzekutimit, kalimin me shigjetat drejtimore të tastierës dhe mbylljen me klikim jashtë.

## Shembull përdorimi

```js
const { setVal, getVal, setOpts, unmount } = Select(
  host,
  ['bun', 'npx', 'deno'],
  'bun',
  (val) => console.log(val)
)
```

## Parametrat dhe vlerat e kthyera

- `dom`: nyja pritëse ku lidhet komponenti
- `opt_li`: lista e opsioneve; pranon vektor vargjesh ose vektor dydimensional `[value, label]`
- `val`: vlera e zgjedhur paraprakisht
- `onChange(val)`: funksion kthyese kur ndryshon opsioni
- Kthen `{ setVal, getVal, setOpts, unmount }`: caktim vlerës, marrje vlerës, përditësim dinamik i opsioneve dhe funksioni i pastrimit pas çmontimit
