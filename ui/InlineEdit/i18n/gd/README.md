# Deasachadh teacsa loidhne-shingilte san àite

Freagarrach airson teacsa goirid leithid ainm-cleachdaiche no leasainm. Briog air a' pheann no dèan dà-bhruthadh air an luach làithiche, agus cuiridh am bogsa-inntrigidh an loidhne-sònrachaidh an àite agus taghaidh e am fo-thùs. Brùth Return no briog air a' chomharra-tic gus sàbhaladh; brùth Esc no briog air a' chrois gus toirt air falbh. Ma ghluaiseas tu an fòcas air falbh, cumaidh e an dreach-draoidh.

```js
const [init, start, unmount] = InlineEdit(dom, 'Mira', rename, onSaved, 'nickname')
init('Ainm-cleachdaiche', 'Chaidh an ainm-cleachdaiche seo a ghabhail mu thràth')
```

- Gheibh `rename(value)` an teacsa às aonais spàsachdan aig an toiseach no aig an deireadh. Ma thèid a shàbhaladh gu soirbheachail, tilleadh `1`; ma thèid a dhiùltadh, tilleadh `0`; ma thachras mearachd lìonraidh, cuiridh e a-mach sa bhad. Tha e a' toirt taic do bhuileachadh asioncronach.
- Chan urrainnear susbaint fhalamh a chur a-steach. Mura h-atharraich an susbaint, dùinidh e sa bhad. Ma thèid an sàbhaladh a dh'fhàilligeadh, cumaidh e an t-inntrigeadh; faodar feuchainn a-rithist às dèidh atharrachadh. Chan eilear a' gairm `onSaved(value)` roghnach ach nuair a thèid an atharrachadh fhèin a choileanadh gu soirbheachail.
- 'S e am paramadair mu dheireadh `autocomplete` am bogsa-inntrigidh thùsail; 's e `off` an luach àbhaisteach.
- Le `init(title, invalid?)` faodar an leubail agus an teachdairis-dhiùltaidh ùrachadh. Faodar a ghairm a-rithist nuair a thèid cànan atharrachadh, ach cumaidh e an t-inntrigeadh làithreach.
- Faodaidh putan bhon taobh a-muigh `start()` a ghairm gus an deasachadh a thòiseachadh. Nuair a dh'fhàgas tu an duilleag, gairm `unmount()`.

Nuair a thèid grunn bhogsaichean-inntrigidh a chur a-steach còmhla, faodar `editForm` bho [EditRow](https://webc.site/zh/ui/EditRow) a chleachdadh gus am foirm a chur air duilleag fa leth.
