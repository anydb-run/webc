# Lwytho geiriaduron ar dda a diweddaru cydrannau yn eu lle wrth newid iaith

Mae cydrannau'n tanysgrifio i destunau trwy `$i18n`. Mae nifer o gydrannau'n rhannu'r iaith gyfredol, ac mae tabiau un tarddiad yn cyd-destun trwy `BroadcastChannel`. Os oes angen botwm dewis iaith, defnyddiwch ef gyda [I18n](../../../I18n/i18n/zh/README.md).

## Newid iaith

Caiff safleoedd WebC a rhagolwg annibynnol eu hanesodi'n awtomatig. Pan fyddwch yn cyfuno ap eich hun, gosodwch restr yr ieithoedd a'r iaith ffynhonnell cyn mowntio cydrann. Os caiff y trydydd paramedr ei gadael, mae `init` yn canfod yr iaith cychwynnol yn awtomatig.

```js
const lang_li = ['zh', 'en']
const unLang = init(lang_li, 'zh')
const un = onLang((lang) => {
  document.documentElement.lang = lang
})
setLang('en')
```

- Pan fydd yr ap yn gorffen, galwch `un()` yn gyntaf i ddiddymu eich tanysgrifiad eich hun, yna galwch `unLang()` i gau'r sianel rhwng tabiau, glanhau'r cudeig a stopio'r cyd-destun geiriadur. Ar ôl anfonio eto, ni chaiff y ffwythiant glanhau hynny gau'r enghraifft newydd.
- `init(lang_li, source, initial?)`: gosodwch restr yr ieithoedd sydd ar gael a'r iaith ffynhonnell; os caiff `initial` ei gadael, canfyddir yn awtomatig; dychwela ffwythiant glanhau. Os caiff ei alw heb baramedrau, stopia wrando, cau'r sianel a chlirio'r cudeig.
- `LANG` a `LANG_LI` yw'r iaith gyfredol a'r restr o ieithoedd sydd ar gael, yn y drefn honno.
- `langDetect(lang_li, source, candidate?)` yn cyfateb yn dilynol i'r iaith a benodwyd, y cudeig leol, dewisiadau'r porwr, ac yna'n dychwelyd i'r iaith ffynhonnell neu'r eitem gyntaf yn y restr.
- `onLang(fn)` yn alw `fn` unwaith ar unwaith pan fydd iaith eisoes ar gael. Wrth ddad-mowntio, galwch y `un()` a ddychwelir.
- `setLang(code)` yn diweddaru'r iaith gyfredol ac yn hysbysu tanysgrifwyr. Os gosodir yr un iaith eto, ni chaiff ei diweddaru.

## Testun cydrannau

```js
const un = $i18n((copy, failed) => {
  $txt(tip, has_error ? failed : copy)
})
```

Mae `$i18n` yn angen prosesir cyfansoddwr WebC. Mae paramedrau'r galwad yn cyfateb i allweddau `_.nt` iaith ffynhonnell y gydran. Wrth ddad-mowntio, galwch `un()`. Ar adeg rhedeg, anwybyddir ceisiadau hen a dychwela cyn newid iaith neu ar ôl dad-mowntio. Os methu'r cais cyfredol, cadwyd y testun a ddangoswyd eisoes, allynnir y camgymeriad i'r console, a chlirir y cudeig methiant. Gellir gofyn eto pan fyddwch yn llwytho'r iaith hon tro nesaf. Mae cydrannau a osodwyd yn uniongyrchol neu a fewnforiwyd o CDN eisoes wedi'u cyfansoddi.

## Ffyrdd llwytho

- I'r safle cyfan, defnyddiwch `setPacks(prefix, hash_li)`; mae trefn `hash_li` yn cyfateb i restr yr ieithoedd. Mae `setProdLoad(load)` yn cofrestru llwythwr arloesol; mae `load(code)` yn dychwelyd Promise a ddatgysylltir i fwrdd dau ddimensiwn wedi'i drefnu'n ôl rhif y gydran, lle mae eitemau pob cydran wedi'u trefnu'n ôl trefn y cyfansoddiad. Bydd cofrestru eto yn glirio cudeig pecynnau ieithol y safle cyfan.
- Mae `langWait(code)` yn rhaglwytho pecyn ieithol y safle cyfan. Mae'n darllen o'r cudeig yn ôl canlyniad cyfateb yr iaith; os methu llwytho, mae'n taflu camgymeriad. Yn y modd datblygu, mae mewnforio `devWait(comp_key, code)` o `$i18n/dev.js` yn rhaglwytho geiriadur cydran unigol.
- Mae `i18nReg(comp_id, apply)` yn tanysgrifio i geiriadur y safle cyfan; `i18nComp(meta_url, source, lang_li, base_rel, apply)` yn tanysgrifio i geiriadur cydran annibynnol; `i18nDemo(source, lang_li, prefix, hash_li, apply)` yn tanysgrifio i geiriadur arddangos ar-lein. Mae'r tri ohonynt yn dychwelyd ffwythiant glanhau, ac mae `apply` yn derbyn fwrdd neu wrthrych o eitemau sy'n cyfateb i'r gydran.
- Mae `@webc.site/ui/$i18n/dev.js` hefyd yn allforio `i18nDev(key, apply)`, `i18nDevDrop(key)`, `devWait(key, code)` a `devWatch(path, refresh = i18nDevDrop)`. Mae `devWatch` yn dychwelyd ffwythiant stopio ac mae'n cau'r llif digwyddiadau'n awtomatig pan fydd y dudalen yn cael ei chuddio. Mae cod ffynhonnell cydrannau yn defnyddio `$i18n` yn gyson; mae'r cyfansoddwr datblygu yn dewis porth y datblygu'n awtomatig, ac nid yw'r fersiwn lawrlwytho na'r fersiwn CDN yn cynnwys rhesymeg diweddaru poeth.
