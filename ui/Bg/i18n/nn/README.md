# Sømlaus silkebakgrunn med mjukt lys

Gjev heile nettstaden ein samla, svakt gråkvit silkebakgrunn med mjukt lys og grunnleggjande typografisk tilbakestilling, og kan gjenbrukast i uavhengige lerretskonteinarar via `.Bg`.

## Legg inn `import './ui/Bg/_.js'` éin gong i inngangen til applikasjonen, så blir bakgrunns- og skriftreglane for heile sida brukte. For lokale behaldarar nyttar du klassen `Bg`. Det finst ingen monteringsreturkall eller avmonteringshandterarar.

Legg inn `import './ui/Bg/_.js'` éin gong i inngangen til applikasjonen, så blir bakgrunns- og skriftreglane for heile sida brukte. For lokale behaldarar nyttar du klassen `Bg`. Det finst ingen monteringsreturkall eller avmonteringshandterarar.

## Bruksempel

```js
const canvas = $div('Bg')
```

## Styleiningar

- I `@layer base` setjer ein uniform global sans-serif skrifttypevarianse `t`, mjuk rulling og finjustering av skrifttype for `html, :host`, og unngår at den lokale prioriteringa til komponentar vert overskriven
- Automatisk setje fast viewport-bakgrunn `svg/bg.svg` og hovudsvartfarge `var(--c-ink, #111)` for `html, body`
- Konfigurer uniformt monospace-skrifttype `c` for `code, kbd, samp, pre` og verktøyklassen `.Mono` (inkludert `.Mono > input` / `.Mono > textarea`), og aktivér `font-family: inherit` for skjemakontrollar
- Stilklassen `.Bg` kan brukast direkte til bakgrunnsfylling i lokale blokker
