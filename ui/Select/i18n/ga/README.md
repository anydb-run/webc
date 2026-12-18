# Roghnóir anuasach gloine leachtach

Comhpháirt roghnaithe anuasach leathnais de ghloine mhata, saincheaptha trí fheidhmeanna íona, a thacaíonn le nuashonrú dinimiciúil téacs na roghanna ag an am rite, comhshaoradh le haisc treo an eocharlaibh agus dúnadh trí chliceáil lasmuigh.

## Sampla úsáide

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

## Paraiméid agus luachanna ar ais

- `dom`: an nóid óstach le ceangal
- `opt_li`: liosta d'iomparthaí roghanna `[[value, label, meta?], ...]`, `meta` ná téacs cúnta lagaithe ar an taobh deas, mar shampla líon na bpáirteanna, ag úsáid digití le leithead tairiseach
- `val`: an luach roghnaithe réamhshocraithe
- Tá `data-val` (luach), `.OptTxt` (téacs) agus `.OptMeta` (téacs cúnta) roghnach ag nódanna na roghanna, chun hidreamh de réir an DOM a dhéanamh go héasca tar éis iad a dhúblú
- `onChange(val)`: glaoch ar ais nuair a athraíonn an rogha
- Ar ais `{ setVal, getVal, setOpts, unmount }`: luach a shocrú, luach a fháil, roghanna a nuashonrú go dinimiciúil agus feidhm dhíshuiteála agus ghlanú
