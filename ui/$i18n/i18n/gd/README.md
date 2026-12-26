# Luchdaich an clàr-ghearraidh a rèir feuma, agus ùraich a' cho-phàirt san àite nuair a thèid an cànan atharrachadh

Bidh co-phàirtean a' fo-sgrìobhadh don teacsa tro `$i18n`. Bidh co-phàirtean iomlan a' roinn a' chàin làithreach, agus bidh tabaichean den aon tùs a' sioncronachadh tro `BroadcastChannel`. Ma tha putan taghaidh cànan agad, cleachd e còmhla ri [I18n](../../../I18n/i18n/zh/README.md).

## Atharraich cànan

Thèid làraichean WebC agus ro-sheallaidhean neo-eisimeileach a thòiseachadh gu fèin-obrachail. Nuair a thogras tu aplacaid leat fhèin, suidhich liosta nan cànanan agus a' chànan tùsail mus ceangail thu na co-phàirtean. Ma thèid am pàramadair trì a leigeil seachad, bidh `init` a' lorg a' chànan tùsail gu fèin-obrachail.

```js
const lang_li = ['zh', 'en']
const unLang = init(lang_li, 'zh')
const un = onLang((lang) => {
  document.documentElement.lang = lang
})
setLang('en')
```

- Nuair a thèid an aplacaid a dhùnadh, glaoigh `un()` an toiseach gus do fho-sgrìobhadh fhèin a chur às, an uair sin glaoigh `unLang()` gus an sianal eadar-thabaichean a dhùnadh, an tasgadan a ghlanadh agus ceangal a' chlàr-ghearraidh a stad. Às dèidh tòiseachadh a-rithist, cha dhùin an gnìomh glanaidh a tha seinn am pròiseas ùr.
- `init(lang_li, source, initial?)`: Suidhich liosta nan cànanan rim faighinn agus a' chànan tùsail; ma thèid `initial` a leigeil seachad, thèid a lorg gu fèin-obrachail; thillidh e gnìomh glanaidh. Ma thèid a ghairm gun phàramadairean, thèid an èisteachd a stad, an sianal a dhùnadh agus an tasgadan a ghlanadh.
- `LANG` agus `LANG_LI` a' riochdachadh a' chàin làithreach agus liosta nan cànanan rim faighinn fa leth.
- `langDetect(lang_li, source, candidate?)` a' dèanamh co-fhreagairt ann an òrdugh ris a' chànan sònraichte, an stòras ionadail agus roghainnean a' bhrobhsair, agus an uair sin a' tilleadh chun a' chàin tùsail no a' chiad eileamaid san liosta.
- `onLang(fn)` a' glaoigh `fn` sa bhad aon uair ma tha cànan ann mu thràth. Nuair a thèid a dhì-cheangal, glaoigh an `un()` a thillidh e.
- `setLang(code)` a' ùrachadh a' chàin làithreach agus a' cur fios gu luchd-fo-sgrìobhaidh. Ma thèid an aon chànan a shuidheachadh a-rithist, cha bhithear a' dèanamh ùrachaidh.

## Teacsa co-phàirtean

```js
const un = $i18n((copy, failed) => {
  $txt(tip, has_error ? failed : copy)
})
```

Feumaidh co-dhèanadair WebC `$i18n` a phròiseasadh. Tha paramadairean a' ghairm-fhillte a' freagairt ri iuchraichean `_.nt` ann am prìomh chànan a' cho-phàirt. Nuair a thèid a dhì-cheangal, glaoigh `un()`. Aig àm ruith, thèid iarrtasan seann a thill mus do dh'atharraich e cànan no às dèidh dì-cheangail a leigeil seachad. Ma thèid an t-iarrtas làithreach a dhol am meadhan, cumaidh e an teacsa a chaidh a shealltainn mar-thà, sgrìobhaidh e an mearachd chun a' chonsail, agus glanaidh e an tasgadan a chaidh a dhèanamh. Faodar a iarraidh a-rithist an ath thuras a thèid a' chànan sin a luchdachadh. Tha co-phàirtean a chaidh a stàladh gu dìreach no a thoirt a-steach bho CDN air am pròiseasadh mar-thà.

## Dòighean luchdachaidh

- Airson an làrach gu lèir, cleachd `setPacks(prefix, hash_li)`, far a bheil òrdugh `hash_li` co-ionann ri liosta nan cànanan. Clàraich luchdaiche custom le `setProdLoad(load)`; thillidh `load(code)` Promise a thèid a fhuasgladh gu array dà-mheudach air a rèiteach a rèir àireamh a' cho-phàirt, le teirmean gach co-phàirt ann an òrdugh a' cho-dhèanaimh. Ma thèid a chlàradh a-rithist, thèid tasgadan phacaidhean cànan an làraich gu lèir a ghlanadh.
- `langWait(code)` a' ro-luchdachadh pacaid cànan an làraich gu lèir. Leughaidh e an tasgadan a rèir toradh co-fhreagairt a' chàin, agus ma thèid an luchdachadh a dhol air falbh, còmhrag e mearachd. Ann am modh leasachaidh, toir a-steach `devWait(comp_key, code)` bho `$i18n/dev.js` gus clàr-ghearraidh aon cho-phàirt a ro-luchdachadh.
- `i18nReg(comp_id, apply)` a' fo-sgrìobhadh do chlàr-ghearraidh an làraich gu lèir, `i18nComp(meta_url, source, lang_li, base_rel, apply)` a' fo-sgrìobhadh do chlàr-ghearraidh co-phàirt neo-eisimeileach, `i18nDemo(source, lang_li, prefix, hash_li, apply)` a' fo-sgrìobhadh do chlàr-ghearraidh taisbeanaidh air-loidhne. Thillidh an trì gnìomhan glanaidh, agus gheibh `apply` array no oideachd de theirmean a tha a' freagairt ris a' cho-phàirt.
- `@webc.site/ui/$i18n/dev.js` cuideachd a' às-mhalairt `i18nDev(key, apply)`, `i18nDevDrop(key)`, `devWait(key, code)` agus `devWatch(path, refresh = i18nDevDrop)`. Thillidh `devWatch` gnìomh stad a dhùnas an sruth tachartasan gu fèin-obrachail nuair a thèid an duilleag a falach. Bidh còd tùsail nan co-phàirtean uile a' cleachdadh `$i18n`; taghaidh co-dhèanadair leasachaidh an tùs-luchd leasachaidh gu fèin-obrachail, agus chan eil loidsig ùrachaidh teothachd anns an dreach a chaidh a luchdadh sìos no an dreach CDN.
