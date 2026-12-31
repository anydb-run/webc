# Regler for design og sømløshet

Basert på [Lg](../../../ui/Lg/) for designtokens, [Bg](../../../ui/Bg/) for sømløse lerretter og [Btn](../../../ui/Btn/) for knappsystemet. Hold stilen enkel og gjenbrukbar, og unngå å skrive gradienter og dimensjoner manuelt.

## 1. Gjenbruk grunnleggende stilkomponenter og variabler

- Farge-, gradient- og layoutparametere som gjenbrukes på flere steder bør prioritere kjernvariablene definert kompakt i `:root` med `Lg` (med fallback-standardverdier for å ivareta uavhengig forhåndsvisning av enkeltkomponenter). Lokale visuelle verdier som kun brukes i én komponent skrives direkte i komponentens `_.styl`:
  - Fargehierarki: `var(--c-ink, #111)`, `var(--c-txt, #333)`, `var(--c-sub, #666)`, `var(--c-meta, #86868b)`, `var(--c-line, #00000014)`
  - Fremheving og tilbakemelding: `var(--c-main, #0071e3)`, `var(--c-ok, #0a7c50)`, `var(--c-err, #dc2626)`
  - Overflater og overskrifter: `var(--bg-glass)`, `var(--bg-main)`, `var(--bg-head)`, `var(--sh-head)`
  - Layoutrytme: `var(--w-max)`, `var(--pad-x)`, `var(--inset-x)`, `var(--sp-sec)`
- Knappestiler skal samles i JS ved hjelp av `import '../Btn/_.js'` og gjenbruke klassenavnene. Det er forbudt å overskrive knappdimensjoner og bakgrunner i forretningskomponenter eller `demo/_.styl`:
  - `.Btn` / `.Btn.Main` / `.Btn.Err`: vanlige knapper, hovedfargeknapper og fareknapper
  - `.BtnC`: sirkulære flytende verktøyknapper på `44x44px` (deles av `Back`, `I18nBtn` og `SearchBtn`)
  - `.BtnIco`: ikonknapper på `32x32px` inne i tekstlinjen (får automatisk `flex-shrink: 0` for å hindre sammenklemming og linjeskift)
- Bruk JS `import '../Bg/_.js'` til å gjenbruke det sømløse, silkeaktige og mykt belyste lerrettet som bakgrunn for feilsøking av sider eller enkeltkomponenter. Ikke kopier og lim inn gradientbakgrunner.

## 2. Unngå konflikter mellom virkeområder og klassenavn

- All stil skal skrives under komponentens egen rotklasse (for eksempel `.Card`, `.Tab` eller `.Box`).
- Klassenavn for underelementer i en komponent må ikke ha samme navn som rotklassene til andre komponenter, slik at stiler ikke påvirker hverandre når komponentene kombineres:
  - Innholdskapselen i `Box`-pop-up-vinduet bruker `.BoxCard` og har ikke samme navn som `.Card` i `Card`-komponenten
  - Tabellinjen i `Tab` bruker `.TabNav` og har ikke samme navn som `.Nav` i `Nav`-komponenten (for å unngå arving av `pointer-events: none`)
  - Eksempeloppføringene i `Scroll` bruker `.Item` og har ikke samme navn som `.Card`
- Det er forbudt å bruke `@import` på tvers av komponenter i `_.styl` eller `demo/_.styl`. Avhengige stiler skal i stedet automatisk inkluderes via JS `import '../Other/_.js'`.

## 3. Detaljer for sømløst flytende glassdesign

