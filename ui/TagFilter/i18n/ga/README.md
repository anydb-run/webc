# Roghnóir rolla anuas chun cárt a scagadh de réir leibhéil

Hiodrátaigh an roghnóir rolla anuas `.TagFilter` a chuir an freastalaí amach go díreach (struchtúr DOM `ui/Select`) ina `Select` idirghníomhach; tar éis leibhéal a roghnú, folaigh na `.TlCard` nach n-oireann laistigh den raon agus na `.TlYear` nach bhfuil aon chárta infheicthe iontu.

## Sampla úsáide

```js
// Tá .TagFilter agus .TlCard[data-tag] sa raon a chuir an leathanach amach go díreach nó a fhaightear trí chlónáil
const un = tagFilter(scope)
```

## Conbhinsiúin

- Is nóid roghanna iad `.Opt[data-val]`; más folamh `data-val`, ciallaíonn sé gach rud; is ainm an leibhéil é `.OptTxt`, agus is féidir `.OptMeta` a úsáid mar uimhir na bpost
- Is sluganna leibhéal iad na cáirtí `.TlCard[data-tag]`, arna scaradh le spásanna
- Ar ais feidhm díshuiteála; is féidir í a ghlao arís ar ábhar na drathair a clónáladh, agus déanfar scagadh neamhspleách ar gach ceann acu
