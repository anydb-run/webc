# Laster ordbøker ved behov og oppdaterer komponenten på stedet når språket byttes

Komponenter abonnerer på tekster via `$i18n`. Flere komponenter deler det gjeldende språket, og faner fra samme opphav synkroniseres via `BroadcastChannel`. Når det trengs en knapp for språkvalg, kombineres dette med [I18n](../../../I18n/i18n/zh/README.md).

## Bytt språk

WebC-nettsteder og selvstendige forhåndsvisninger initialiseres automatisk. Når du setter sammen en applikasjon selv, angis språklisten og kildespråket før komponentene festes. Hvis den tredje parameteren utelates, oppdager `init` automatisk initialspråket.

```js
const lang_li = ['zh', 'en']
const unLang = init(lang_li, 'zh')
const un = onLang((lang) => {
  document.documentElement.lang = lang
})
setLang('en')
```

- Når applikasjonen avsluttes, kalles først `un()` for å avbryte eget abonnement, deretter `unLang()` for å stenge kanalen mellom faner, rydde hurtigbufferen og stanse ordbindelsen. Etter gjentatt initialisering stenger ikke den gamle ryddingsfunksjonen den nye instansen.
- `init(lang_li, source, initial?)`: Angir listen over tilgjengelige språk og kildespråket. Hvis `initial` utelates, oppdages det automatisk, og en ryddingsfunksjon returneres. Kall uten parametere stanser overvåkingen, lukker kanalen og tømmer hurtigbufferen.
- `LANG` og `LANG_LI` er henholdsvis det gjeldende språket og listen over tilgjengelige språk.
- `langDetect(lang_li, source, candidate?)` matcher deretter angitt språk, lokalt lagret språk og nettleserinnstillinger, før den til slutt går tilbake til kildespråket eller det første elementet i listen.
- `onLang(fn)` kalles umiddelbart én gang når det allerede finnes et språk. Ved avinstallering kalles den returnerte `un()`.
- `setLang(code)` oppdaterer det gjeldende språket og varsler abonnentene. Å angi samme språk på nytt gir ingen oppdatering.

## Komponenttekster

```js
const un = $i18n((copy, failed) => {
  $txt(tip, has_error ? failed : copy)
})
```

`$i18n` må behandles av WebC-kompilatoren. Parametrene i tilbakekallet svarer til nøklene i komponentens kildespråk `_.nt`. Ved avinstallering kalles `un()`. Under kjøring ignoreres gamle forespørsler som returneres før språkbyttet eller etter avinstallering. Hvis den gjeldende forespørselen mislykkes, beholdes den viste teksten, feilen skrives til konsollen, og den mislykkede hurtigbufferen tømmes. Språket kan hentes på nytt ved neste innlasting. Komponenter som installeres direkte eller importeres fra CDN, er allerede kompilert.

## Lastemåter

- Hele nettstedet bruker `setPacks(prefix, hash_li)`, der `hash_li` følger samme rekkefølge som språklisten. `setProdLoad(load)` registrerer en tilpasset laster, `load(code)` returnerer et Promise som løses til en todimensjonal tabell rangert etter komponentnummer, der hver komponents oppføringer er rangert i kompileringsrekkefølge. Ny registrering tømmer hurtigbufferen for språkpakker for hele nettstedet.
- `langWait(code)` forhåndsinnlaster språkpakken for hele nettstedet. Den leser hurtigbufferen i samsvar med språkmatchingsresultatet og kaster en feil dersom innlasting mislykkes. I utviklingsmodus importeres `devWait(comp_key, code)` fra `$i18n/dev.js` for å forhåndsinnlaste ordboken til én enkelt komponent.
- `i18nReg(comp_id, apply)` abonnerer på hele nettstedets ordbok, `i18nComp(meta_url, source, lang_li, base_rel, apply)` abonnerer på ordboken til en selvstendig komponent, og `i18nDemo(source, lang_li, prefix, hash_li, apply)` abonnerer på ordboken til en nettbasert demonstrasjon. Alle tre returnerer en ryddingsfunksjon, og `apply`
- `@webc.site/ui/$i18n/dev.js` eksporterer også `i18nDev(key, apply)`, `i18nDevDrop(key)`, `devWait(key, code)` og `devWatch(path, refresh = i18nDevDrop)`. `devWatch` returnerer en stoppfunksjon som automatisk stenger hendelsesstrømmen når siden skjules. Komponentenes kildekode bruker konsekvent `$i18n`, og utviklingskompilatoren velger automatisk utviklingsinngangen. Nedlastede versjoner og CDN-versjoner inneholder ikke logikk for varmoppdatering.
