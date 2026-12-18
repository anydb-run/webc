# Last inn ordbøker ved behov, og oppdater komponenten på staden når språket blir skifta

Komponentar abonnerer på tekst via `$i18n`. Fleire komponentar deler det gjeldande språket, og faneblad frå same opphav synkroniserer via `BroadcastChannel`. Treng du ein språkvalknapp, bruk han saman med [I18n](../../../I18n/i18n/zh/README.md).

## Skift språk

WebC-nettstader og sjølvstendige førehandsvisingar blir initialiserte automatisk. Set du saman applikasjonen sjølv, angiv språklista og kildespråket før du monterer komponentane. Utløyp du den tredje parameteren, oppdagar `init` automatisk utgangsspråket.

```js
const lang_li = ['zh', 'en']
const unLang = init(lang_li, 'zh')
const un = onLang((lang) => {
  document.documentElement.lang = lang
})
setLang('en')
```

- Når applikasjonen avsluttast, kall først `un()` for å avbryte eige abonnement, deretter `unLang()` for å stengje kanalen mellom faneblad, rydde hurtigminnet og stoppe ordbokbindinga. Etter gjenteken initialisering stengjer ikkje den gamle ryddingsfunksjonen den nye instansen.
- `init(lang_li, source, initial?)`: Angi lista over tilgjengelege språk og kildespråket. `initial` blir oppdaga automatisk når han blir utløypt. Returnerer ein ryddingsfunksjon. Kall utan parameterar stansar overvakinga, stengjer kanalen og tømmer hurtigminnet.
- `LANG` og `LANG_LI` er høvesvis det gjeldande språket og lista over tilgjengelege språk.
- `langDetect(lang_li, source, candidate?)` prøver i tur og orden det oppgitte språket, lokalt lagra innstillingar og nettlesarinnstillingane, før han fell tilbake på kildespråket eller det første språket i lista.
- `onLang(fn)` kallar `fn` med ein gong dersom det alt finst eit språk. Ved avmontering, kall den returnerte `un()`.
- `setLang(code)` oppdaterer det gjeldande språket og varslar abonnentane. Dersom det same språket blir sett på nytt, blir det ikkje oppdatert.

## Komponenttekstar

```js
const un = $i18n((copy, failed) => {
  $txt(tip, has_error ? failed : copy)
})
```

`$i18n` krev at WebC-kompilatoren handsamar han. Parameteren i tilbakekallet svarar til nøklane i `_.nt` for kildespråket til komponenten. Ved avmontering, kall `un()`. Ved køyring blir gamle førespurnader som kjem att før språkskiftet eller etter avmonteringa ignorerte. Dersom den gjeldande førespurnaden mislykkast, vert den alt viste teksten halde fram, feilen skrivast ut til konsollen, og den mislukka hurtigminnettomtinga blir fjerna. Teksten kan hentast på nytt neste gong språket blir lasta inn. Komponentar som er installerte direkte eller importerte frå CDN, er allereie kompiserte.

## Lastemåtar

- For heile nettstaden bruk `setPacks(prefix, hash_li)`, der rekkjefølgja i `hash_li` svarar til rekkjefølgja i språklista. `setProdLoad(load)` registrerer ein tilpassa lastar. `load(code)` returnerer eit Promise som blir løyst til eit todimensjonalt array med komponentar ordna etter komponentnummer, der opptekniane for kvar komponent står i kompileringsrekkjefølgje. Ny registrering tømmer hurtigminnet for språkpakkar på heile nettstaden.
- `langWait(code)` førlastar språkpakken for heile nettstaden. Han les hurtigminnet i samsvar med språkmatchingsresultatet og kastar ein feil dersom lastinga mislykkast. I utviklingsmodus importerer du `devWait(comp_key, code)` frå `$i18n/dev.js` for å førlaste ordboka til éin komponent.
- `i18nReg(comp_id, apply)` abonnerer på ordboka for heile nettstaden, `i18nComp(meta_url, source, lang_li, base_rel, apply)` abonnerer på ordboka til ein sjølvstendig komponent, og `i18nDemo(source, lang_li, prefix, hash_li, apply)` abonnerer på ordboka til ei nettbasert demonstrasjon. Alle tre returnerer ein ryddingsfunksjon, og `apply` tek imot eit array eller objekt med oppteknane som høyrer til komponenten.
- `@webc.site/ui/$i18n/dev.js` eksporterer òg `i18nDev(key, apply)`, `i18nDevDrop(key)`, `devWait(key, code)` og `devWatch(path, refresh = i18nDevDrop)`. `devWatch` returnerer ein stoppfunksjon som automatisk stengjer hendingstraumen når sida blir skjult. Komponentkjeldekoden brukar konsekvent `$i18n`, og utviklingskompilatoren vel automatisk utviklingsinngangen. Nedlastingsversjonen og CDN-versjonen inneheld ikkje logikk for varme oppdateringar.
