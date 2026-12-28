# Dro-luaidh aon-taghaidh a bheir taic do lorg a rèir ainm, còd ghoirid is àlba

Cuir facal-luirg a-steach gus roghainnean a sguir; cleachd iuchrainn-treisean is Return gus dearbhadh, no tagh le lus no sgrion-buaidh. Le Esc, thèid an deasachadh a chur dheth is an roghainn thùsail a thilleadh. Nuair a dh'fhalbhas bho bhogsa inntrigidh, gheibh a' bheachd a mhaigicheas gu tur dearbhadh gu fèin-ghluaiseachd. Bidh an t-slige a' cleachdadh [dropPanel](https://webc.site/zh/ui/dropPanel) airson suidheachadh, agus bidh liostaichean fada a' re-chleachdadh an t-slat-sgrolaidh bhirtual aig [Scroll](https://webc.site/zh/ui/Scroll), le àirde a' dol an atharrachadh a rèir a' chuspair an dèidh an sguir.

```js
const city = SelectSearch(form)
city.init('Cathair', [['tokyo', 'Tokyo'], ['paris', 'Paris']])
```

```js
const airport = SelectSearch(form, onChange, form)
airport.init('Port-adhair', [
  ['pudong', 'Shanghai-Pudong', 'PVG', ['Shanghai', 'Pudong']],
  ['haneda', 'Tokyo-Haned', 'HND', ['Tokyo', 'Haneda']]
], 'haneda')
```

- `SelectSearch(dom, onChange?, anchor?)` thèid a chur suas taobh a-staigh `dom`. Nuair a dhearbhas an neach-cleachdaidh roghainn ùr, thèid `onChange(value)` a ghairm. Mar bhun-bheachd tha a' phannail shnìomhach aon-leudach ris an t-bogsa-inntrigidh; faodar sreath foirm cho-churta cuideachd a thoirt seachad mar eileamaid cho-thaobhachaidh.
- `init(label, item_li, value?)` a' ùrachadh an leubail is nan roghainnean san àite. Tha gach nì ann an cruth `[luach sònraichte, ainm, gearr-chlàr?, liosta eilean?]`; feumaidh gach raon a bhith na shreath, agus tha an liosta eilean na bhuidheann de shreathan. Tha ainmean a' toirt taic do cho-fhreagairt pàirtail, agus tha gearr-chlàran is eileanan a' toirt taic do cho-fhreagairt ro-ràdh. Nuair a chuirear gearr-chlàr air dòigh, thèid an gearr-chlàr a shealltainn às dèidh taghadh, agus bheir an t-ainm àite os a chionn.
- Nuair a chaidh `value` a leigeil seachad, cumaidh e an roghainn làithreach; nuair a bhios e neo-ghnìomhach, thèid a' chiad nì a thaghadh. Ma tha an liosta falamh, thèid am bogsa-inntrigidh a chur an sàs. Nuair a thèid an liosta ùrachadh, cumaidh e am facal-rannsachaidh a tha air a sgrìobhadh an-dràsta.
- Tha `input` na raon inntridh tùsail. Tha `getVal()` a' tilleadh an luach a chaidh a dhearbhadh, agus a' tilleadh tearaint fhalamh nuair a tha liosta fhalamh ann. Tha `isEditing()` a' ciallachd gu bheil inntridh nach deach a dhearbhadh ann an-dràsta.
- `setVal(value, notify = false)` suidhichidh an roghainn, gu dearbh chan tèid gairm air ais a thogail. Thèid luachan nach eil ann a leigeil seachad.
- `unmount()` dùisg an sgeòl-float agus glan na nòdan, na èisteachdan agus fo-sgrìobhaidhean cànanach.
