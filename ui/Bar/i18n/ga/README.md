# Barra seolta ardaithe a thaispeántar go moill (tacaíonn le h-idimpeicteacht aonair agus le comhaireamh comhthráthach)

Taispeánann sé barra seolta luchtaithe a thaispeántar go moill ag barr an fhraoigh; is é 200 milliseicind an moill réamhshocraithe chun sciathán ó ghlaoigh tapa a sheachaint, agus comhtháthaítear glaoigh comhthráthacha iolracha go huathoibríoch sa bharra céanna.

## Samplaí Úsáide

```js
const done = barStart()
try {
  await loadData()
} finally {
  done()
}

await barRun(() => loadData(), 200)
```

## Paraiméadair agus Aschuir

- `barStart(delay_ms = 200, host = null)`: Tosaíonn sé comhaireamh luchtaithe uair amháin agus filleann sé ar fhheidhim chríochnaithe idimpeictiúil `done()`; tá sé sábháilte `done()` a ghlaodh arís
- `barRun(fn, delay_ms = 200, host = null)`: Cuimsíonn sé tasc asioncronach, toschaíonn agus stopann sé an barra seolta go huathoibríoch, agus filleann sé ar thoradh an tasc
- `barDone(host)`: Críochnaíonn sé go héigeantach agus glanann sé an barra seolta ón óstach ar aghaidh
- `delay_ms`: An moill i milliseicinnidí sula dtaispeántar; ciallaíonn `0` go dtaispeántar láithreach
- `host`: An nóid coimeádáin le nascadh; is é `document.body` an réamhshocrú
- Is ionann an t-aschur réamhshocraithe agus `barStart`
