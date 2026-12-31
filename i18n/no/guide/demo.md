# Veiledning for skriving og feilsøking av demonstrasjoner

Hver komponent har en selvstendig forhåndsvisning under `ui/<Comp>/demo/`, med null avhengighet av backend eller forløpslenker og med flerspråkstøtte, noe som gjør det enkelt å feilsøke uavhengig og utføre automatisert godkjenning i nettleseren.

## 1. Retningslinjer for skriving av demonstrasjoner (`ui/<Comp>/demo/`)

- Inngangsfilen `demo/_.js` eksporterer en ren funksjon `(dom) => unmount`. Ved avmontering brukes `$unRoot(wrap, [...])` til å rydde opp i komponenten, `i18n`-prenumerasjoner og DOM-noder.
- Demonstrasjonsteksten skrives i `demo/i18n/zh/_.nt` og oppdateres på stedet via `$i18n` (det er forbudt å hardkode strenger i naturlig språk, og det er heller ikke tillatt å gjenbruke `_.nt`-filen til selve komponenten når `demo/i18n/` ikke finnes).
- For generell beholderoppsett gjenbrukes [ui/_demo](../../../ui/_demo/_.js) i første rekke (for eksempel `DemoRow`, `DemoCol` og `DemoMsg`). Spesifikke stiler for komponentdemonstrasjonen skrives i `demo/_.styl`. Det er forbudt å skrive avstander, bakgrunner eller rammestiler beregnet på presentasjon tilbake i komponentens egen `_.styl`.
- Det er forbudt å skrive `@import '../_.styl'` eller utføre `@import` mellom komponenter i `demo/_.styl`. Komponenter som skal demonstreres, og avhengige komponenter, skal importeres via JS `import`.
- Bruk simulerte data til å vise kjernetilstander og typiske interaksjoner, og unngå gjentatte og overflødige elementer:
  - Ikke skriv igjen komponentnavnet, lange introduksjoner eller en språkskifterknapp 「中文 / English」 i demo-en
  - Demonstrasjonsnettstedets toppbjelke har allerede integrert [I18n](../../../ui/I18n/). Når du feilsøker en enkelt komponent med `bun dev <Comp>`, kobler [dev.js](../../../pkg/cli/src/cmd/dev.js) automatisk en global språkbryter øverst til høyre
  - Modale popupkomponenter (for eksempel [Box](../../../ui/Box/)) skal utløses ved klikk på en knapp, og må ikke vises automatisk ved montering slik at de dekker hele siden

## 2. Lokale feilsøkningskommandoer

- Start forhåndsvisning av hele bibliotekets demonstrasjonsnettsted (indeksen bygges automatisk på nytt og varmegjenværing utføres når komponenter eller oppføringer i `ui/` legges til eller endres):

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
- Sjekk at det ikke forekommer horisontalt rullefelt eller overskridelse verken på skrivebord (`1280x800`) eller mobil (`390x844`).
- Sjekk at demonstrasjonstittelen, knappene og tilstandsbeskrivelsene oppdateres synkront på stedet når språket byttes (for eksempel kinesisk / engelsk / japansk / arabisk med RTL).
- Sjekk at faner, nedtrekksvalg, åpning av popupvinduer, lukking med Esc/overleggsmaske, kopieringstilbakemelding, søk og filtrering samt tastaturnavigering alle fungerer som forventet.
- Sjekk at kortlister, inndatafelt, kodeblokker og ikonknapper er justert langs kantene, og at tekst ikke presses sammen eller deles til neste linje.
