# Stile- og sømlaus designreglar

Byggt på designtokena frå [Lg](../../../ui/Lg/), det sømlause lerretet [Bg](../../../ui/Bg/) og knappssystemet [Btn](../../../ui/Btn/). Hald stilen enkel og gjenbruksam, og unngå å skrive gradientar og dimensjonar for hand fleire gonger.

## 1. Gjenbruk grunnleggjande stilkomponentar og variabeltoken

- Farge-, gradient- og layoutparametrar som blir brukte fleire stader, bør først prioritere dei sentrale variablane som `Lg` definerer sparsomt i `:root` (med fallback-standardverdiar for å kunne førehandsvisje éin komponent sjølvstendig); lokale visuelle verdiar som berre blir brukte i éin komponent, skrivast direkte i komponenten sin `_.styl`:
  - Fargenivå: `var(--c-ink, #111)`、`var(--c-txt, #333)`、`var(--c-sub, #666)`、`var(--c-meta, #86868b)`、`var(--c-line, #00000014)`
  - Framheving og tilbakemelding: `var(--c-main, #0071e3)`, `var(--c-ok, #0a7c50)`, `var(--c-err, #dc2626)`
  - Overflater og overskrifter: `var(--bg-glass)`、`var(--bg-main)`、`var(--bg-head)`、`var(--sh-head)`
  - Layoutrytme: `var(--w-max)`、`var(--pad-x)`、`var(--inset-x)`、`var(--sp-sec)`
- Knappstilar skal einingarast ved å `import '../Btn/_.js'` i JS og gjenbruke klassenamna. Det er ikkje tillate å overskrive knappdimensjonar eller bakgrunn i forretningskomponentar eller `demo/_.styl`:
  - `.Btn` / `.Btn.Main` / `.Btn.Err`: vanlege knappar, primærknappar og fareknappar
  - `.BtnC`: sirkelforma flytande verktøyknapp på `44x44px` (felles for `Back`, `I18nBtn` og `SearchBtn`)
  - `.BtnIco`: inline-ikonknapp på `32x32px` (får automatisk `flex-shrink: 0` for å hindre at han blir klemt og flyttar til ny linje)
- Bakgrunnen for sider eller enkeltkomponentar skal einingarast gjeva ved JS-`import '../Bg/_.js'` som gjenbruker det sømlause, silkeaktige og mjuklysende lerretet. Ikkje kopier og lim inn gradientbakgrunnar.

## 2. Områdeavgrensing og konfliktfrie klassenamn

- All stil skal skrivast under rotklassenamnet til komponenten sjølv (til dømes `.Card`, `.Tab` eller `.Box`).
- Klassenamn for underelement i ein komponent må absolutt ikkje vere like som rotklassenamn hos andre komponentar, for å hindre at stilar blandar seg når komponentar blir kombinerte og montera:
  - Innhaldskapselen i `Box`-pop-upen skal bruke `.BoxCard` og må ikkje ha same namn som `.Card` i `Card`-komponenten
  - Fana i `Tab` skal bruke `.TabNav` og må ikkje ha same namn som `.Nav` i `Nav`-komponenten (for å unngå arving av `pointer-events: none`)
  - Visingselementa i `Scroll` skal bruke `.Item` og må ikkje ha same namn som `.Card`
- Det er ikkje tillate å bruke `@import` på tvers av komponentar i `_.styl` eller `demo/_.styl`. All avhengig stil skal automatisk takast inn med JS-`import '../Other/_.js'`.

## 3. Detaljar for sømlaus flytande glasdesign

- Fjern opphoping av store kvite bokser: Innhaldet skal leggjast opp direkte på det flytande `Bg`-lerretet, og tunge kvite panel og heilbrei kvite toppfelt skal unngåast.
- Nedtrekksmenyar skal bruke det tilpassa glaserte flytelaget `.SelMenu` frå [Select](../../../ui/Select/), for å unngå at den opphavlege svarte nettlesarmenyen til `<select>` kjem direkte til syne og øydeleggjar kvaliteten.
- Mobil og justeringsdetaljar:
  - Sidekantane til listekapselen `.CardLi` og inndatafeltet øvst `.SearchHead` i søkje-pop-upen skal vere heilt justerte
  - På mobil skal søkje-pop-upen justerast oppover slik at han ikkje blir dekt av det virtuelle tastaturet, og skriftstorleiken i inndatafeltet skal vere minst `16px` for å hindre at iOS forstørrer feltet automatisk
  - På smale skjermar skal rutenettet automatisk faldast saman til éin kolonne, slik at `scrollWidth <= innerWidth` for sida

