# Vejledning til skrivning og fejlfinding af demos

Hver komponent har en selvstændig, selvindkapslet forhåndsvisning under `ui/<Comp>/demo/`, uden backend-afhængigheder eller sprogindledende forudsætninger, hvilket letter separat fejlfinding og automatiseret browsergodkendelse.

## 1. Retningslinjer for skrivning af demos (`ui/<Comp>/demo/`)

- Indgangsfilen `demo/_.js` eksporterer en ren funktion `(dom) => unmount`. Ved afinstallation bruges `$unRoot(wrap, [...])` til at rydde komponenten, `i18n`-abonnementer og DOM-noder.
- Demo-tekst skrives i `demo/i18n/zh/_.nt` og opdateres på stedet via `$i18n` (det er forbudt at kode naturlige sprogstrenge hårdt, og det er heller ikke tilladt at genbruge komponentens `_.nt`-filer på tværs, hvis der ikke findes en `demo/i18n/`-mappe).
- Generelle layoutbeholdere bør primært genbruge [ui/_demo](../../../ui/_demo/_.js) (f.eks. `DemoRow`, `DemoCol`, `DemoMsg`). Komponentspecifikke demo-stilarter skrives i `demo/_.styl`. Det er forbudt at skrive præsentationsmæssige afstande, baggrunde eller rammer tilbage i komponentens egen `_.styl`.
- Det er forbudt at skrive `@import '../_.styl'` eller bruge tvær-afhængige `@import` i `demo/_.styl`. Den komponent, der skal demonstreres, og dens afhængige komponenter importeres via JS `import`.
- Brug simulerede data til at vise kernestatus og typiske interaktioner, undgå gentagne og overflødige elementer:
  - Gentag ikke komponentnavnet, lange introduktioner eller en sprogvælger som 「中文 / English」 i demoen
  - Webstedets øverste navigationslinje har allerede integreret [I18n](../../../ui/I18n/). Ved fejlfinding af en enkelt komponent med `bun dev <Comp>` monterer [dev.js](../../../pkg/cli/src/cmd/dev.js) automatisk en global sprogvælger øverst til højre
  - Modale popup-komponenter (f.eks. [Box](../../../ui/Box/)) udløses af et knapklik og må ikke automatisk vises ved montering, så de dækker hele siden

## 2. Kommandoer til lokal fejlfinding

- Start forhåndsvisning af hele bibliotekets demostation (indekset genopbygges automatisk, og der udføres hot reload, når komponenter eller poster i `ui/` tilføjes eller ændres):

```sh
bun dev
```

- Start en isoleret forhåndsvisning af en enkelt komponent (understøtter HMR og hot update af poster):

```sh
bun dev Copy
```

- Adgang til browseren sker altid via `http://127.0.0.1:3000` (brug `127.0.0.1` i stedet for `localhost`).

## 3. Tjekliste til browsergodkendelse

- Kontrollér, at der ikke er 4xx/5xx-fejl eller scriptundtagelser i konsollen eller netværksforespørgslerne.
- Der må ikke være vandret rullebjælke eller overskridelse af området på hverken desktop (`1280x800`) eller mobil (`390x844`).
- Når der skiftes mellem forskellige sprog (f.eks. kinesisk / engelsk / japansk / arabisk med RTL), skal demotitlen, knapperne og statusbeskrivelserne opdateres synkront på stedet.
- Faneblade, rullemenuer, åbning af popupper, lukning med Esc/dæksel, kopieringsfeedback, søgefiltrering og tastaturnavigation skal alle kunne udløses korrekt.
- Kortlister, indtastningsfelter, kodeblokke og ikonknapper skal være justeret, og der må ikke forekomme sammenpresning eller linjeskift i teksten.
