# Deasaich air an loidhne thùsail agus sàbhail

Air an taobh chlì, nochdaidh ainm an raoin agus an luach làithreach; mura h-eil luach ann, nochdaidh ainm an raoin a-mhàin. Briog air a' pheann gus am foirm fhosgladh, brùth Enter airson sàbhaladh no Esc airson toirt seachad. Tha dearbhadh raoin air a làimhseachadh le [Input](https://webc.site/zh/ui/Input). Ma thèid an cur a-steach a dhiùltadh no ma thachras mearachd ann an iarrtas, nochdaidh beachd os cionn a' phutain obrachaidh, agus cumaidh e an dràft airson feuchainn a-rithist.

```js
const editor = (form, value) => {
    const [input, label, drop] = Input(form, value)
    label('Bailtean')
    inputRequired(input)
    return [input, () => input.value.trim() || null, drop]
  },
  [init, start, unmount] = EditRow(dom, 'Lisbon', editor, onSaved)

init('Bailtean anns a bheil thu', 'Cuir ainm a' bhaile a-steach')
```

- Gabhaidh `EditRow(dom, value, editor, onSaved?, render?)` ris an teacsa làithreach agus an deasaiche. Mar bhun-bheachd, nochdaidh e mar theacsa; faodar susbaint mar avatar a nochdadh tro `render(dom, value)`, agus faodar gnìomh glanaidh roghnach a thilleadh.
- Tilleadh `editor(form, value)` `[a' chiad bhogsa-inntrigidh, submit, unmount]`. Nuair a thèid cur a-steach, thèid `submit()` a ghairm; ma shoirbhicheas e, thèid an teacsa taisbeanaidh ùr a thilleadh, ma thèid a dhiùltadh thèid `null` a thilleadh, agus ma thachras mearachd thèid a leigeil ma sgaoil sa bhad. Tha e a' toirt taic do chur a-steach asioncronach, agus ma thèid e às àicheadh, cumaidh e an t-inntrigeadh.
- Ùraichidh `init(title, invalid?, action?)` ainm an raoin, am beachd diùltaidh agus am beachd ìomhaigheach, agus cumaidh e susbaint a tha ga dheasachadh. Faodaidh putan taobh a-muigh `start(button)` a ghairm cuideachd gus deasachadh a thòiseachadh.
- An dèidh soirbheachais, thèid `onSaved(value)` a ghairm. Thèid `unmount()` a ghairm gus am foirm agus an t-susbaint taisbeanaidh a ghlanadh; ge-tà, cumaidh e fiosrachadh don ghnìomhaiche mu na chaidh a sàbhaladh mar-thà.

## Cleachd loidhne taisbeanaidh agus foirm air leth

- Tilleadh `editLine(dom, onEdit, pos?)` loidhne taisbeanaidh. Thèid `init(title, value, action)` a ghairm gus an teacsa ùrachadh. Faodar avatar a chur ri `leading` air an taobh chlì, agus nochdaidh `current` an luach làithreach. Cleachdaidh a' pheann [Pop](https://webc.site/zh/ui/Pop) airson beachdan obrachaidh a shealltainn, agus mar bhun-bheachd bidh i air an taobh chlì. Nuair a bhriogas tu air a' pheann, thèid `onEdit` a ghairm; nuair a dh'fhàgas tu an duilleag, thèid `unmount()` a ghairm.
- Cuiridh `editForm(dom, editor, value, onSaved, onCancel)` am foirm a-steach don t-susbaint shònraichte agus tilleadh `[init, unmount]`. Thèid `init(invalid)` a ghairm gus am beachd diùltaidh a shuidheachadh. Faodaidh an deasaiche an treas paramadair, am putan sàbhalaidh, a ghabhail; mus bi an susbaint deiseil, faodar `disabled` a shuidheachadh.
- Nuair nach eil agad ach aon loidhne ghoirid de theacsa atharrachadh, faodar [InlineEdit](https://webc.site/zh/ui/InlineEdit) a chleachdadh gu dìreach.
