# Rettleiar for skriving og feilsøking av demoar

Kvar komponent har ein sjølvstendig, uavhengig førehandsvising under `ui/<Comp>/demo/` — utan backend-avhengigheit eller fleirspråktilpassing — noko som gjer det enkelt å feilsøkje kvar for seg og automatisere godkjenning i nettlesaren.

## 1. Reknereglar for skriving av demoar (`ui/<Comp>/demo/`)

- Inngangsfila `demo/_.js` eksporterer ein rein funksjon `(dom) => unmount`. Ved avmontering ryddar du opp i komponenten, `i18n`-abonnementa og DOM-nodane med `$unRoot(wrap, [...])`.
- Demoteksten skrivast i `demo/i18n/zh/_.nt` og oppdaterast på staden via `$i18n` (ikkje hardkode tekststrengar i naturleg språk, og gjenbruk ikkje `_.nt`-fila til komponenten på tvers når `demo/i18n/` ikkje finst).
- Gjennomgåande containeroppsett gjenbruik først [ui/_demo](../../../ui/_demo/_.js) (til dømes `DemoRow`, `DemoCol`, `DemoMsg`). Stilreglar som er eksklusive for demoen skrivast i `demo/_.styl`. Ikkje flytt visingsavstandar, bakgrunnar eller ramar tilbake til komponentens eiga `_.styl`.
- Ikkje skriv `@import '../_.styl'` i `demo/_.styl` eller bruk `@import` på tvers av komponentar. Komponentar som skal demoast og avhengige komponentar importerast med JS `import`.
- Vis hovudtilstandar og typiske interaksjonar med simulerte data, og unngå gjentekningar og overskytande element:
  - Ikkje gjentek komponentnamn, lange introduksjonar eller ein «kinesisk / engelsk»-språkbyttar i demoen
  - Toppanelet på visingsstaden har allereie integrert [I18n](../../../ui/I18n/); ved éinseiters feilsøking av éi komponent med `bun dev <Comp>`, vil [dev.js](../../../pkg/cli/src/cmd/dev.js) automatisk feste ein global språkveljar øvst til høgre
  - Modale popupkomponentar (til dømes [Box](../../../ui/Box/)) utløyast med eit knappetrykk. Dei skal ikkje opne seg automatisk ved montering og dekkje heile sida

## 2. Lokale feilsøkingskommandoar

- Start førehandsvisinga av heile biblioteket (indeksen blir bygd på nytt og endringar i komponentar og oppføringar i `ui/` blir oppdaterte i sanntid):

```sh
bun dev
```

- Start ein isolert førehandsvising for éin komponent (støttar HMR og sanntidsoppdatering av oppføringar):

```sh
bun dev Copy
```

- Nettlesaren brukar alltid `http://127.0.0.1:3000` (bruk `127.0.0.1` i staden for `localhost`).

## 3. Godkjenningssjekkliste for nettlesaren

- Sjekk at konsollen og nettverkspørslane ikkje viser 4xx/5xx-feil eller skriptfeil.
- Sjekk at det ikkje finst horisontale rullefelt eller overflyting på skrivebord (`1280x800`) eller mobil (`390x844`).
- Ved bytting av språk (til dømes kinesisk / engelsk / japansk / arabisk RTL) skal demotittelen, knappane og tilstandsbeskrivingane oppdaterast på staden i sanntid.
- Faneblad, nedtrekksval, opning av popup, lukking med Esc/slør, kopieringstilbakemelding, søkjefilter og tastaturnavigering skal alle kunna utløysast.
- Kortlister, inntastingsfelt, kodeboksar og ikonknappar skal ha justerte kanter, utan at tekst blir klemd eller delast til ei ny linje.
