# Bogsa taghaidh dùthaich no roinne a ghabh lorg

Fosgail an liosta gus taghadh gu dìreach, no clòdh an t-ainm sa chànan làithreach, ainm Beurla, còd roinne dà litir no còd sgìre fòn gus sìol. Cleachd iuchraichean saighdean agus Enter airson dearbhadh, Esc airson fuasgladh. Tha am bogsa in-mhalaidh a' sealltainn an t-ainm ionadail, agus thèid còd roinne dà litir seasmhach a thilleadh leis a' ghairm air ais.

```js
const country = SelectCountry(form)
```

```js
const country = SelectCountry(form, onChange, 'CA')
country.setVal('JP')
```

- `SelectCountry(dom, onChange?, value?)` Mar as àbhaist, thomhais e an roinn tùsail stèidhichte air cànan an eadar-aghaidh làithreach. Nuair a nì thu atharrachadh cainne, caomhaidh e na roghainnean agus an teirm luirg a tha ga chur a-steach.
- Tha `input` na bhugsa cuir a-steach dùthchasach. Tha `getVal()` a' tilleadh còd roinne dearbhaichte. Tha `isEditing()` a' comharrachadh gu bheil rannsachadh a' dol an-dràsta.
- `setVal(code, notify = false)` a' ùrachadh an taghaidh, gu bunaiteach chan eil e a' cur cùl-ghairm an gnìomh. `unmount()` a' glanadh nodaichean, èisteadairean agus fo-sgrìobhaidhean cànain.
- Tha an roghnaiche ag ath-chleachdadh eadar-obrachadh meur-chlàir agus bàr scrollaidh brìgheil [SelectSearch](https://webc.site/zh/ui/SelectSearch). Bidh e a' co-roinn dàta [country](https://webc.site/zh/ui/country) le [InputPhone](https://webc.site/zh/ui/InputPhone). Chan eil sgìre air a taisbeanadh ach aon turas; faodar sgìrean eadar-dhealaichte le còd sgìre co-roinnte a thaghadh fa leth.
