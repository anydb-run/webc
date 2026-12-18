# Vejledning til skrivning og fejlfinding af demos

Hver komponent har en selvstændig forhåndsvisning under `ui/<Comp>/demo/`, uden backend-afhængigheder eller forudgående forbindelser, og understøtter multilinguale tilpasninger, så den nemt kan fejlsøges isoleret og godkendes via browserautomatisering.

## 1. Retningslinjer for demo-skrivning (`ui/<Comp>/demo/`)

- Indgangsfilen `demo/_.js` eksporterer den rene funktion `(dom) => unmount`, som ved afinstallation bruger `$unRoot(wrap, [...])` til at rydde komponenter, `i18n`-abonnementer og DOM-noder.
- Demo-tekst skrives i `demo/i18n/zh/_.nt` og opdateres på stedet via `$i18n` (hårdkodning af naturlige sprogstrenge er forbudt, og det er heller ikke tilladt at genbruge komponentens egen `_.nt` på tværs, når `demo/i18n/` ikke findes).
- For generelle layoutbeholdere bør man primært genbruge [ui/_demo](../../ui/_demo/_.js) (f.eks. `DemoRow`, `DemoCol` og `DemoMsg`). Komponentspecifikke stilarter til demos skrives i `demo/_.styl`. Det er forbudt at flytte afstande, baggrunde eller rammer, der kun bruges til demonstration, tilbage i komponentens egen `_.styl`.
- Det er forbudt at skrive `@import '../_.styl'` eller bruge `@import` på tværs af komponenter i `demo/_.styl`. Komponenten, der skal demonstreres, og dens afhængigheder importeres via JS `import`.
- Brug simulerede data til at vise kernestatusser og typiske interaktioner, og undgå gentagne og overflødige elementer:
  - Gentag ikke komponentnavnet, lange introduktioner eller sprogskifteknappen "kinesisk / engelsk" i demoen
  - Topnavigationen på demonstrationswebstedet har allerede integreret [I18n](../../ui/I18n/). Når en enkelt komponent fejlsøges med `bun dev <Comp>`, monterer [dev.js](../../pkg/cli/src/cmd/dev.js) automatisk en global sprogvælger øverst til højre
  - Modale popup-komponenter (f.eks. [Box](../../ui/Box/)) udløses ved et klik på en knap og må ikke automatisk vises ved montering, så de dækker hele siden

## 2. Kommandoer til lokal fejlfinding

- Start forhåndsvisning af hele demonstrationswebstedet (indekset genopbygges automatisk og der udføres hot refresh, når der tilføjes eller ændres komponenter eller poster i `ui/`):

```sh
bun dev
```

- Start en isoleret forhåndsvisning af en enkelt komponent (understøtter HMR og hot update af poster):

```sh
bun dev Copy
```

- Alle browsere skal bruge `http://127.0.0.1:3000` (brug `127.0.0.1` i stedet for `localhost`).

## 3. Kontrolliste til browsergodkendelse

- Kontrollér, at der ikke forekommer 4xx/5xx-fejl eller scriptundtagelser i konsollen eller netværksforespørgslerne.
- Der må ikke forekomme vandret rullebjælke eller overskridelse på hverken desktop (`1280x800`) eller mobil (`390x844`).
- Når der skiftes mellem forskellige sprog (f.eks. kinesisk / engelsk / japansk / arabisk med RTL), skal demotitlen, knapperne og statusbeskrivelserne opdateres synkront på stedet.
- Faneblade, rullemenuer, åbning af popupper, lukning med Esc/dækningslag, kopieringsfeedback, søgefiltrering og tastaturnavigation skal alle kunne udløses korrekt.
- Kortlister, indtastningsfelter, kodeblokke og ikonknapper skal være kantjusterede uden sammenpresning eller uønsket linjeskift i teksten.
