# Designprinciper for stil og sømløst design

Basert på [Lg](../../../ui/Lg/)-designtokens, [Bg](../../../ui/Bg/)-sømløse lærred og [Btn](../../../ui/Btn/)-knapssystemet – hold stilen enkel og genanvendelig, og undgå at skrive gradienter og størrelser manuelt igen.

## 1. Genbrug af basisstilkomponenter og variabeltokens

- Farve-, gradient- og layoutparametre, der genbruges på flere steder, skal primært anvende de centrale variabler, der er defineret kompakt i `:root` med `Lg` (med fallback-værdier, så en enkelt komponent kan forhåndsvises uafhængigt); lokale visuelle værdier, der kun bruges i én komponent, skrives direkte i komponentens `_.styl`:
  - Farvehierarki: `var(--c-ink, #111)`, `var(--c-txt, #333)`, `var(--c-sub, #666)`, `var(--c-meta, #86868b)`, `var(--c-line, #00000014)`
  - Fremhævning og feedback: `var(--c-main, #0071e3)`, `var(--c-ok, #0a7c50)`, `var(--c-err, #dc2626)`
  - Overflader og overskrifter: `var(--bg-glass)`, `var(--bg-main)`, `var(--bg-head)`, `var(--sh-head)`
  - Layoutrytme: `var(--w-max)`, `var(--pad-x)`, `var(--inset-x)`, `var(--sp-sec)`
- Knapstiler skal samles i JS via `import '../Btn/_.js'` og genbruge klassenavne. Det er forbudt at overskrive knapstørrelser og -baggrunde i forretningskomponenter eller `demo/_.styl`:
  - `.Btn` / `.Btn.Main` / `.Btn.Err`: almindelige, primær- og advarselsknapper
  - `.BtnC`: cirkulære flydende værktøjsknapper på `44x44px` (fælles for `Back`, `I18nBtn` og `SearchBtn`)
  - `.BtnIco`: inline-ikonknapper på `32x32px` (automatisk `flex-shrink: 0` mod sammenpresning og linjeskift)
- Debugbaggrunde for sider eller enkelte komponenter skal samles via JS `import '../Bg/_.js'` til genbrug af det sømløse silkebløde lyslærred. Kopier ikke gradientbaggrunde.

## 2. Scope og undgåelse af konflikter i klassenavne

- Al stil skrives under komponentens eget rodklassenavn (f.eks. `.Card`, `.Tab`, `.Box`).
- Klassenavne for interne underliggende elementer må strengt taget ikke have samme navn som andre komponenters rodklassenavne, for at undgå stilforurening ved kombineret montering:
  - `Box`-popupvinduet bruger `.BoxCard` til indholdskontaineren – ikke samme navn som `.Card` i `Card`-komponenten
  - `Tab`-fanebruger `.TabNav` til fanebjælken – ikke samme navn som `.Nav` i `Nav`-komponenten (for at undgå arven af `pointer-events: none`)
  - `Scroll`-demonstrationens elementer bruger `.Item` – ikke samme navn som `.Card`
- `@import` på tværs af komponenter i `_.styl` eller `demo/_.styl` er forbudt. Afhængige stiler medtages automatisk via JS `import '../Other/_.js'`.

## 3. Detaljer i sømløst flydende glasdesign

- Fjern indlejrning af store hvide bokse: indholdet lægges direkte ud på det flydende `Bg`-lærred, så tunge hvide paneler og fuldbrede hvide topbjælker undgås.
- Dropdown-menuer skal bruge den brugerdefinerede matglas-overlay-klasse `.SelMenu` fra [Select](../../../ui/Select/), så den browserindbyggede sorte `<select>`-menu undgås for ikke at ødelægge udtrykket.
- Mobil og justeringsdetaljer:
  - Listekontaineren `.CardLi` i søgepopupvinduet og inputfeltet `.SearchHead` øverst skal have null-afvigelse i venstre-højre kantjustering
  - Søgepopupvinduet justeres opad på mobil for at undgå det bløde tastatur. Inputfeltets skriftstørrelse skal være mindst `16px` for at forhindre automatisk forstørrelse på iOS
  - Gitteret folder automatisk til en enkelt kolonne på smalle skærme, så `scrollWidth <= innerWidth` for siden

## 4. Krav til skrivning af Stylus, skrifttyper og ressourcer

- Det er forbudt at angive `font-family` i almindelige komponenter eller i `demo/`s `.styl`-filer; den sitebredte, online variable skrifttype injiceres samlet via feltet `css:` i [site.nt](../../../site/site.nt) (standardindlæsning af sans-serif-skrifttypen `t` og monospace-skrifttypen `c` fra skrifttypepakken `18s`). [Bg](../../../ui/Bg/) angiver via `@layer base` global skrifttype, arvelighed for formularstyreelementers skrifttype samt monospace-værktøjsklassen `.Mono` (til monospace-visning eller -indtastning tilføjes klassen `Mono` eller der anvendes `<code>`/`<pre>`).
- Skriv standard CSS-egenskaber uden at manuelt at skrive `-webkit`-præfikser; længdeeenheder i styles skal altid være `px` (enheder som `rem`, `em`, `pt`, `cm` er forbudt, med undtagelse af procenter `%` og viewport-mål `dvh`/`vw`); pixelstørrelser skal så vidt muligt være heltal; `bun i` installerer automatisk git-`pre-commit`-hooks, som ved commit tjekker ændrede `.styl`/`.css`-filer og advarer om uautoriserede enheder.
- Stylus må kun bruge grundlæggende indrykning og variabler. Brugerdefinerede funktioner og komplekse mixins er forbudt.
- Generiske knækpile, flage og cirkulære slet-ikoner leveres af `Lg` og bruges som henholdsvis `var(--ico-chevron)`, `var(--ico-check)` og `var(--ico-clear)`. Retning, størrelse og farve justeres med CSS. Pilen peger som udgangspunkt mod højre; tilbagetasten og frem-tasten skal understøtte højre-til-venstre layout.
- Statiske ikoner placeres i `ui/<Comp>/svg/`, og demo-ikoner i `demo/svg/`. Styles refererer til filer via `url('./svg/name.svg')`; farvede ikoner bruger `background-image`, mens ikoner der skal følge teksten i farve bruger `mask-image` og `background-color currentColor`. JS skifter kun klassenavne eller dynamiske geometriparametre.

## 5. SVG-komprimering og distribution

- Når `bun i` køres i dette repo, installeres `pre-commit`-hooks automatisk. Ved commit komprimerer SVGO kun de stagede SVG'er og bevarer element-ID'er og uafhængige stier. Hvis en fil har uforfaldne ændringer, opdaterer hook kun staging-området. SVGO køres ikke under udvikling, build eller i browseren.
- Referer direkte til SVG-filer uden at manuelt at skrælle Base64 eller transkodning. Build-værktøjet konverterer inline figurer til tekstbaserede Data URL'er, transkoderer karakterer som `#` i farver og `%` i størrelser, og bevarer `#id` efter filnavnet.
- `webc dl` bevarer SVG-filer og relative stier. `webc pub` inliner figurer, der kun bruges af én komponent, i komponentens styles. Når flere komponenter refererer til den samme figur, genereres en fælles `svg/<hash>.js`, som de relevante komponenter importerer.
- Online sites inliner som udgangspunkt SVG'er på maksimalt 4 KiB; større figurer udsendes separat. Gensygelige inline figurer genbruges via CSS-variabler. Offline apps pakker figurer ind i `app.js`.
