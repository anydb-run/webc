# Veiledning for skriving og feilsøking av demonstrasjoner

Hver komponent har en selvstendig forhåndsvisning under `ui/<Comp>/demo/`, uten backend-avhengigheter eller forløpslenker, og med flerspråkstøtte, noe som gjør uavhengig feilsøking og automatisert nettlesergodkjenning enkelt.

## 1. Retningslinjer for skriving av demonstrasjoner (`ui/<Comp>/demo/`)

- Inngangsfilen `demo/_.js` eksporterer en ren funksjon `(dom) => unmount`. Ved avmontering brukes `$un([...], () => $rm(dom, wrap))` til å rydde opp i komponenten, `i18n`-abonnementer og DOM-noder.
- Demonstrasjonsteksten skrives i `demo/i18n/zh/_.nt` og oppdateres på stedet via `$i18n` (det er forbudt å hardkode strenger i naturlig språk, og det er heller ikke tillatt å gjenbruke komponentens egen `_.nt` når `demo/i18n/` mangler).
- For generell beholderoppsett bør [ui/_demo](../../ui/_demo/_.js) gjenbrukes først (for eksempel `DemoRow`, `DemoCol` og `DemoMsg`). Komponentdemonstrasjonens egne stiler skrives i `demo/_.styl`. Det er forbudt å flytte presentasjonsstiler som avstand, bakgrunn eller ramme tilbake til komponentens egen `_.styl`.
- Det er forbudt å skrive `@import '../_.styl'` eller utføre `@import` mellom komponenter i `demo/_.styl`. Komponeten som skal demonstreres og avhengige komponenter skal importeres via JS `import`.
- Bruk simulerte data til å vise kjernetilstander og typiske interaksjoner, og unngå gjentatte og overflødige elementer:
  - Ikke skriv igjen komponentnavn, lange introduksjoner eller en språkvelger for 「kinesisk / engelsk」 i demonstrasjonen
  - Nettstedets toppmeny har allerede integrert [I18n](../../ui/I18n/). Når du feilsøker en enkelt komponent med `bun dev <Comp>`, kobler [dev.js](../../pkg/cli/src/cmd/dev.js) automatisk en global språkvelger øverst til høyre
  - Modale popup-komponenter (for eksempel [Box](../../ui/Box/)) skal utløses ved klikk på en knapp. De skal ikke vises automatisk ved montering og dekke hele siden

## 2. Lokale feilsøkningskommandoer

- Start forhåndsvisning av hele demonstrasjonssiden (indeksen bygges automatisk på nytt og varmegjenværing utføres når komponenter eller oppføringer i `ui/` legges til eller endres):

```sh
bun dev
```

- Start isolert forhåndsvisning av en enkelt komponent (understøtter HMR og varmegjenværing av oppføringer):

```sh
bun dev Copy
```

- Bruk alltid `http://127.0.0.1:3000` i nettleseren (bruk `127.0.0.1` i stedet for `localhost`).

## 3. Sjekkliste for godkjenning i nettleseren

- Sjekk at konsollen og nettverksforespørsler ikke viser 4xx/5xx-feil eller skriptunntak.
- Sjekk at det verken på skrivebordet (`1280x800`) eller mobil (`390x844`) oppstår horisontalt rullefelt eller innhold som går utenfor skjermen.
- Når språket byttes (for eksempel mellom kinesisk / engelsk / japansk / arabisk med RTL), oppdateres demonstrasjonstittelen, knappene og tilstandsbeskrivelsene synkront på stedet.
- Sjekk at faner, nedtrekksvalg, åpning av popup-vinduer, lukking med Esc/overlegg, kopieringstilbakemelding, søk og filtrering samt tastaturnavigering alle fungerer som forventet.
- Sjekk at kortlister, inndatafelt, kodeblokker og ikonknapper er justert langs kantene, og at tekst ikke presses sammen eller deles til neste linje.
