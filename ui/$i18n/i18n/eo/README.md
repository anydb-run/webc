# Ŝarĝi la vortaron laŭbezone, kaj ĝisdatigi la komponanton surloke dum lingvoŝanĝo

La komponanto abonas la tekston per `$i18n`. Pluraj komponantoj dividas la nunan lingvon, kaj samdomaj folioj sinĝinkronigas per `BroadcastChannel`. Se necesas butono por elekti lingvon, uzu ĝin kune kun [I18n](../../../I18n/i18n/zh/README.md).

## Ŝanĝi la lingvon

WebC-retejoj kaj memstaraj antaŭrigardoj aŭtomate iniciatiĝas. Se vi mem kunmetas aplikaĵon, difinu la lingvolistojn kaj la fontlingvon antaŭ ol montri la komponanton. Se la tria parametro estas preterlasita, `init` aŭtomate detektas la komencajn lingvon.

```js
const lang_li = ['zh', 'en']
const unLang = init(lang_li, 'zh')
const un = onLang((lang) => {
  document.documentElement.lang = lang
})
setLang('en')
```

- Kiam la aplikaĵo fermiĝas, unue alvoku `un()` por nuligi vian abonon, poste alvoku `unLang()` por fermi la interfolian kanalon, purigi la bufron kaj ĉesigi la ligadon al la vortaro. Post ripeta iniciatado, la malnova puriga funkcio ne fermos la novan ekzemplon.
- `init(lang_li, source, initial?)`: difinu la disponeblan lingvoliston kaj la fontlingvon; se `initial` estas preterlasita, ĝi estas aŭtomate detektata; returnas purigan funkcion. Alvoko sen parametroj ĉesas aŭskulti, fermas la kanalon kaj malplenigas la bufron.
- `LANG` kaj `LANG_LI` estas respektive la nuna lingvo kaj la disponebla lingvolisto.
- `langDetect(lang_li, source, candidate?)` sinsekve provas la specifitan lingvon, la lokan konservadon kaj la preferojn de la retumilo; fine ĝi revenas al la fontlingvo aŭ al la unua elemento de la listo.
- `onLang(fn)` tuj alvokas la funkcion unufoje, se jam ekzistas lingvo. Ĉe malmuntado, alvoku la returnitan `un()`.
- `setLang(code)` ĝisdatigas la nunan lingvon kaj informas la abonantojn. Se la sama lingvo estas denove metita, nenio refreŝiĝas.

## Teksto de komponantoj

```js
const un = $i18n((copy, failed) => {
  $txt(tip, has_error ? failed : copy)
})
```

`$i18n` bezonas esti prilaborata de la WebC-kompililo. La parametroj de la revenofunkcio respondas al la ŝlosiloj de `_.nt` en la fontlingvo de la komponanto. Ĉe malmuntado, alvoku `un()`. Dum funkciado, malnovaj petoj, kiuj revenas antaŭ la lingvoŝanĝo aŭ post malmuntado, estas ignorataj. Se la nuna peto malsukcesas, la jam montrita teksto restas, la eraro estas presita en la konzolon, kaj la malsukcesa bufro estas forigita. La lingvo povas esti denove petata ĉe la sekva ŝarĝo. Komponantoj, kiuj estas rekte instalitaj aŭ importitaj el CDN, jam estas kompilitaj.

## Manieroj ŝarĝi

- Por la tuta retejo, uzu `setPacks(prefix, hash_li)`; la ordo de `hash_li` kongruas kun tiu de la lingvolisto. `setProdLoad(load)` registras ĝisdonan ŝarĝilon; `load(code)` returnas Promeson, kiu estas analizata al du-dimensia vektoro ordigita laŭ komponantnumeroj, kie la eniroj de ĉiu komponanto estas ordigitaj laŭ la kompila sinsekvo. Ripeta registrado malplenigas la bufron de lingvopakaĵoj de la tuta retejo.
- `langWait(code)` antaŭŝarĝas la lingvopakaĵon de la tuta retejo. Ĝi legas la bufron laŭ la rezulto de lingva kongruo kaj ĵetas eraron se la ŝarĝo malsukcesas. En evoluiga reĝimo, importu `devWait(comp_key, code)` el `$i18n/dev.js` por antaŭŝarĝi la vortaron de unu komponanto.
- `i18nReg(comp_id, apply)` abonas la vortaron de la tuta retejo; `i18nComp(meta_url, source, lang_li, base_rel, apply)` abonas la vortaron de memstara komponanto; `i18nDemo(source, lang_li, prefix, hash_li, apply)` abonas la vortaron de reta demonstraĵo. Ĉiuj tri returnas purigan funkcion, kaj `apply` ricevas la vektoron aŭ objekton de eniroj por la komponanto.
- `@webc.site/ui/$i18n/dev.js` ankaŭ eksportas `i18nDev(key, apply)`, `i18nDevDrop(key)`, `devWait(key, code)` kaj `devWatch(path, refresh = i18nDevDrop)`. `devWatch` returnas ĉesigan funkcion, kiu aŭtomate fermas la eventofluon kiam la paĝo estas kaŝita. La fontkodo de komponantoj unuece uzas `$i18n`; la evoluiga kompililo aŭtomate elektas la evoluigan enirejon, dum la elŝutebla kaj CDN-versioj ne enhavas logikon por varmaj ĝisdatigoj.
