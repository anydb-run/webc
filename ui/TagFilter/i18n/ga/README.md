# Roghnóir rolla anuas chun cárt a scagadh de réir leibhéil

Hiodrátaigh an roghnóir rolla anuas `.TagFilter` a chuir an freastalaí amach go díreach (struchtúr DOM `ui/Select`) ina `Select` idirghníomhach; tar éis leibhéal a roghnú, folaigh na `.TlCard` nach n-oireann laistigh den raon agus na `.TlYear` nach bhfuil aon chárta infheicthe iontu.

## Príomhphointí comhtháthaithe

Cuir an nod fréamhach a chuimsíonn an barra scagaire agus cártaí na líne ama isteach in `tagFilter(scope)`. Ní dhéanann an scagaire difear ach don chomhpháirt sin. Ceangail an príomhbharr agus an tarraiceán uair amháin gach ceann acu, agus nuair a scriostar iad, glaoigh ar fheidhm ghlantacháin aonair gach ceann acu. Is féidir an dara paraméadar roghnach a úsáid chun luach an chlib a roghnaítear ar dtús a shonrú; má fhágtar ar lár é, roghnaítear gach clib.

## Sampla úsáide

```js
// Tá .TagFilter agus .TlCard[data-tag] sa raon a chuir an leathanach amach go díreach nó a fhaightear trí chlónáil
const un = tagFilter(scope)
```

## Conbhinsiúin

- Is nóid roghanna iad `.Opt[data-val]`; más folamh `data-val`, ciallaíonn sé gach rud; is ainm an leibhéil é `.OptTxt`, agus is féidir `.OptMeta` a úsáid mar uimhir na bpost
- Is sluganna leibhéal iad na cáirtí `.TlCard[data-tag]`, arna scaradh le spásanna
- Ar ais feidhm díshuiteála; is féidir í a ghlao arís ar ábhar na drathair a clónáladh, agus déanfar scagadh neamhspleách ar gach ceann acu
