# Lîstikvanê li gorî pêdiviyê bar bike; dema ziman tê guhertin, pêkhate li cihê xwe nûve dike

Pêkhate bi rêya `$i18n` ji naverokê abone dibin. Çend pêkhate zimana heyî parve dikin; tabên ji heman çavkaniyê bi `BroadcastChannel` re li hev tên anîn. Dema bişkojka hilbijartina ziman pêwîst be, bi [I18n](../../../I18n/i18n/zh/README.md) re bikerin.

## Guherandina ziman

Malperên WebC û pêşdîtinên serbixwe xweber dest pê dikin. Dema sepana xwe bi destan pêk tînî, berî pêkhateyan saz bikin, lîsteya ziman û zimana çavkanî saz bikin. Ger parametreya sêyem neyê dayîn, `init` zimana destpêkê xweber vedibîne.

```js
const lang_li = ['zh', 'en']
const unLang = init(lang_li, 'zh')
const un = onLang((lang) => {
  document.documentElement.lang = lang
})
setLang('en')
```

- Dema sepan tê rawestandin, pêşî `un()` bibinin da ku aboneyiya xwe betal bikin; paşê `unLang()` bibinin da ku kanala di navbera taban de bigirin, bîranînê paqij bikin û girêdana lîstikvanê rawestînin. Piştî destpêkirina dubare, fonksiyona paqijkirinê ya kevn nimûneya nû nagire.
- `init(lang_li, source, initial?)`: Lîsteya zimanên berdest û zimana çavkanî saz dike; ger `initial` neyê dayîn, ew xweber tê tespîtkirin û fonksiyoneke paqijkirinê vedigere. Gazîbûna bê parametre guhertinê rawestîne, kanala digire û bîranînê vala dike.
- `LANG` û `LANG_LI` bi rêzê zimana heyî û lîsteya zimanên berdest in.
- `langDetect(lang_li, source, candidate?)` bi rêzê zimana diyarkirî, depoya herêmî û tercîhên gerokê dinirxîne; di dawiyê de vedigere zimana çavkanî an jî hêmanê yekem ê lîsteyê.
- `onLang(fn)` dema zimanek hebe, zû carekê gazî dike. Dema rakirinê, `un()` ya ku vedigere, gazî bikin.
- `setLang(code)` zimana heyî nûve dike û aboneyan agahdar dike. Ger heman ziman dubare were danîn, nûvekirin çênabe.

## Naveroka pêkhateyan

```js
const un = $i18n((copy, failed) => {
  $txt(tip, has_error ? failed : copy)
})
```

`$i18n` pêdivî bi kompîlatora WebC heye. Parametreya callbackê bi mifteyên `_.nt` yên zimana çavkanî ya pêkhateyê re têkildar e. Dema rakirinê `un()` gazî bikin. Di dema xebatê de, daxwazên kevn ên berî guherandina ziman an piştî rakirinê têne paşguhkirin. Ger daxwaza heyî têk biçe, naveroka nîşandayî tê parastin, xeletî di konsolê de tê derxistin û bîranîna têkçûyî tê paqijkirin. Di barandina wê zimanê paşîn de dikare ji nû ve daxwaz were kirin. Pêkhateyên ku rasterast tên sazkirin an ji CDN tên importkirin, berê hatine kompîlkirin.

## Awayên barandinê

- Ji bo tevahiya malperê `setPacks(prefix, hash_li)` bikar bînin; rêza `hash_li` bi lîsteya zimanan re li hev tê. `setProdLoad(load)` barînerê xwerû qeyd dike; `load(code)` Promise vedigere ku wekî rêzeke du-rehendî ya li gorî hejmarên pêkhateyan tê çareserkirin, û têkildarên her pêkhateyê li gorî rêza kompîlasyonê rêzkirî ne. Qeydkirina ji nû ve bîranîna pakêtên ziman ên tevahiya malperê vala dike.
- `langWait(code)` pakêtên ziman ên tevahiya malperê pêşbar dike. Ew li gorî encamên hevahengkirina ziman bîranînê dixwîne; ger barandin têk biçe, xeletiyekê derdixe. Di moda pêşxistinê de, ji `$i18n/dev.js` `devWait(comp_key, code)` were importkirin da ku lîstikvanê yek pêkhateyê pêşbar bike.
- `i18nReg(comp_id, apply)` ji lîstikvanê tevahiya malperê abone dibe; `i18nComp(meta_url, source, lang_li, base_rel, apply)` ji lîstikvanê pêkhateya serbixwe abone dibe; `i18nDemo(source, lang_li, prefix, hash_li, apply)` ji lîstikvanê nîşandana serhêl abone dibe. Her sê fonksiyoneke paqijkirinê vedigerînin; `apply` rêze an objeya têkildaran a pêkhateyê werdigire.
- `@webc.site/ui/$i18n/dev.js` herwiha `i18nDev(key, apply)`, `i18nDevDrop(key)`, `devWait(key, code)` û `devWatch(path, refresh = i18nDevDrop)` derdixe. `devWatch` fonksiyoneke rawestandinê vedigere û dema rûpel veşartî dibe, herikîna bûyeran xweber digire. Koda çavkaniyê ya pêkhateyan bi yekrengî `$i18n` bikar tîne; kompîlatora pêşxistinê xweber ketina pêşxistinê hilbijêre. Guhertoyên daxistinê û CDNê mantiqa nûvekirina germ nahewînin.
