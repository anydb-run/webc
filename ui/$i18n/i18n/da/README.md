# Indlæs ordbøger efter behov, og opdater komponenterne in situ, når sproget skiftes

Komponenterne abonnerer på tekster via `$i18n`. Flere komponenter deler det aktuelle sprog, og faner fra samme kilde synkroniseres via `BroadcastChannel`. Hvis der skal bruges en knap til sprogvalg, kombineres dette med [I18n](../../../I18n/i18n/zh/README.md).

## Skift sprog

WebC-websteder og selvstændige forhåndsvisninger initialiseres automatisk. Når du selv sammensætter en applikation, skal du angive sproglisten og kildesproget, før komponenterne monteres. Hvis den tredje parameter udelades, registrerer `init` automatisk det indledende sprog.

```js
const lang_li = ['zh', 'en']
const unLang = init(lang_li, 'zh')
const un = onLang((lang) => {
  document.documentElement.lang = lang
})
setLang('en')
```

- Når applikationen afsluttes, skal du først kalde `un()` for at opsige dit eget abonnement og derefter kalde `unLang()` for at lukke kanalen mellem faner, rydde cachen og standse ordbogsbindingen. Efter gentagen initialisering lukker den gamle oprydningsfunktion ikke den nye instans.
- `init(lang_li, source, initial?)`: Angiv listen over tilgængelige sprog og kildesproget. Hvis `initial` udelades, registreres det automatisk. Funktionen returnerer en oprydningsfunktion. Et kald uden parametre stopper overvågningen, lukker kanalen og tømmer cachen.
- `LANG` og `LANG_LI` er henholdsvis det aktuelle sprog og listen over tilgængelige sprog.
- `langDetect(lang_li, source, candidate?)` matcher først det angivne sprog, derefter den lokale lagring og browserens præferencer og falder til sidst tilbage på kildesproget eller det første sprog i listen.
- `onLang(fn)` kaldes straks, hvis der allerede findes et sprog. Ved afinstallation kaldes den returnerede `un()`.
- `setLang(code)` opdaterer det aktuelle sprog og informerer abonnenterne. Hvis det samme sprog indstilles igen, opdateres der ikke.

## Komponenttekster

```js
const un = $i18n((copy, failed) => {
  $txt(tip, has_error ? failed : copy)
})
```

`$i18n` skal behandles af WebC-kompilatoren. Parametrene i callbacken svarer til nøglerne i komponentens kildesprogs `_.nt`. Ved afinstallation kaldes `un()`. Under kørsel ignoreres gamle forespørgsler, der returneres, før sproget skiftes, eller efter afinstallation. Hvis den aktuelle forespørgsel mislykkes, bevares den viste tekst, fejlmeddelelsen sendes til konsollen, og den mislykkede cache ryddes. Teksten kan hentes igen, når sproget indlæses næste gang. Komponenter, der installeres direkte eller importeres fra en CDN, er allerede blevet kompileret.

## Indlæsningsmetoder

- Brug `setPacks(prefix, hash_li)` for hele webstedet, hvor `hash_li` følger samme rækkefølge som sproglisten. `setProdLoad(load)` registrerer en brugerdefineret indlæsningsfunktion, hvor `load(code)` returnerer et Promise, der løses til et todimensionalt array sorteret efter komponentnummer, og hvor hvert komponents poster er sorteret efter kompilering rækkefølge. Genregistrering tømmer hele webstedets cache for sprogpakker.
- `langWait(code)` forindlæser hele webstedets sprogpakke. Funktionen læser cachen baseret på sprogmatchningen og udløser en fejl, hvis indlæsningen mislykkes. I udviklingsmodus importeres `devWait(comp_key, code)` fra `$i18n/dev.js` for at forindlæse en enkelt komponents ordbog.
- `i18nReg(comp_id, apply)` abonnerer på hele webstedets ordbog, `i18nComp(meta_url, source, lang_li, base_rel, apply)` abonnerer på en selvstændig komponents ordbog, og `i18nDemo(source, lang_li, prefix, hash_li, apply)` abonnerer på en online-demos ordbog. Alle tre returnerer en oprydningsfunktion, og `apply` modtager et array eller objekt med de poster, der svarer til komponenten.
- `@webc.site/ui/$i18n/dev.js` eksporterer desuden `i18nDev(key, apply)`, `i18nDevDrop(key)`, `devWait(key, code)` og `devWatch(path, refresh = i18nDevDrop)`. `devWatch` returnerer en stopfunktion, der automatisk lukker hændelsesstrømmen, når siden skjules. Komponentkoden bruger konsekvent `$i18n`, og udviklingskompilatoren vælger automatisk udviklingsindgangen. Downloadede versioner og CDN-versioner indeholder ikke logik til hot updates.