- Fjern opphopning av store hvite bokser: Innholdet skal legges direkte på det flytende `Bg`-lerrettet. Unngå tunge hvite paneler og fullbrede hvite toppmenyer.
- Nedtrekksmenyer bruker den tilpassede mattglass-overlayen `.SelMenu` fra [Select](../../../ui/Select/), for å unngå at nettleserens innebygde svarte `<select>`-meny vises direkte og ødelegger den visuelle kvaliteten.
- Mobil og justeringsdetaljer:
  - Listen i søkepop-up-vinduet, `.CardLi`, og inndatafeltet øverst, `.SearchHead`, skal ha nøyaktig samme justering av venstre og høyre kant
  - På mobil skal søkepop-up-vinduet justeres oppover for å unngå det virtuelle tastaturet, og skriftstørrelsen i inndatafeltet skal ikke være mindre enn `16px` for å hindre automatisk forstørring på iOS
  - På smale skjermer skal rutenettet automatisk foldes inn i én kolonne, slik at `scrollWidth <= innerWidth` for siden

## 4. Krav til skriving av Stylus, skrifttyper og ressurser

- Det er forbudt å angi `font-family` i vanlige komponenter eller i `.styl`-filene under `demo/`. Nettstedets online variable skrifttype injiseres sentralt via feltet `css:` i [site.nt](../../../site/site.nt) (standardlastning av sans-serif-skriften `t` og monospace-skriften `c` fra skrifttypepakken `18s`). [Bg](../../../ui/Bg/) bruker `@layer base` til å angi global skrifttype, arving av skrifttype for skjemaelementer og monospace-verktøyklassen `.Mono` (for monospace visning eller innmatning legges klassen `Mono` til, eller `<code>`/`<pre>` brukes).
- Skriv standard CSS-egenskaper uten å manuelt skrive inn `-webkit-`-prefikser. Lengdeenhetene i stilene skal alltid være `px` (`rem`, `em`, `pt`, `cm` og andre enheter er forbudt, med unntak av prosent `%` og viewport-begrensningene `dvh`/`vw`). Bruk helst heltall for pikselmål. `bun i` installerer automatisk en git-`pre-commit`-krok som ved innsending kontrollerer endrede `.styl`-/`.css`-filer og varsler om ufylmessige enheter.
- Stylus skal bare brukes til grunnleggende innrykk og variabler. Egne funksjoner og avanserte mixins er forbudt.
- Generelle brettete pileikoner, hake- og sirkulære ryddingsikoner leveres av `Lg` og brukes med henholdsvis `var(--ico-chevron)`, `var(--ico-check)` og `var(--ico-clear)`. Juster retning, størrelse og farge med CSS. Pilen peker som standard mot høyre. Tilbakeknappen og fremoverknappen må tilpasses for rett-til-venstre-skrift.
- Statiske ikoner plasseres i `ui/<Comp>/svg/`, mens demonstrasjonsikoner plasseres i `demo/svg/`. Stilene refererer til filene med `url('./svg/name.svg')`. Fargede ikoner bruker `background-image`, mens ikoner som endrer farge sammen med teksten bruker `mask-image` og `background-color currentColor`. JS bytter bare klasse-navn eller dynamiske geometriske parametere.

## 5. Komprimering og distribusjon av SVG

- Når du kjører `bun i` i dette reposet, installeres en `pre-commit`-krok automatisk. Ved innsending komprimerer SVGO bare de stagede SVG-filene og bevarer element-ID-er og separate stier. Hvis den samme filen har ikke-stagede endringer, oppdaterer kroken bare staging-området. SVGO kjører ikke under utvikling, bygging eller i nettleserens kjørerid.
- Referer SVG-filene direkte uten å manuelt skrive Base64 eller skjerme tegn. Byggeverktøyet koder inleddde grafikker som tekst-Data-URL-er, skjermer `#` i farger, `%` i mål og lignende tegn, og bevarer `#id` etter filnavnet.
- `webc dl` bevarer SVG-filer og relative stier. `webc pub` leier inn grafikker som kun brukes av én komponent, i komponentens stil. Når flere komponenter refererer til samme grafikk, opprettes en delt `svg/<hash>.js`-fil som de aktuelle komponentene importerer.
- Nettsteder leier inn SVG opptil 4 KiB som standard, mens større grafikker utgis som separate filer. Doble inleddde grafikker gjenbrukes gjennom CSS-variabler. Offline-appen pakker inn grafikkene i `app.js`.
