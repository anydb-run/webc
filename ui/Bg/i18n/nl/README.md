# Naadloze zijden zachtglans-canvasachtergrond

Biedt een uniforme, lichtgrijs-witte zijden zachtglans-achtergrond en een basisreset voor typografie op de hele site. Kan via `.Bg` worden hergebruikt in afzonderlijke canvascontainers.

## Toegangspunten

Importeer één keer `import './ui/Bg/_.js'` in de entry van de applicatie om de achtergrond- en lettertype-regels voor de hele pagina toe te passen. Gebruik de `Bg`-klasse voor lokale containers. Er zijn geen mount-callbacks of unmount-handels.

## Gebruiksvoorbeeld

```js
const canvas = $div('Bg')
```

## Stijlbeschrijving

- Stel in `@layer base` uniform de globale schreefloze variabele letter `t` in voor `html, :host`, samen met vloeiend scrollen en lettertypefijnaanpassing, om te voorkomen dat de lokale specificiteit van componenten wordt overschreven
- Stel automatisch de vaste viewport-achtergrond `svg/bg.svg` en de hoofdinktzwarte kleur `var(--c-ink, #111)` in voor `html, body`
- Configureer uniform het monospace-lettertype `c` voor `code, kbd, samp, pre` en de utility-class `.Mono` (inclusief `.Mono > input` / `.Mono > textarea`), en schakel `font-family: inherit` in voor formulierbesturingselementen
- De stijlklasse `.Bg` kan direct worden gebruikt voor de achtergrondvulling van lokale blokken
