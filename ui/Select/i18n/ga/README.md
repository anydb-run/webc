# Roghnóir anuasach gloine leachtach

Comhpháirt roghnaithe anuasach leathnais de ghloine mhata, saincheaptha trí fheidhmeanna íona, a thacaíonn le nuashonrú dinimiciúil téacs na roghanna ag an am rite, comhshaoradh le haisc treo an eocharlaibh agus dúnadh trí chliceáil lasmuigh.

## Príomhphointí nascailte

Úsáidtear `[value, label, meta?]` chun eintiteas a léiriú. Tar éis don úsáideoir roghnú a dhéanamh, spreagtar `onChange(value)`. Nuair a ghlaonn an clár `setVal(value)`, déantar nuashonrú ciúin de réir réamhshocraithe; má theastaíonn fógra comhuaineach, cuir `setVal(value, true)` isteach. Nuashonraíonn `init(opt_li, val?)` na roghanna agus an luach roghnaithe go comhuaineach; nuair a fhaightear gan luach, coinnítear an rogha fós bailí, agus mura bhfaightear, roghnaítear an chéad eintiteas. Nuair a dhíshuiteáiltear é, glaontar `unmount()`.

## Sampla úsáide

```js
const { init, setVal, getVal, unmount } = Select(host, onChange)
init([
  ['bun', 'bun'],
  ['npx', 'npx'],
  ['deno', 'deno']
], 'bun')
```

## Paraiméid agus luachanna ar ais

- `dom`: an nóid óstach le ceangal
- `opt_li`: liosta d'iomparthaí roghanna `[[value, label, meta?], ...]`, `meta` ná téacs cúnta lagaithe ar an taobh deas, mar shampla líon na bpáirteanna, ag úsáid digití le leithead tairiseach
- `val`: an luach roghnaithe réamhshocraithe
- Tá `data-val` (luach), `.OptTxt` (téacs) agus `.OptMeta` (téacs cúnta) roghnach ag nódanna na roghanna, chun hidreamh de réir an DOM a dhéanamh go héasca tar éis iad a dhúblú
- `onChange(val)`: glaoch ar ais nuair a athraíonn an rogha
- Filleann `Select(dom, onChange?)` ar `{ init, setVal, getVal, unmount }`. Léann `getVal()` an luach reatha; ní spreagann `init` `onChange`.
