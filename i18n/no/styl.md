# Regler for design og sømløshet

Basert på [Lg](../../ui/Lg/) for designtokens, [Bg](../../ui/Bg/) for sømløse lerretter og [Btn](../../ui/Btn/) for knappsystemet. Hold stilen enkel og gjenbrukbar, og unngå å skrive gradienter og dimensjoner manuelt.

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
- Nedtrekksmenyer bruker den tilpassede mattglass-overlayen `.SelMenu` fra [Select](../../ui/Select/), for å unngå at nettleserens innebygde svarte `<select>`-meny vises direkte og ødelegger den visuelle kvaliteten.
- Mobil og justeringsdetaljer:
  - Listen i søkepop-up-vinduet, `.CardLi`, og inndatafeltet øverst, `.SearchHead`, skal ha nøyaktig samme justering av venstre og høyre kant
  - På mobil skal søkepop-up-vinduet justeres oppover for å unngå det virtuelle tastaturet, og skriftstørrelsen i inndatafeltet skal ikke være mindre enn `16px` for å hindre automatisk forstørring på iOS
  - På smale skjermer skal rutenettet automatisk foldes inn i én kolonne, slik at `scrollWidth <= innerWidth` for siden

## 4. Krav til skriving av Stylus, skrifttyper og ressurser

- Det er forbudt å angi `font-family` i vanlige komponenter eller i `.styl`-filene under `demo/`. Nettstedets online variable skrifttype injiseres sentralt via feltet `css:` i [site.nt](../../site/site.nt) (standardlastning av sans-serif-skriften `t` og monospace-skriften `c` fra skrifttypepakken `18s`). [Bg](../../ui/Bg/) bruker `@layer base` til å angi global skrifttype, arving av skrifttype for skjemaelementer og monospace-verktøyklassen `.Mono` (for monospace visning eller innmatning legges klassen `Mono` til, eller `<code>`/`<pre>` brukes).
- Skriv standard CSS-egenskaper uten å angi `-webkit-`-prefikser manuelt. Bruk helst hele tall for dimensjoner i `px`.
- Stylus skal bare brukes til grunnleggende innrykk og variabler. Egne funksjoner og avanserte mixins er forbudt.
- Ikonene til komponentene skal ligge i `ui/<Comp>/svg/` og refereres med den relative banen `./svg/xxx.svg` i `_.styl`. `webc dl` og `webc pub` skanner automatisk, inline-er eller ekstraherer og fjerner duplikater.