## 4. Krav til skriving av Stylus, skrifttypar og ressursar

- Det er ikkje tillate å setje `font-family` i `.styl`-filene til vanlege komponentar og `demo/`; den nettbaserte variable skrifttypen for heile staden blir injecta samla gjennom `css:`-feltet i [site.nt](../../../site/site.nt) (standardlastar den skriftlause skrifttypen `t` og den monospaerte skrifttypen `c` frå skrifttypepakken `18s`). [Bg](../../../ui/Bg/) bruker `@layer base` til å setje skrifttypen globalt, sikre at formularkontrollar arvar skrifttypen og definere monospaerte verktøyklassar som `.Mono` (monospaert visings- eller innmatingsinnhald skal konsekvent få klassen `Mono` eller brukast innan `<code>`/`<pre>`).
- Skriv standard CSS-egenskapar utan å skrive `-webkit-`-prefiks for hand; bruk berre `px` som lengdeeining i stilane (avlast `rem`, `em`, `pt`, `cm` og liknande einingar, bortsett frå prosent `%` og visningsvindusbegrensingane `dvh`/`vw`), og bruk helst heiltal for pikselmål; `bun i` installerer automatisk ein git `pre-commit`-krok som ved innsending sjekkar endra `.styl`/`.css`-filer og melder frå om ulovlege einingar.
- Stylus skal berre bruke grunnleggjande innrykk og variablar. Eigne funksjonar og avanserte mixins er ikkje tillate.
- Generelle skråpile, hakeikon og runde ryddingsikon blir leverte av `Lg` og brukar høvesvis `var(--ico-chevron)`, `var(--ico-check)` og `var(--ico-clear)`. Juster retning, storleik og farge med CSS. Pila peikar som standard mot høgre; tilbakeknappen og framknappen må tilpassast retning frå høgre mot venstre.
- Statiske ikon plasserast i `ui/<Comp>/svg/`, medan ikon berre til demonstrasjonar plasserast i `demo/svg/`. Stilane viser til filane med `url('./svg/name.svg')`. Fargerike ikon brukar `background-image`, medan ikon som skiftar farge saman med teksten, brukar `mask-image` og `background-color currentColor`. JS skal berre skifte klassenamn eller dynamiske geometriske parametrar.

## 5. Komprimering og distribusjon av SVG

- Når du køyrer `bun i` i dette arkivet, blir ein `pre-commit`-krok installert automatisk. Ved innsending komprimerer SVGO berre dei mellomlagra SVG-filane, og tek vare på element-ID-ar og separate stiar. Dersom den same fila òg har endringar som ikkje er mellomlagra, oppdaterer kroken berre mellomlagringsområdet. SVGO blir ikkje køyrt under utvikling, bygging eller køyring i nettlesaren.
- Vis direkte til SVG-filane, utan å skrive Base64 for hand eller unngåe teikn. Byggverktøyet kodar dei integrerte grafikkane til tekstbaserte Data-URL-ar, unngår `#` i fargar, `%` i mål og liknande teikn, og tek vare på `#id` etter filnamnet.
- `webc dl` tek vare på SVG-filane og dei relative stiane. `webc pub` integrerer grafikk som berre høyrer til éin komponent, direkte i komponentstilen. Når fleire komponentar viser til den same grafikken, blir det oppretta ein delt fil `svg/<hash>.js` som dei aktuelle komponentane importerer.
- På nettstaden blir SVG-filar som ikkje er større enn 4 KiB, som standard integrerte direkte; større grafikk blir lagde ut som eigne filar. Gjentekne integrerte grafikk blir delte via CSS-variablar. I ein app som køyrer utan nettforbinding, blir grafikkane pakka inn i `app.js`.
