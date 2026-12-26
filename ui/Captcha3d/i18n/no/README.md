---
publish: false
---

# Krystallflyingteller og buebanefighter

Indiespill viser fem flyingteller. Dra fighteren for å sikte, hold nede for å fyre. Ved hvert treff trekkes én eneramme, og flyingteller unngår sideveis.

```js
const game = Captcha3d(stage, field, onBreak, onExpire)
game.setActive(false)
game.drop()
```

- `field` er 5761 byte data generert av oppgaveutgiveren og inneholder bevegelsens startfase samt interlacede mønsterintensiteter. Komponenten har ikke tilgang til korrektsvar, tegnforklaring eller nettverk.
- `onBreak(commands, input, x, y)` mottar operasjonslogg, inntastningstype og brytposisjon. Koordinatsystemet er 1000 × 1200. Tidsavbrudd utløser `onExpire()`. Kun én av de to utfallene utløses.
- `setActive(false)` frigjør taster og stopper tegning. Tiden fortsetter å gå. Fjerning gjøres med `drop()`.
- WebGPU håndterer nebulaser, krystallrefleksjoner og flyingtellerskjell. Ved reduserte dynamiske effekter, tap av enhet eller mangel på WebGPU beholdes flate flyingteller, mønster og identiske kontroller.
- Teksten leveres av komponentens ordbok. Skyveløperen og instruksjonen deler det horisontale midtpunktet. Ved språkbytte oppdateres tekst, tilgjengelighetsnavn og nedtellingssiffer på plass.
