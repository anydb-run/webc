# Eagarthóirigh agus sábháil ar an líne bhunaidh

Taispeántar ainm an réimse agus an luach reatha ar thaobh na láimhe clé; mura bhfuil luach ann, ní thaispeántar ach ainm an réimse. Cliceáil ar an bpéinn chun an fhoirm a oscailt, brúigh Enter chun sábháil nó Esc chun cur ar ceal. Déantar fíorú réimsí a láimhseáil ag [Input](https://webc.site/zh/ui/Input). Má dhiúltaítear don chur isteach nó má tharlaíonn eisceacht iarratais, taispeántar rabhadh os cionn na gcnaipeanna oibríochta, agus coinnítear an dréacht le haghaidh athdhéanaimh.

```js
const editor = (form, value) => {
    const [input, label, drop] = Input(form, value)
    label('Cathair')
    inputRequired(input)
    return [input, () => input.value.trim() || null, drop]
  },
  [init, start, unmount] = EditRow(dom, 'Lisbon', editor, onSaved)

init('Cathair ina bhfuil tú', 'Cuir ainm na cathrach isteach')
```

- Glacann `EditRow(dom, value, editor, onSaved?, render?)` an teaghrán reatha agus an t-eagarthóir. Taispeántar é mar théacs go héagsúil; is féidir pictiúr próifíle nó ábhar eile a thaispeáint freisin trí `render(dom, value)`, agus is féidir feidhm glantacháin roghnach a thabhairt ar ais.
- Tugann `editor(form, value)` ar ais `[an chéad bhosca ionchuir, submit, unmount]`. Glactar le `submit()` nuair a chuirtear isteach; má éiríonn leis, tugtar an teaghrán taispeána nua ar ais, má dhiúltaítear dó, tugtar `null` ar ais, agus má tharlaíonn eisceacht, scaoiltear amach í go díreach. Tacaítear le cur isteach asionrach; má theipeann air, coinnítear an t-ionchur.
- Nuashonraíonn `init(title, invalid?, action?)` ainm an réimse, an rabhadh diúltaithe agus an rabhadh ícne, agus coinnítear an t-ábhar atá á eagarthóireacht. Is féidir le cnaipe seachtrach `start(button)` a ghairm chun an t-eagarthóireacht a thosú.
- Glactar le `onSaved(value)` tar éis éirí. Glactar le `unmount()` chun an fhoirm agus an t-ábhar taispeána a ghlanadh; má tá sábháil curtha isteach cheana, fógrófar fós don ghlaoiteoir.

## Úsáid an líne taispeána agus an fhoirm ar leith

- Tugann `editLine(dom, onEdit, pos?)` an líne taispeána ar ais. Glactar le `init(title, value, action)` chun an téacs a nuashonrú. Is féidir pictiúr próifíle a chur le `leading` ar thaobh na láimhe clé, agus taispeántar an luach reatha in `current`. Úsáidtear [Pop](https://webc.site/zh/ui/Pop) le leideanna oibríochta a thaispeáint do phéinn; is é an taobh clé an suíomh réamhshocraithe. Nuair a chliceáiltear ar an bpéinn, glactar le `onEdit`; nuair a fhágtear an leathanach, glactar le `unmount()`.
- Cuirtear an fhoirm isteach sa tsoicéad sonraithe ag `editForm(dom, editor, value, onSaved, onCancel)`, agus tugtar `[init, unmount]` ar ais. Glactar le `init(invalid)` chun an rabhadh diúltaithe a shocrú. Glacann an t-eagarthóir an tríú paraiméadar, an cnaipe sábhála, agus socrófar `disabled` sula mbeidh an t-ábhar réidh.
- Mura bhfuil ach líne ghearr théacs le hathrú, is féidir [InlineEdit](https://webc.site/zh/ui/InlineEdit) a úsáid go díreach.
