# Përzgjedhës rëtinë me xham të lëngshëm

Kontroll i përzgjedhjes rëtinë lundruese me efekt xhami të frosur, i personalizuar me funksion të pastër; mbështet përditësimin dinamik të tekstit të opsioneve gjatë ekzekutimit, kalimin me shigjetat drejtimore të tastierës dhe mbylljen me klikim jashtë.

## Shembull përdorimi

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

## Parametrat dhe vlerat e kthyera

- `dom`: nyja pritëse ku lidhet komponenti
- `opt_li`: listë tuple-ve të opsioneve `[[value, label, meta?], ...]`, `meta` është tekst ndihmës i zbehur në anën e djathtë, p.sh. numri i kapitujve, duke përdorur shifra me gjerësi të barabartë
- `val`: vlera e zgjedhur paraprakisht
- Nyja e opsionit mban `data-val` (vlera), `.OptTxt` (teksti) dhe opsionalisht `.OptMeta` (teksti ndihmës), për të lehtësuar rimbushjen sipas DOM-it pas klonimit
- `onChange(val)`: funksion kthyese kur ndryshon opsioni
- Kthen `{ setVal, getVal, setOpts, unmount }`: caktim vlerës, marrje vlerës, përditësim dinamik i opsioneve dhe funksioni i pastrimit pas çmontimit
