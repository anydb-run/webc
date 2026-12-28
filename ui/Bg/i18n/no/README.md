# Sømløst silkeaktig mykkglans-lerretsbakgrunn

Gir hele nettstedet en enhetlig, lys gråhvit silkeaktig bakgrunn med myk glans og en grunnleggende typografi-tilbakestilling. Kan gjenbrukes i separate lerretskontainere via `.Bg`.

## Viktige punkter for integrering

Importer `import './ui/Bg/_.js'` én gang i applikasjonsinngangen for å anvende bakgrunns- og skriftregler for hele siden. Bruk klassen `Bg` for lokale beholdere. Det finnes ingen monteringsreturkall eller avmonteringshåndtak.

## Brukseksempel

```js
const canvas = $div('Bg')
```

## Stilforklaring

- I `@layer base` settes `html, :host` konsistent med global, variabel sans-serif-font `t`, jevn rulling og typografisk finjustering, uten å overskrive komponentenes lokale spesifisitet
- Setter automatisk fast viewport-bakgrunn `svg/bg.svg` og hovedblekkfarge `var(--c-ink, #111)` for `html, body`
- Konfigurerer monospace-font `c` konsistent for `code, kbd, samp, pre` og verktøyklassen `.Mono` (inkl. `.Mono > input` / `.Mono > textarea`), og aktiverer `font-family: inherit` for skjemaelementer
- Stilklassen `.Bg` kan brukes direkte til å fylle bakgrunnen i lokale blokker
