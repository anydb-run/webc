# Selektujo por serĉeblaj landoj aŭ regionoj

Malfermu la liston por rekte elekti, aŭ enigu la nomon en la nuna lingvo, la anglan nomon, du-literan regionan kodon aŭ telefonan antaŭkodon por filtrado. Uzunu la direkttastojn kaj Enpret por konfirmi, Esc por nuligi. La eniga kampo montras la lokigitan nomon, kaj la klopova funkcio redonas stabilan du-literan regionan kodon.

```js
const country = SelectCountry(form)
```

```js
const country = SelectCountry(form, onChange, 'CA')
country.setVal('JP')
```

- `SelectCountry(dom, onChange?, value?)` defaŭlte deduktas la komencajn regionon laŭ la lingvo de la nuna interfaco. Kiam la lingvo ŝanĝiĝas, la elektitaj opcioj kaj la enigata serĉvorto konserviĝas.
- `input` estas natura eniga kampo. `getVal()` redonas la konfirmitan regionan kodon. `isEditing()` indikas, ke oni serĉas.
- `setVal(code, notify = false)` ĝisdatigas la elekton, sed defaŭlte ne aktivigas la klopovan funkcion. `unmount()` forigas la nodon, la aŭskultantojn kaj la lingvo-abonontojn.
- La selektujo reuzas la klavaran interagon kaj la virtualan rulbendon de [SelectSearch](https://webc.site/zh/ui/SelectSearch). Ĝi dividas la datumojn de [country](https://webc.site/zh/ui/country) kun [InputPhone](https://webc.site/zh/ui/InputPhone). Ĉiu regiono aperas nur unufoje; regionoj kun sama antaŭkodo povas esti elektataj aparte.
