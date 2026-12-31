# Laad woordenboeken op afroep en werk de component ter plekke bij bij het wisselen van taal

De component abonneert zich op teksten via `$i18n`. Meerdere componenten delen de huidige taal; tabbladen van dezelfde oorsprong worden gesynchroniseerd via `BroadcastChannel`. Gebruik dit in combinatie met [I18n](../../../I18n/i18n/zh/README.md) wanneer een taalkeuzeknop nodig is.

## Taal wisselen

WebC-sites en onafhankelijke previews worden automatisch geïnitialiseerd. Stelt u bij het zelf samenstellen van een applicatie de taallijst en de brontaal in vóór het koppelen van de componenten. Wordt de derde parameter weggelaten, dan detecteert `init` automatisch de initiële taal.

```js
const lang_li = ['zh', 'en']
const unLang = init(lang_li, 'zh')
const un = onLang((lang) => {
  document.documentElement.lang = lang
})
setLang('en')
```

- Bij het afsluiten van de applicatie roept u eerst `un()` aan om uw eigen abonnement te annuleren, en vervolgens `unLang()` om het intertabkanaal te sluiten, de cache op te schonen en de woordenboekbinding te stoppen. Na herinitialisatie sluiten de oude opruimfuncties de nieuwe instantie niet.
- `init(lang_li, source, initial?)`: stelt de beschikbare taallijst en de brontaal in. Wordt `initial` weggelaten, dan wordt deze automatisch gedetecteerd. Geeft een opruimfunctie terug. Een aanroep zonder parameters stopt de monitoring, sluit het kanaal en leegt de cache.
- `LANG` en `LANG_LI` zijn respectievelijk de huidige taal en de beschikbare taallijst.
- `langDetect(lang_li, source, candidate?)` matcht achtereenvolgens de opgegeven taal, de lokale opslag en de taalkenmerkvoorkeur van de browser, en valt uiteindelijk terug op de brontaal of het eerste item in de lijst.
- `onLang(fn)` roept de functie onmiddellijk één keer aan als er al een taal beschikbaar is. Roep bij het ontkoppelen de teruggegeven `un()` aan.
- `setLang(code)` werkt de huidige taal bij en informeert de abonnees. Het opnieuw instellen van dezelfde taal triggers geen verversing.

## Componentteksten

```js
const un = $i18n((copy, failed) => {
  $txt(tip, has_error ? failed : copy)
})
```

`$i18n` vereist verwerking door de WebC-compiler. De parameters van de callback komen overeen met de sleutels van `_.nt` in de brontaal van de component. Roep bij het ontkoppelen `un()` aan. De runtime negeert verouderde verzoeken die vóór het wisselen van taal of na ontkoppeling zijn geretourneerd. Mislukt het huidige verzoek, dan blijven de reeds weergegeven teksten behouden, wordt de fout naar de console geschreven en wordt de mislukte cache opgeschoond. Bij de volgende keer dat die taal wordt geladen, kan het verzoek opnieuw worden gedaan. Componenten die rechtstreeks geïnstalleerd of via CDN geïmporteerd zijn, zijn al gecompileerd.

## Laadmethode

- Gebruik voor de hele site `setPacks(prefix, hash_li)`; de volgorde van `hash_li` komt overeen met de taallijst. `setProdLoad(load)` registreert een aangepaste lader; `load(code)` geeft een Promise terug die wordt opgelost tot een tweedimensionale array gerangschikt per componentnummer, waarbij de termen van elke component in compilatievolgorde staan. Nieuwe registratie leegt de cache van alle sitebrede taalpakketten.
- `langWait(code)` laadt sitebrede taalpakketten vooraf. Het leest de cache op basis van het taalmatchresultaat en gooit een fout bij mislukken. In de ontwikkelmodus importeert u `devWait(comp_key, code)` uit `$i18n/dev.js` om het woordenboek van een enkele component vooraf te laden.
- `i18nReg(comp_id, apply)` abonneert zich op het sitebrede woordenboek; `i18nComp(meta_url, source, lang_li, base_rel, apply)` abonneert zich op het woordenboek van een onafhankelijke component; `i18nDemo(source, lang_li, prefix, hash_li, apply)` abonneert zich op het woordenboek van een online demonstratie. Alle drie geven een opruimfunctie terug; `apply` ontvangt de array of het object met termen voor de betreffende component.
- `@webc.site/ui/$i18n/dev.js` exporteert ook `i18nDev(key, apply)`, `i18nDevDrop(key)`, `devWait(key, code)` en `devWatch(path, refresh = i18nDevDrop)`. `devWatch` geeft een stopfunctie terug die de eventstroom automatisch sluit wanneer de pagina verborgen is. De broncode van componenten gebruikt uniform `$i18n`; de ontwikkelcompiler kiest automatisch de ontwikkelingsingang. De gedownloade en CDN-versie bevatten geen hot-reloadlogica.
