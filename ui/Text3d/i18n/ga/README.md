# Téacs Ilteangach Tríthoiseach

Stróicaítear an t-aistriúchán agus na glífí go comhfhreagrach; tosaítear le línte trasnacha a fhorbairt ar an dreach bunaidh, ardófar na spácaí níos giorra agus an cnámh-dhrom ollmhór uachtarach níos airde, ansin isteachtáiltear dath cruinn ón mbun go dtí an barr. Nuair a dhúnfar, scáthlaíonn an dreach bunaidh, níl na línte trasnacha ann ach laistigh de shtróic an dreacha bunaidh, agus fanann na gloghnáin teibheacha. Tá an brabúsair freagrach as an gcló, na ceangaltarscríobha agus an t-athrú líne; sínítear airde ardaithe an téacs ilín de réir oiread uachtarach fíor na nglífí.

Is leor .Brief ar théacs amháin a chur in aice le [marc fhocail 3D](../../../Word3d/i18n/zh/README.md). Nuair a úsáidtear é ina aonar, soláthróidh an tóstach an gléas, [paraiméadair an mharc fhocail](../../../wgpu/draft/letter.js) agus cuar na n-amhrad.

```js
const [draw, dispose, hide, connect] = await Text3d(device, brief, pose)
connect(wake)
draw(progress, true)
```

- Sula n-úsáidear, scríobh dathanna grádáin triúr an ábhair agus dath an bhalla taobhaigh in `pose`. Nuashocraíonn gach frámh a pharaiméid agus glaoch `draw(progress, force)`, togtar an chéim chriofar 0 go 1. Cuirfidh athrú ar meáchan, ar chló nó ar aistis an tóstóir ar réamh-chur ar aonairí.
- Nuair a chuirtear gáinéad a chinn, glacaimid ar an nod téacs bunaidh, gan tábhacht ar an dara scraith téacs. Nuair nach bhfuil an tóstóir le feiceáil nó nuair a laghdaítear na hiarmhairtanna dinmiciúil, glaoch `hide()`; nuair a dhíchuirtear, glaoch `dispose()`. Téacs folamh, ábhar il-nodh agus comhsháil nach féidir gáinéad a chruthú ann, leanann ar aghaidh leis an réamh-chur bunaidh.
- [Stríoc Sínise](../../js/han.js) rialaíonn an t-ord le feiceáil amháin. Gach péir dhán hex in ordún cothrománach; comharthaíonn an spás an t-imp a ardú. Leanann glifaí nach bhfuil beartaithe ord léamh ar a nglifaí; níoláin agus comharthaí comhlachtaí leanann an chomhéifeacht gach líne.
