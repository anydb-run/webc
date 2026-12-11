# Roghnóir anuasach gloine leachtach

Comhpháirt roghnaithe anuasach leathnais de ghloine mhata, saincheaptha trí fheidhmeanna íona, a thacaíonn le nuashonrú dinimiciúil téacs na roghanna ag an am rite, comhshaoradh le haisc treo an eocharlaibh agus dúnadh trí chliceáil lasmuigh.

## Sampla úsáide

```js
const { setVal, getVal, setOpts, unmount } = Select(
  host,
  ['bun', 'npx', 'deno'],
  'bun',
  (val) => console.log(val)
)
```

## Paraiméid agus luachanna ar ais

- `dom`: an nóid óstach le ceangal
- `opt_li`: liosta roghanna; tacaíonn sí le aile shreinge nó le aile dhá-thoiseach `[value, label]`
- `val`: an luach roghnaithe réamhshocraithe
- `onChange(val)`: glaoch ar ais nuair a athraíonn an rogha
- Ar ais `{ setVal, getVal, setOpts, unmount }`: luach a shocrú, luach a fháil, roghanna a nuashonrú go dinimiciúil agus feidhm dhíshuiteála agus ghlanú
