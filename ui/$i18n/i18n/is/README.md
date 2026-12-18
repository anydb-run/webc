# Hleður orðabækur eftir þörfum og uppfærir íhluti á staðnum þegar tungumáli er skipt

Íhlutir gerast áskrifendur að textanum í gegnum `$i18n`. Fleiri íhlutir deila núverandi tungumáli og flipar af sama uppruna samstillast með `BroadcastChannel`. Þegar þörf er á tungumálavalhnappi skal nota þetta ásamt [I18n](../../../I18n/i18n/zh/README.md).

## Skipta um tungumál

WebC-síður og sjálfstæðar forskoðanir frumstilla sig sjálfkrafa. Þegar forrit er sett saman handvirkt skal stilla tungumálalistann og upprunatungumálið áður en íhlutir eru festir. Ef þriðja færibreytunni er sleppt greinir `init` upphafstungumálið sjálfkrafa.

```js
const lang_li = ['zh', 'en']
const unLang = init(lang_li, 'zh')
const un = onLang((lang) => {
  document.documentElement.lang = lang
})
setLang('en')
```

- Þegar forritinu er lokað skal fyrst kalla `un()` til að segja upp eigin áskrift og síðan kalla `unLang()` til að loka samskiptarásum milli flipa, hreinsa skyndiminni og stöðva tengingu við orðabækurnar. Eftir endurtekið frumstillingu loka gömlu hreinsiföllin ekki nýju eintökunum.
- `init(lang_li, source, initial?)`: Stillir listann yfir tiltæk tungumál og upprunatungumálið; ef `initial` er sleppt er það greint sjálfkrafa og fallið skilar hreinsifalli. Ef fallið er kallað án færibreytna stöðvar það hlustun, lokar rásum og tæmir skyndiminni.
- `LANG` og `LANG_LI` eru annars vegar núverandi tungumál og hins vegar listinn yfir tiltæk tungumál.
- `langDetect(lang_li, source, candidate?)` prófar í röð tiltekið tungumál, staðbundið geymslupláss og vafraívilnanir og fellur að lokum aftur til upprunatungumálsins eða fyrsta atriðisins í listanum.
- `onLang(fn)` kallar `fn` strax einu sinni ef tungumál er þegar til staðar. Við afmáningu skal kalla `un()` sem fallið skilar.
- `setLang(code)` uppfærir núverandi tungumál og tilkynnir áskrifendum. Ef sama tungumálið er stillt aftur verður engin endurnýjun.

## Texti í íhlutum

```js
const un = $i18n((copy, failed) => {
  $txt(tip, has_error ? failed : copy)
})
```

`$i18n` þarf að vera meðhöndlað af WebC-samþættinum. Færibreytur afturkallsins samsvara lyklum í `_.nt` í upprunatungumáli íhlutarins. Við afmáningu skal kalla `un()`. Á keyrslutíma eru gömlum fyrirspurnum sem koma aftur fyrir tungumálaskipti eða eftir afmáningu hunsaðar. Ef núverandi fyrirspurn mistekst er fyrri texti haldinn, villan skráð á stjórnborðið og misteknu skyndiminni eytt. Þegar tungumálið er hlaðið næst má senda nýja fyrirspurn. Íhlutir sem eru settir upp beint eða innfluttir frá CDN eru þegar samþættir.

## Hleðsluaðferðir

- Fyrir alla síðuna er notað `setPacks(prefix, hash_li)`, þar sem röð `hash_li` samsvarar tungumálalistanum. `setProdLoad(load)` skráir sérsniðinn hleðslutæki; `load(code)` skilar Promise sem leysist í tvívíða fylki raðað eftir númerum íhlutanna, þar sem liðir hvers íhlutar eru raðaðir eftir samþættunarreglu. Endurskráning tæmir skyndiminni tungumálapakka allrar síðunnar.
- `langWait(code)` hleður fyrir tungumálapakka allrar síðunnar. Það les skyndiminnið samkvæmt samsvörun tungumáls og kastar villu ef hleðslan mistekst. Í þróunarstillingu er `devWait(comp_key, code)` innflutt úr `$i18n/dev.js` til að hlaða fyrir orðabók eins íhlutar.
- `i18nReg(comp_id, apply)` gerist áskrifandi að orðabók allrar síðunnar, `i18nComp(meta_url, source, lang_li, base_rel, apply)` gerist áskrifandi að orðabók sjálfstæðs íhlutar og `i18nDemo(source, lang_li, prefix, hash_li, apply)` gerist áskrifandi að orðabók sýningar á netinu. Öll þrjú skila hreinsifalli og `apply` tekur við fylki eða hlut með liðum íhlutarins.
- `@webc.site/ui/$i18n/dev.js` útflýtir einnig `i18nDev(key, apply)`, `i18nDevDrop(key)`, `devWait(key, code)` og `devWatch(path, refresh = i18nDevDrop)`. `devWatch` skilar stöðvunarfalli sem lokar atburðastreyminu sjálfkrafa þegar síðan er falin. Upprunakóði íhluta notar allur `$i18n`; þróunarsamþættirinn velur sjálfkrafa þróunarinnganginn, en niðurhals- og CDN-útgáfurnar innihalda enga logík fyrir heita uppfærslu.
