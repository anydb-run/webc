# Laai woordeboeke na behoefte; werk komponente ter plekke by wanneer taal gewissel word

Komponente teken in by die vertaalde teks deur middel van `$i18n`. Verskeie komponente deel dieselfde huidige taal, en oorsprong-ooreenstemmende oortjies word deur `BroadcastChannel` gesinchroniseer. Wanneer 'n taalselekteerknoppie nodig is, gebruik dit saam met [I18n](../../../I18n/i18n/zh/README.md).

## Wissel taal

WebC-webwerwe en onafhanklike voorskoue word outomaties geïnitialiseer. Wanneer jy jou eie toepassing saamstel, stel die taallys en brontaal in voordat jy komponente koppel. Indien die derde parameter weggelaat word, bepaal `init` outomaties die aanvanklike taal.

```js
const lang_li = ['zh', 'en']
const unLang = init(lang_li, 'zh')
const un = onLang((lang) => {
  document.documentElement.lang = lang
})
setLang('en')
```

- Wanneer die toepassing afgesluit word, roep eers `un()` aan om jou eie intekening te kanselleer, en roep daarna `unLang()` aan om die kanaal tussen oortjies te sluit, die kas te skoonmaak en woordeboekbinding te stop. Ná herhaalde initialisering sluit die ou skoonmaakfunksie nie die nuwe instansie nie.
- `init(lang_li, source, initial?)`: Stel die beskikbare taallys en brontaal in. Indien `initial` weggelaat word, word dit outomaties bepaal; die funksie gee 'n skoonmaakfunksie terug. Indien dit sonder parameters aangeroep word, stop dit die monitering, sluit die kanaal en maak die kas leeg.
- `LANG` en `LANG_LI` is onderskeidelik die huidige taal en die beskikbare taallys.
- `langDetect(lang_li, source, candidate?)` pas eers die gespesifiseerde taal, dan die plaaslike berging en daarna die blaaiervoorkeur; laastens val dit terug op die brontaal of die eerste item in die lys.
- `onLang(fn)` roep die funksie onmiddellik een keer wanneer daar reeds 'n taal beskikbaar is. Roep die teruggegee `un()` aan wanneer jy die intekening onttrek.
- `setLang(code)` werk die huidige taal by en inlig intekenare. Indien dieselfde taal herhaaldelik ingestel word, word dit nie opgedateer nie.

## Komponentteks

```js
const un = $i18n((copy, failed) => {
  $txt(tip, has_error ? failed : copy)
})
```

`$i18n` moet deur die WebC-kompilator verwerk word. Die terugroeiparameter stem ooreen met die sleutel van die komponent se brontaal `_.nt`. Roep `un()` aan wanneer jy die intekening onttrek. Tydens uitvoering word ou versoek wat vóór 'n taalskakeling of eers ná onttrekking teruggegee word, geïgnoreer. Indien die huidige versoek misluk, word die reeds vertoonde teks behou, word die fout na die konsole uitgevoer en word die mislukte kaska uitgewis. Die taal kan by die volgende laai weer aangevra word. Komponente wat direk geïnstalleer of vanaf 'n CDN ingevoer word, is reeds gekompileer.

## Laaimeetodes

- Gebruik `setPacks(prefix, hash_li)` vir die hele webwerf; die volgorde van `hash_li` stem met die taallys ooreen. `setProdLoad(load)` registreer 'n pasgemaakte laaier. `load(code)` gee 'n Promise terug wat ontpak word tot 'n tweedimensionele reeks volgens komponentnommers, waar elke komponent se inskrywings volgens die kompilasievolgorde gerangskik is. Herregistrasie maak die hele webwerf se taalpakketaanhegting leeg.
- `langWait(code)` laai die hele webwerf se taalpakketaanhegting vooraf. Dit lees die kaska volgens die taaltoepasingsresultaat en gooi 'n fout indien die laai misluk. In ontwikkelingsmodus, invoer `devWait(comp_key, code)` vanaf `$i18n/dev.js` om die woordeboek van 'n enkele komponent vooraf te laai.
- `i18nReg(comp_id, apply)` teken in by die hele webwerf se woordeboek; `i18nComp(meta_url, source, lang_li, base_rel, apply)` teken in by die woordeboek van 'n onafhanklike komponent; `i18nDemo(source, lang_li, prefix, hash_li, apply)` teken in by die woordeboek van 'n aanlyn demonstrasie. Al drie gee 'n skoonmaakfunksie terug, en `apply` ontvang die reeks of objek met inskrywings wat by die komponent hoort.
- `@webc.site/ui/$i18n/dev.js` voer ook `i18nDev(key, apply)`, `i18nDevDrop(key)`, `devWait(key, code)` en `devWatch(path, refresh = i18nDevDrop)` uit. `devWatch` gee 'n stopfunksie terug en sluit die gebeurtenisstroom outomaties wanneer die bladsy versteek word. Komponentbronne gebruik almal `$i18n`; die ontwikkelingskompilator kies outomaties die ontwikkelingsingang. Die afgelaaiwe en CDN-weergawes bevat nie logika vir warm opdaterings nie.
