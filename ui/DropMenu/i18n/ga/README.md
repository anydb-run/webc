# Cliste oibríochtaí anuasacha

Féadfar oibríochtaí a fhoscailt le cnaipe triantán. Taispeántar an chliste ag barr an bhrabhsálaí agus is féidir í a chur i bhfuinneog phop-up nó i liosta scrollála. Dúnfar í go huathoibríoch nuair a chlicítear lasmuigh den chliste nó ar an liosta scrollála.

```js
const [init, unmount] = DropMenu(dom, [[rename], [duplicate]], 'BtnC')
init('Níos mó oibríochtaí', ['Athainmnigh', 'Cruthaigh cóip'])
```

- Oiriúnach é `DropMenu` d'oibríochtaí téacsúla. I gcás míre amháin, láraítear an tsiombail agus an téacs le chéile. Socraíonn an líne is faide leithead chliste ilmhíre, agus comhthreomhaítear an téacs ar chlé.
- Is é `[gairm ar ais, ainm aicme stíle an tsiombail?]` é gach mír chliste. Má chuirtear ainm aicme isteach, is féidir `.ainmAicme > .Ico` a úsáid chun an tsiombail a shocrú.
- Is é an tríú paraiméadar ainm aicme stíle an chnaipe spreagóra. Úsáideann `DropMenu` `BtnIco` de ghnáth.
- Glaoigh ar `init(ainm an roghchláir, liosta téacs na míreanna roghchláir)` sa chomhghairm chaithe `$i18n` chun an teanga a athrú. Comhroinntann an cnaipe agus an roghchlár an t-ainm rochtana céanna, agus ní thaispeántar scáthán-beag nuair a bhíonn an t-íocair thar é.
- Brúigh na heochracha treo suas agus síos chun an roghchlár a oscailt nó an fócas a ghluaiseacht; brúigh Enter chun gníomh a dhéanamh; brúigh Esc chun é a dhúnadh agus filleadh ar an gcnaipe spreagtha.
- Glaoigh ar `unmount()` chun an comhpháirt agus na hÉisteachtaí a bhaint.

## Príomhphointí comhtháthaithe

Cuir na comhghairmí cliceáil do gach mír ar fáil ar dtús, ansin úsáid `init(trigger, label_li)` chun ainmneacha na gcnaipe agus na míreanna roghchláir a shocrú sa seicheamh céanna. Nuair nach n-athraítear ach an teanga, ní gá ach na lipéid a athshocrú. Glaoigh ar `unmount()` agus an comhpháirt á dhíshuiteáil.

## Paraiméadair agus aschuir

- Is í an aschur réamhshocraithe `DropMenu(dom, item_li, cls = 'BtnIco')`, a thugann `[init, unmount]` ar ais. Is `[pick, iconClass?]` é gach mír, agus is é `cls` ainm na claice stíle don chnaipe spreagtha.
- Is í an aschur ainmnithe `dropMount(dom, item_li, cls, panel_cls = '', fit, nextRow)`, a thugann `[init, buttons, unmount]` ar ais. Cuirtear `panel_cls` leis an gclás painéil; athraíonn `fit(menu, width, height)` leagan amach na sraithe fhiar, agus déileálann `nextRow(buttons, index, delta)` le gluaiseacht na heochracha treo i gcrios ilróna.
- `dropBind(dom, item_li, cls, panel_cls, onPick?, fit?, nextRow?)` glactar le nod ceann rogha cláir atá cruthaithe cheana, agus tabharfaidh sé `[init, unmount]` ar ais. Tar éis rogha, cuirfear an clár i bhfolach ar dtús, ansin glactar le `onPick(index)`, agus coinneofar an nasc nádúrtha don nasc. Is féidir [LinkMenu](https://webc.site/zh/ui/LinkMenu) a úsáid go díreach do chláir naisc sheachtracha.

Úsáidtear [DropGrid](https://webc.site/zh/ui/DropGrid) don phainéal deilbhíní, [DropBar](https://webc.site/zh/ui/DropBar) chun cnaipeanna a lomu go huathoibríoch, agus [DropChoice](https://webc.site/zh/ui/DropChoice) nuair is gá an mhír reatha a shainaithint.
