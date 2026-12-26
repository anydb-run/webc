# Roghnuí roghnúcháin tíortha nó réigiún atá in-achainí

Oscail an liosta chun roghnú go díreach, nó cuir isteach an t-ainm sa teanga reatha, an t-ainm Béarla, cód réigiúin dhá shuíomh nó réamhchód glaoch chun scagadh. Bain úsáid as na cuimiltí treo agus Enter chun deimhniú, agus Esc chun cealú. Taispeánann an bhogsa ionchuir an t-ainm logánaithe, agus filleann an glaoch ar an mbosca an cód réigiúin dhá shuíomh cobhsaí.

```js
const country = SelectCountry(form)
```

```js
const country = SelectCountry(form, onChange, 'CA')
country.setVal('JP')
```

- `SelectCountry(dom, onChange?, value?)` thuarann sé an réigiún tosaigh go réamhshocraithe bunaithe ar theanga an chomhéadain reatha. Nuair a athraítear an teanga, coinnítear na roghanna agus an téacs cuardaigh atá á chur isteach.
- Is bosca ionchuir dúchasach é `input`. Tugann `getVal()` an cód réigiúin a deimhníodh ar ais. Léiríonn `isEditing()` go bhfuil cuardach ar siúl.
- Nuashonraíonn `setVal(code, notify = false)` an rogha, agus de réir réamhshocraithe ní spreagtar an glaoch ar an mbosca. Glanann `unmount()` an nod, na héisteachtaí agus fo-scribíonní teanga.
- Úsáideann an roghnuí arís an t-idirghníomhú méarchláir agus an scrollóir fíorúil ó [SelectSearch](https://webc.site/zh/ui/SelectSearch). Roinneann sé na sonraí [country](https://webc.site/zh/ui/country) le [InputPhone](https://webc.site/zh/ui/InputPhone). Ní thaispeántar réigiún ach uair amháin; is féidir réigiúin éagsúla a bhfuil an réamhchód céanna acu a roghnú ar leith.
