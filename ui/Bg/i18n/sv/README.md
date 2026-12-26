# Canvas-bakgrund med sömlös siden och mjukt sken

Tillhandahåller en enhetlig, ljusgråvit sidenbakgrund med mjukt sken samt en grundläggande typografisk återställning för hela webbplatsen. Kan återanvändas i fristående canvas-containrar via `.Bg`.

## Viktiga anslutningspunkter

Importera `import './ui/Bg/_.js'` en gång i applikationens ingångspunkt för att tillämpa bakgrund och teckensnittsregler för hela sidan. Använd klassen `Bg` för lokala behållare. Inga monteringsanrop eller avmonteringshanterare finns.

## Användningsexempel

```js
const canvas = $div('Bg')
```

## Stilmässig beskrivning

- I `@layer base` ställs den globala sans-serif-variabla typsnittet `t` för `html, :host` enhetligt in, med mjuk rullning och typsnittsfjustering, för att undvika att skriva över komponenternas lokala specifikitet
- `html, body` ställs automatiskt in på fast vybakgrund `svg/bg.svg` och huvudsvärtan `var(--c-ink, #111)`
- För `code, kbd, samp, pre` och verktygsklassen `.Mono` (inklusive `.Mono > input` / `.Mono > textarea`) konfigureras det monotypsnittet `c` enhetligt, och `font-family: inherit` aktiveras för formulärkontroller
- Stilklassen `.Bg` kan direkt användas för att fylla bakgrunden i lokala sektioner
