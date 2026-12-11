# Stil- och sömlös designriktlinje

Baserat på [Lg](../../ui/Lg/) designtokens, [Bg](../../ui/Bg/) sömlös kanvas och [Btn](../../ui/Btn/) knappsystem, håll stilerna enkla och återanvändbara, och undvik att skriva gradienter och mått för hand.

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
- Rullgardinsmenyer använder det anpassade frostatglas-lagret `.SelMenu` från [Select](../../ui/Select/), för att undvika att webbläsarens inbyggda svarta `<select>`-meny förstör den visuella kvaliteten.
- Mobilanpassning och justeringsdetaljer:
  - Listbehållaren `.CardLi` och inmatningsfältet `.SearchHead` i sök-popupen ska ha exakt samma vänstra och högra marginaler
  - På mobiler ska sök-popupen justeras uppåt för att undvika mjukvarutangentbordet, och teckenstorleken i inmatningsfältet ska inte vara mindre än `16px` för att förhindra att iOS zoomar in automatiskt
  - På smala skärmar ska rutnätet automatiskt komprimeras till en enda kolumn, så att sidans `scrollWidth <= innerWidth`

## 4. Skrivkrav för Stylus, typsnitt och resurser

- Det är förbjudet att ställa in `font-family` i vanliga komponenters och `demo/` `.styl`-filer; webbplatsens online-variabla typsnitt injiceras enhetligt via `css:`-fältet i [site.nt](../../site/site.nt) (standardmässigt laddas `18s`-typsnittspaketets sans-serif-stil `t` och monospace-stil `c`). [Bg](../../ui/Bg/) ställer enhetligt in globala typsnitt, typsnittsärftning för formulärkontroller samt verktygsklassen `.Mono` för monospace via `@layer base` (för monospace-visning eller inmatning, lägg enhetligt till klassen `Mono` eller använd `<code>`/`<pre>`).
- Skriv med standard-CSS-egenskaper och undvik att manuellt lägga till `-webkit-`prefix. Använd helst heltalsvärden för pixelmått (`px`).
- Stylus ska endast använda grundläggande indrag och variabler; anpassade funktioner och komplexa mixins är förbjudna.
- Placera komponentikoner i `ui/<Comp>/svg/` och referera till dem i `_.styl` med den relativa sökvägen `./svg/xxx.svg`. `webc dl` och `webc pub` skannar automatiskt, infogar direkt eller extraherar och deduplicerar dem.
