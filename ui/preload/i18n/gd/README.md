# Ro-luchdadh modail

`preload(loader)` a’ tilleadh `[load, peek]`. Chan tòisich an luchdadh gus an tèid `load()` a ghairm airson a’ chiad uair; bidh gairmean co-shìnte airson an aon mhodail a’ roinn aon Promise. Ma fhill e, bidh a’ ghairm nas àirde a’ tòiseachadh air an modail a luchdadh a-rithist. Tha `peek()` a’ tilleadh am modail a chaidh a luchdadh gu co-shìnte; mura h-eil e crìochnaichte fhathast, a’ tilleadh `undefined`.

`onIntent(button, load)` a’ ro-luchdadh nuair a thig am puter a-steach, nuair a thèid a bhrùthadh, no nuair a gheibh an t-uaireadair fòcas, agus a’ tilleadh gnìomh airson an claisneachd a chur dheth. Tha e air a mholadh dìreach am modail a ro-luchdadh, feitheamh gus am brùth an neach-cleachdaidh e mus iarrar dàta a’ ghnìomhachais, agus `lazyView` no `lazyDialog` a chleachdadh airson feitheamh agus ath-fheuchainn a shealltainn.

## Paramadairean is às-mhalairtean

- `loadCached(loader)` a’ tilleadh gnìomh luchdachaidh. Nuair a thèid a ghairm airson a’ chiad uair no ann an dòigh cho-shioncronach, co-roinnear an aon Promise; ma shoirbhicheas e, thèid an luach tasgaidh a thilleadh sa bhad, agus ma dh’fhàilligeas e, faodar feuchainn a-rithist. Tha seo freagarrach airson suidheachaidhean anns a bheil feum air co-phàirtean a chaidh a luchdachadh a cheangal gu co-shioncronach.
- `loadOnce(loader)` a’ tilleadh dìreach an gnìomh luchdaidh; freagarrach airson putanan agus bogsaichean-pop nach eil feum air a’ thoradh a leughadh gu co-shìnte. Bidh gairmean co-shìnte a’ roinn an aon Promise, agus faodar ath-fheuchainn ma fhill e.
- `preload(loader)`: `loader()` a’ tilleadh Promise no toradh aotramh modail a ghabhas feitheamh ris. Tha `load()` a’ tilleadh an Promise luchdaidh cho-roinnte; ma fhill an luchdadh, glanar an tasgadan gus an gabh ath-fheuchainn, agus tha `peek()` a’ tilleadh am modail a chaidh a chrìochnachadh.
- `onIntent(el, load)`: a’ cluinntinn thachartasan `pointerenter`, `pointerdown` agus `focus` air `el` agus a’ gairm `load()`, a’ tilleadh gnìomh airson an claisneachd a chur dheth. Nuair a thèid an tachartas a thògail, thèid mearachdan luchdaidh a leigeil seachad, ach faodar `load()` a ghairm a-rithist airson an luchdadh oifigeil agus mearachdan a làimhseachadh.
