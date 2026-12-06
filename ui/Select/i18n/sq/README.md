# Përzgjedhës rënieje i lehtë, vendor

Kontroll i lehtë rënieje që përdor një `select` vendor transparent, të mbuluar me etiketë me efekt xhami neutral, duke përshtatur përvojën e dritares pop-up vendor si në desktop, ashtu edhe në pajisjet mobile.

## Shembull përdorimi

```js
const [setVal, getVal, unmount] = Select(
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
- Kthen `[setVal, getVal, unmount]`: funksionet për caktimin e vlerës, marrjen e saj dhe çmontimin e pastër
