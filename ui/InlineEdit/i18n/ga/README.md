# Eagarthóireacht in áit ar theacs líne aonair

Oiriúnach do théacs gearr amhail ainmneacha úsáideoire, leasainmneacha, msb. Cliceáil ar an bpeann nó déan dhúbailchlice ar an luach reatha; cuirfidh an bosca ionchuir isteach ar an líne taispeána agus roghnóidh sí an buntheacs. Brúigh Enter nó cliceáil ar an tic chun sábháil; brúigh Esc nó cliceáil ar an gcrus chun cur isteach. Má bhaintear an fócas, coinnítear an dréacht.

```js
const [init, start, unmount] = InlineEdit(dom, 'Mira', rename, onSaved, 'nickname')
init('ainm úsáideora', 'Tá an t-ainm úsáideora seo in úsáid cheana')
```

- Faigheann `rename(value)` an téacs tar éh spásanna tosaigh agus deiridh a bhaint. Má sábháiltear go rathúil, aisghreannann sé `1`; má dhíorthaítear, aisghreannann sé `0`; má tharlaíonn earráid líonra, scaoiltear í go díreach. Tacaítear le hathbhreithniú asionrach.
- Ní féidir ábhar folamh a chur isteach. Mura bhfuil aon athrú déanta ar an ábhar, gearrthar an modh eagarthóireachta go díreach. Má theipeann ar an sábháil, coinnítear an t-ionchur agus féadfar iarracht eile a dhéanamh tar éh na n-athruithe. Ní gairtear `onSaved(value)` roghnach ach amháin nuair a éiríonn leis an athrú i ndáiríre.
- Is é an paraiméadar deireanach `autocomplete` ar an mbosca ionchuir bhunaidh, agus is é `off` an luach réamhshocraithe.
- Nuashonraíonn `init(title, invalid?)` an lipéad agus an teachtaireacht díorthaithe. Féadhtar é a ghearradh arís nuair a athraítear teanga, agus fanann an t-ionchur reatha neamhathraithe.
- Féadann cnaipe seachtrach `start()` a ghearradh chun eagarthóireacht a thosú. Gair `unmount()` nuair a fhágfar an leathanach.

Nuair a chuirtear roinnt boscaí ionchuir isteach le chéile, is féidir `editForm` de [EditRow](https://webc.site/zh/ui/EditRow) a úsáid chun an fhoirm a fhostú ar leathanach ar leith.
