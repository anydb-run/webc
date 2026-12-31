# Stil- och sömlös designriktlinje

Baserat på [Lg](../../../ui/Lg/) designtokens, [Bg](../../../ui/Bg/) sömlös kanvas och [Btn](../../../ui/Btn/) knappsystem, håll stilerna enkla och återanvändbara, och undvik att skriva gradienter och mått för hand.

## 1. Återanvändning av grundläggande stilkomponenter och variablar

- Färg-, gradient- och layoutparametrar som återanvänds på flera ställen bör först och främst använda kärnvariabler som är kortfattat definierade med `Lg` i `:root` (med fallback-standardvärden för att även möjliggöra isolerad förhandsgranskning av enskilda komponenter); lokala visuella värden som endast används i en enskild komponent skrivs direkt i komponentens `_.styl`-fil:
  - Färghierarki: `var(--c-ink, #111)`, `var(--c-txt, #333)`, `var(--c-sub, #666)`, `var(--c-meta, #86868b)`, `var(--c-line, #00000014)`
  - Betoning och återkoppling: `var(--c-main, #0071e3)`, `var(--c-ok, #0a7c50)`, `var(--c-err, #dc2626)`
  - Ytor och rubriker: `var(--bg-glass)`, `var(--bg-main)`, `var(--bg-head)`, `var(--sh-head)`
  - Layoutrytm: `var(--w-max)`, `var(--pad-x)`, `var(--inset-x)`, `var(--sp-sec)`
- Knappstilar ska enhetligt importeras i JS med `import '../Btn/_.js'` och klassnamnen ska återanvändas. Det är förbjudet att skriva över knappstorlekar och bakgrunder i affärskomponenter eller `demo/_.styl`:
  - `.Btn` / `.Btn.Main` / `.Btn.Err`: vanliga, primära respektive varningsknappar
  - `.BtnC`: cirkulära flytande verktygsknappar på `44x44px` (gemensamma för `Back`, `I18nBtn` och `SearchBtn`)
  - `.BtnIco`: inline-ikonknappar på `32x32px` (får automatiskt `flex-shrink: 0` för att förhindra ihoptryckning och radbrytning)
- Felsökningsbakgrunder för sidor eller enskilda komponenter ska enhetligt återanvända den sömlösa silkeslena mjukbelysta kanvaden via JS med `import '../Bg/_.js'`. Kopiera och klistra inte in gradientbakgrunder.

## 2. Omfattning och klassnamnskonflikter

- All stilkod ska placeras under komponentens egen rotklass (t.ex. `.Card`, `.Tab`, `.Box`).
- Klassnamn för underliggande element inom en komponent får inte ha samma namn som andra komponenters rotklasser, för att förhindra stiltvärsättning vid kombinerad montering:
  - Innehållsbehållaren i en `Box`-popup använder `.BoxCard` och får inte ha samma namn som `.Card` i `Card`-komponenten
  - Tabellistan i `Tab` använder `.TabNav` och får inte ha samma namn som `.Nav` i `Nav`-komponenten (för att undvika att ärva `pointer-events: none`)
  - Visningselementen i `Scroll` använder `.Item` och får inte ha samma namn som `.Card`
- `@import` mellan komponenter i `_.styl` eller `demo/_.styl` är förbjudet. Beroende stilar ska istället inkluderas automatiskt via JS med `import '../Other/_.js'`.

## 3. Detaljer för sömlös flytande glasdesign

- Ta bort nästlade vita rutor: placera innehållet direkt på den flytande `Bg`-kanvaden och undvik tunga vita paneler samt övergripande vita toppfält.
- Rullgardinsmenyer använder det anpassade frostatglas-lagret `.SelMenu` från [Select](../../../ui/Select/), för att undvika att webbläsarens inbyggda svarta `<select>`-meny förstör den visuella kvaliteten.
- Mobilanpassning och justeringsdetaljer:
  - Listbehållaren `.CardLi` och inmatningsfältet `.SearchHead` i sök-popupen ska ha exakt samma vänstra och högra marginaler
  - På mobiler ska sök-popupen justeras uppåt för att undvika mjukvarutangentbordet, och teckenstorleken i inmatningsfältet ska inte vara mindre än `16px` för att förhindra att iOS zoomar in automatiskt
  - På smala skärmar ska rutnätet automatiskt komprimeras till en enda kolumn, så att sidans `scrollWidth <= innerWidth`

## 4. Skrivkrav för Stylus, typsnitt och resurser

- Det är förbjudet att ställa in `font-family` i vanliga komponenters och `demo/` `.styl`-filer; webbplatsens online-variabla typsnitt injiceras enhetligt via `css:`-fältet i [site.nt](../../../site/site.nt) (standardmässigt laddas `18s`-typsnittspaketets sans-serif-stil `t` och monospace-stil `c`). [Bg](../../../ui/Bg/) ställer enhetligt in globala typsnitt, typsnittsärftning för formulärkontroller samt verktygsklassen `.Mono` för monospace via `@layer base` (för monospace-visning eller inmatning, lägg enhetligt till klassen `Mono` eller använd `<code>`/`<pre>`).
- Skriv standard-CSS-egenskaper, skriv inte `-webkit-`-prefix manuellt; använd `px` för alla längdenheter i stilen (använd inte `rem`, `em`, `pt`, `cm` m.fl., undantaget procent `%` och viewport-enheter `dvh`/`vw`), pixelstörrelser ska helst vara heltal; `bun i` installerar automatiskt en git-`pre-commit`-krok som vid commit kontrollar ändrade `.styl`/`.css`-filer och varnar för otillåtna enheter.
- Stylus ska endast använda grundläggande indrag och variabler; anpassade funktioner och komplexa mixins är förbjudna.
- Generella chevron-pilar, bockar och cirkulära rensningsikoner tillhandahålls av `Lg` och används respektive med `var(--ico-chevron)`, `var(--ico-check)` och `var(--ico-clear)`. Anpassa riktning, storlek och färg med CSS. Pilar pekar som standard åt höger; tillbaka- och framåtknappar ska anpassas för höger-till-vänster-layout.
- Statiska ikoner placeras i `ui/<Comp>/svg/`, ikoner enbart för demo i `demo/svg/`. Stilen refererar till filer via `url('./svg/name.svg')`; färgade ikoner använder `background-image`, ikoner som byter färg med texten använder `mask-image` och `background-color currentColor`. JS växlar endast klassnamn eller dynamiska geometriska parametrar.

## 5. SVG-komprimering och distribution

- Att köra `bun i` i detta repo installerar automatiskt en `pre-commit`-krok. Vid commit komprimerar SVGO endast de staggade SVG:erna och bevarar element-ID:n och fristående stigar. Om samma fil har instaggade ändringar uppdaterar krokot endast staging-området. SVGO körs inte under utveckling, bygge eller i webbläsarens körning.
- Referera till SVG-filer direkt, utan att skriva Base64 eller undanmattningar för hand. Byggnadsverktyget inlinar grafik som textbaserade Data URL:er, undanmattar `#` i färger, `%` i storlekar m.m. och bevarar `#id` efter filnamnet.
- `webc dl` bevarar SVG-filer och relativa sökvägar. `webc pub` inlinar grafik som enbart används av en komponent i komponentens stilar. När flera komponenter refererar till samma grafik genereras en gemensam `svg/<hash>.js` som importeras av respektive komponent.
- Webbplatsen i linje inlinar som standard SVG:er upp till 4 KiB; större grafik exporteras separat. Dubblettade inlinade grafik återanvänds via CSS-variabler. Offline-appar paketar grafik i `app.js`.
