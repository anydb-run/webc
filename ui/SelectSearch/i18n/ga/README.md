# Rocrann roghnach a thacaíonn le cuardach de réir ainm, giorrúcháin agus ainmchláir

Iontráil eochairfhocal chun na roghanna a scagadh; bain úsáid as na cuimiltí treo agus Enter chun deimhniú, nó roghnaigh le luch nó le scáileán teagmhála. Brúigh Esc chun an t-eagarthóireacht a chancel agus an rogha bhunaidh a athchur. Nuair a fhágfar an bosca ionchuir, deimhnítear ábhar a oireann go hiomlán go huathoibríoch. Úsáidtear [dropPanel](https://webc.site/zh/ui/dropPanel) chun an leaganach a shuíomh; do liostaí fada, athúsáidtear barra scrollaithe fíorúil [Scroll](https://webc.site/zh/ui/Scroll), agus coigeartaítear an airde de réir an ábhair tar éis an scagtha.

```js
const city = SelectSearch(form)
city.init('Cathair', [['tokyo', 'Tóiceo'], ['paris', 'Páras']])
```

```js
const airport = SelectSearch(form, onChange, form)
airport.init('Aerfort', [
  ['pudong', 'Shanghai Pudong', 'PVG', ['Shanghai', 'Pudong']],
  ['haneda', 'Tóiceo Haneda', 'HND', ['Tóiceo', 'Haneda']]
], 'haneda')
```

- `SelectSearch(dom, onChange?, anchor?)` a nascann isteach i `dom`. Nuair a dheimhníonn an t-úsáideoir rogha nua, glactar le `onChange(value)`. De réir réamhshocraithe, tá an leaganach chomh leathan leis an mbosca ionchuir; féadfar rogha foirme comhcheangailte a thabhairt isteach freisin mar eilimint chomhthreomhair.
- `init(label, item_li, value?)` a nuashonraíonn an lipéad agus na roghanna in situ. Is éard atá i ngach eilimint ná `[luach uathúil, ainm, giorrúchán?, liosta ainmchlár?]`; is teaghráin iad na réimsí go léir, agus is arrac teaghrán é an liosta ainmchlár. Tá comhfhreagras páirteach ar fáil don ainm, agus comhfhreagras réamhfhocail don giorrúchán agus don ainmchlár. Nuair a shocraítear giorrúchán, taispeántar é tar éis an rogha a dhéanamh, agus fliuchann an t-ainm os a chionn.
- Nuair a fhaightear `value` ar iarraidh, coinnítear an rogha reatha; nuair nach bhfuil sé bailí, roghnaítear an chéad eilimint. Má tá an liosta folamh, múchtar an bosca ionchuir. Agus an liosta á nuashonrú, coinnítear an t-eochairfhocal atá á iontráil.
- Is bosca ionchuir dhúchasach é `input`. Tugann `getVal()` an luach deimhnithe ar ais; má tá an liosta folamh, tugann sé teaghrán folamh ar ais. Léiríonn `isEditing()` an bhfuil ionchur gan dheimhniú ann faoi láthair.
- `setVal(value, notify = false)` a shocraíonn an rogha; de réir réamhshocraithe, ní spreagtar an glaoch ar ais. Déantar neamhaird ar luachanna nach bhfuil ann.
- `unmount()` a dhúnann an leaganach agus a ghlanann na nóid, na héisteachtaí agus na fógraí teanga.
