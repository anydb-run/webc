# Pakia dikshonari kadiri inavyohitajika, na sasisha vijenzi mahali pake wakati wa kubadilisha lugha

Vijenzi hujisajili kwa maandishi kupitia `$i18n`. Vijenzi vingi hugawania lugha ya sasa; tabu za chanzo kilekile hupatanishwa kupitia `BroadcastChannel`. Tumia pamoja na [I18n](../../../I18n/i18n/zh/README.md) unapohitaji kitufe cha kuchagua lugha.

## Kubadilisha lugha

Tovuti za WebC na vionjo huru hujizindua kiotomatiki. Unapounganisha programu mwenyewe, weka orodha ya lugha na lugha ya chanzo kabla ya kuweka kijenzi. Ikiwa parameta ya tatu haijatolewa, `init` hutambua kiotomatiki lugha ya awali.

```js
const lang_li = ['zh', 'en']
const unLang = init(lang_li, 'zh')
const un = onLang((lang) => {
  document.documentElement.lang = lang
})
setLang('en')
```

- Unaposimama, kwanza itumie `un()` kufuta usajili wake, kisha itumie `unLang()` kufunga njia kati ya tabu, kufuta kumbukumbu na kusitisha uunganishaji wa dikshonari. Baada ya kuanzisha upya, kazi ya zamani ya kufuta haitafunga toleo jipya.
- `init(lang_li, source, initial?)`: Huweka orodha ya lugha zinazopatikana na lugha ya chanzo; ikiwa `initial` haijatolewa, hutambua kiotomatiki, na hurudisha kazi ya kufuta. Kuita bila parameta huzima usikilizaji, hufunga njia na hufuta kumbukumbu.
- `LANG` na `LANG_LI` ni lugha ya sasa na orodha ya lugha zinazopatikana, mtawalia.
- `langDetect(lang_li, source, candidate?)` hulinganisha kwa mpangilio lugha iliyowekwa, kumbukumbu ya ndani, na mipangilio ya kivinjari, kisha hatimaye hurudi kwenye lugha ya chanzo au kipengele cha kwanza cha orodha.
- `onLang(fn)` huita `fn` mara moja ikiwa lugha tayari ipo. Wakati wa kufuta, itumie `un()` inayorudishwa.
- `setLang(code)` husasisha lugha ya sasa na kuwajulisha wajasajili. Kuweka tena lugha ileile haitasasisha tena.

## Maandishi ya kijenzi

```js
const un = $i18n((copy, failed) => {
  $txt(tip, has_error ? failed : copy)
})
```

`$i18n` inahitaji kuchakuliwa na kikokotoo cha WebC. Parameta za kuita tena zinalingana na vitufe vya `_.nt` katika lugha ya chanzo ya kijenzi. Wakati wa kufuta, itumie `un()`. Wakati wa uendeshaji, ombi zamani yaliyorudi kabla ya kubadilisha lugha au baada ya kufutwa huzingishwa. Ombi la sasa likishindwa, maandishi yaliyoonyeshwa hubaki, hitilafu huandikwa kwenye kibanda, na kumbukumbu iliyoshindwa hufutwa. Ombi linaweza kufanywa tena wakati wa kupakia lugha hiyo mara nyingine. Vijenzi vilivyowekwa moja kwa moja au vilivyolengwa kutoka CDN tayari vimekokotolewa.

## Njia za kupakia

- Kwa tovuti nzima, tumia `setPacks(prefix, hash_li)`, ambapo mpangilio wa `hash_li` huendelea na orodha ya lugha. `setProdLoad(load)` husajili kipakiaji maalumu; `load(code)` hurudisha Promise inayotatuliwa kuwa mfululizo wa mifumo miwili unaopangwa kwa namba ya kijenzi, na kila kijenzi kina vigezo vilivyopangwa kwa mpangilio wa ukokotoaji. Kusajili upya hufuta kumbukumbu ya vifurushi vya lugha vya tovuti nzima.
- `langWait(code)` hupakia mapema vifurushi vya lugha vya tovuti nzima. Haisoma kumbukumbu kulingana na matokeo ya kulinganisha lugha, na ikishindwa kupakia hutoa hitilafu. Katika hali ya maendeleo, uagize `devWait(comp_key, code)` kutoka `$i18n/dev.js` ili kupakia mapema dikshonari ya kijenzi kimoja.
- `i18nReg(comp_id, apply)` hujisajili kwa dikshonari ya tovuti nzima; `i18nComp(meta_url, source, lang_li, base_rel, apply)` hujisajili kwa dikshonari ya kijenzi huru; `i18nDemo(source, lang_li, prefix, hash_li, apply)` hujisajili kwa dikshonari ya onyesho la mtandaoni. Zote huzurudisha kazi ya kufuta; `apply` hupokea mfululizo au kitu cha vigezo vinavyolingana na kijenzi.
- `@webc.site/ui/$i18n/dev.js` pia hutoa `i18nDev(key, apply)`, `i18nDevDrop(key)`, `devWait(key, code)` na `devWatch(path, refresh = i18nDevDrop)`. `devWatch` hurudisha kazi ya kuzima, na hufunga mtiririko wa matukio kiotomatiki ukurasa unapofichwa. Msimbo wa chanzo wa vijenzi hutumia `$i18n` kwa pamoja; kikokotoo cha maendeleo huchagua kiotomatiki sehemu ya kuingia ya maendeleo, huku toleo lililopakiwa na toleo la CDN zikikosa mantiki ya masasisho ya joto.
