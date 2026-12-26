# Përzgjedhës rëtinë me xham të lëngshëm

Kontroll i përzgjedhjes rëtinë lundruese me efekt xhami të frosur, i personalizuar me funksion të pastër; mbështet përditësimin dinamik të tekstit të opsioneve gjatë ekzekutimit, kalimin me shigjetat drejtimore të tastierës dhe mbylljen me klikim jashtë.

## Pikat kryesore të integrimit

Për të përfaqësuar një artikull përdoret `[value, label, meta?]`. Kur përdoruesi zgjedh, aktivizohet `onChange(value)`. Programi thërret `setVal(value)` për përditësim të heshtur si parazgjedhje; kur nevojitet njoftim i sinkronizuar, kalo `setVal(value, true)`. `init(opt_li, val?)` sinkronizon opsionet dhe vlerën e zgjedhur; kur vlera hiqet, mban zgjedhjen që është ende e vlefshme, përndryshe zgjedh artikullin e parë; kur çmontohet, thirret `unmount()`.

## Shembull përdorimi

```js
const { init, setVal, getVal, unmount } = Select(host, onChange)
init([
  ['bun', 'bun'],
  ['npx', 'npx'],
  ['deno', 'deno']
], 'bun')
```

## Parametrat dhe vlerat e kthyera

- `dom`: nyja pritëse ku lidhet komponenti
- `opt_li`: listë tuple-ve të opsioneve `[[value, label, meta?], ...]`, `meta` është tekst ndihmës i zbehur në anën e djathtë, p.sh. numri i kapitujve, duke përdorur shifra me gjerësi të barabartë
- `val`: vlera e zgjedhur paraprakisht
- Nyja e opsionit mban `data-val` (vlera), `.OptTxt` (teksti) dhe opsionalisht `.OptMeta` (teksti ndihmës), për të lehtësuar rimbushjen sipas DOM-it pas klonimit
- `onChange(val)`: funksion kthyese kur ndryshon opsioni
- `Select(dom, onChange?)` kthen `{ init, setVal, getVal, unmount }`. `getVal()` lexon vlerën aktuale, `init` nuk aktivizon `onChange`.
