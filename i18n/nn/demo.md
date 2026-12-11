# Rettleiing for skriving og feilsøking av demonstrasjonar

Kvar komponent har ei sjølvstendig førehandsvising under `ui/<Comp>/demo/`, med null backend-forhandskrav og fleirspråkstilpassing, slik at det er enkelt å feilsøkje kvar for seg og automatisere godkjenning i nettlesar.

## 1. Reknereglar for skriving av demonstrasjonar (`ui/<Comp>/demo/`)

- Inngangsfila `demo/_.js` eksporterer ein rein funksjon `(dom) => unmount`. Ved avmontering brukar ein `$un([...], () => $rm(dom, wrap))` for å rydde opp i komponenten, `i18n`-abonnemnet og DOM-nodane.
- Demonstrasjonsteksten skriv ein i `demo/i18n/zh/_.nt` og oppdaterer på staden med `$i18n` (hardkodade strengar i naturlege språk er forbode, og ein må ikkje gjenbruke `_.nt` frå sjølve komponenten når `demo/i18n/` manglar).
- For generell oppsett av konteinarar skal ein først gjenbruke [ui/_demo](../../ui/_demo/_.js) (til dømes `DemoRow`, `DemoCol`, `DemoMsg`). Stil som er eigendommleg for komponentdemonstrasjonen skriv ein i `demo/_.styl`. Det er forbode å flytte avstandar, bakgrunnar eller ramar som er ment for vising, tilbake til den eiga `_.styl`-fila til komponenten.
- Det er forbode å skrive `@import '../_.styl'` i `demo/_.styl` eller å bruke `@import` på tvers av komponentar. Komponentar som skal demonstrerast og avhengige komponentar skal importerast med JS `import`.
- Bruk simulerte data til å vise hovudtilstandar og typiske interaksjonar, og unngå gjentekne og overflødige element:
  - Ikkje skriv komponentnamnet, lange innleiingar eller ein «kinesisk / English»-språkknapp fleire gonger i demonstrasjonen
  - Toppanelet på nettsida har allereie integrert [I18n](../../ui/I18n/). Ved éinkomponent-feilsøking med `bun dev <Comp>` legg [dev.js](../../pkg/cli/src/cmd/dev.js) automatisk til ein global språkveljar øvst til høgre
  - Modale popupkomponentar (til dømes [Box](../../ui/Box/)) skal utløysast av eit knappetrykk, ikkje opne seg automatisk ved montering slik at dei dekkjer heile sida

## 2. Lokale feilsøkjingskommandoar

- Start førehandsvisinga av heile biblioteket (indeksen blir bygd på nytt og endringar i komponentar og oppføringar i `ui/` får varm oppdatering automatisk):

```sh
bun dev
```

- Start ei isolert førehandsvising for éin komponent (støttar HMR og varm oppdatering av oppføringar):

```sh
bun dev Copy
```

- Bruk alltid `http://127.0.0.1:3000` i nettlesaren (bruk `127.0.0.1` i staden for `localhost`).

## 3. Kontrolliste for godkjenning i nettlesar

- Kontroller at konsollen og nettverkforespurnadane ikkje viser 4xx/5xx-feil eller skriptfeil.
- Ikkje horisontalt rullefelt som strekkjer seg utanfor sida, verken på skrivebordet (`1280x800`) eller mobil (`390x844`).
- Ved språkbyte (til dømes kinesisk / engelsk / japansk / arabisk med RTL) skal demonstrasjonstittelen, knappane og tilstandstekstane oppdaterast på staden synkront.
- Faneblad, nedtrekksval, opning av popupvindauge, lukking med Esc/overlegg, kopieringstilbakemelding, søkefiltrering og tastaturnavigering skal alle fungere som venta.
- Kortlista, innmatingsfelta, kodeboksane og ikonknappane skal vere kantjusterte, utan at teksten blir klemd eller bøygt til ny linje.
