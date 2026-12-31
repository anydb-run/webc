# Réamh-lódáil modúil

`preload(loader)` a thugann ar ais `[load, peek]`. Ní thosaíonn an lódáil go dtí an chéad ghlaonna ar `load()`, agus roinneann glaonna comhthreomhara ar an modúl céanna an t-aon Promise amháin. Má theipeann, lódáiltear an modúl arís leis an gcéad ghlaonna eile. Tugann `peek()` ar ais go sioncróneach an modúl atá lódáilte; mura bhfuil sé críochnaithe fós, tugann sé `undefined` ar ais.

`onIntent(button, load)` a dhéanann réamh-lódáil nuair a théann an pointeoir isteach, nuair a bhrúnnar, nó nuair a fhócas meirgheirbheoir, agus a thugann ar ais fheidhm chun an t-éisteacht a bhriseadh. Moltar modúil a réamh-lódáil amháin, fanacht go gcliceálfaidh an t-úsáideoir sula n-iarrfar sonraí gnó, agus `lazyView` nó `lazyDialog` a úsáid chun an stát fanachta agus an rogha athiarrachta a thaispeáint.

## Paraiméadair agus aschur

- Tugann `loadCached(loader)` fheidhm luchtaithe ar ais. Nuair a thugtar glaoch air den chéad uair nó nuair a thugtar glaonna comhuaineacha, roinneann sé an Promise céanna; nuair a éiríonn leis, tugann sé an luach taisce ar ais go comhuaineach, agus má theipeann air, is féidir triail a dhéanamh arís. Tá sé oiriúnach do chásanna ina bhfuil gá le comhpháirteanna a luchtaithe cheana a chur le chéile go comhuaineach.
- `loadOnce(loader)` a thugann an fheidhm lódála amháin ar ais, atá oiriúnach do chnaipeanna agus pop-ups nach dteastaíonn uathu toradh an lódála a léamh go sioncróneach. Roinneann glaonna comhthreomhara an t-aon Promise amháin, agus is féidir athiarracht a dhéanamh i gcás teip.
- `preload(loader)`: tugann `loader()` ar ais Promise nó toradh allais modúil is féidir fanacht leis. Tugann `load()` ar ais an Promise lódála comhroinnte; i gcás teip lódála, baintear an taisceadh chun iarracht eile a dhéanamh, agus tugann `peek()` ar ais an modúl atá críochnaithe.
- `onIntent(el, load)`: éistíonn sé le himeachtaí `pointerenter`, `pointerdown` agus `focus` ar `el` agus glaonn sé `load()`, agus tugann sé ar ais fheidhm chun an t-éisteacht a bhriseadh. Nuair a bheidh imeacht spreagtha, déanfar neamhaird ar earráid lódála; is féidir `load()` a ghlaonadh arís don lódáil fhíor agus earráid a láimhseáil.
