---
publish: false
---

# Krystaldiscs og buebanedreadnoughts

Indie-spillet præsenterer fem discer. Træk dreadnoughten for at sigte, hold for at affyre. Hvert treff trækker én energi-celle; discene undviger sideværts.

```js
const game = Captcha3d(stage, field, onBreak, onExpire)
game.setActive(false)
game.drop()
```

- `field` er 5761 bytes data genereret af opgavesiden, indeholdende startfase for bevægelse og interlavede mønsterlysstyrker. Komponentet har ingen adgang til korrekt svar, legenda eller netværket.
- `onBreak(commands, input, x, y)` modtager kommandolog, inputtype og brudstilling. Koordinatsystemet er 1000 × 1200. Timeout udløser `onExpire()`. Kun én af de to resultater udløses.
- `setActive(false)` frigiver tasttryk og stopper rendering, mens tiden fortsætter. Fjernelse af komponenten sker via `drop()`.
- WebGPU håndterer stjernehavne, krystal-refleksioner og discenes skaller. Ved reducerede dynamiske effekter, tabt enhed eller manglede WebGPU bevares flade discer, mønstre og identisk betjening.
- Tekster leveres af komponentens ordbog. Skydespor og beskrivelse deler samme horisontale midtpunkt; ved sprogskift opdateres tekst, tilgængelighedsnavne og nedtællingstal på plads.
