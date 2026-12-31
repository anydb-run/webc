# Vurdering av tastaturinndata og utløsing for tilgjengelighet

Tilbyr vurdering av redigerbare inndataelementer og binding for aktivering med Enter / Space, for bruk i tilpassede knapper og globale hurtigtaster.

## Viktige punkter for integrering

Når du integrerer tastaturaktivisering for tilpassede kontroller, binder du Enter- og mellomromstasten med `onKeyTap(el, fn)`. Ved bortmontering utfører du den returnerte avbindingsfunksjonen. Innbygde knapper har allerede tastaturaktivisering. For snarveitaster på siden kan du først bruke `isEditable(event.target)` for å ekskludere tekstfelt.

## Bruksempel

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## Eksporterte grensesnitt

- `isEditable(el)`: Vurderer om noden er `INPUT`, `TEXTAREA`, `SELECT` eller et redigerbart område
- `onKeyTap(el, fn)`: Binder utløsing med `Enter` og `Space` til noder som ikke er native knapper, og returnerer en funksjon for å fjerne bindingen

## Lister, ruter og faner

- `verticalStep(event)` returnerer `-1` ved opp-piltast og `1` ved ned-piltast.
- `horizontalStep(event, root?)` håndterer venstre- og høyre-piltastene ut fra lesretningen. Standard er dokumentets lesretning; sendes det inn en beholder, avgjøres retningen ut fra beholderens faktiske oppsett.
- Begge funksjonene blokkerer bare standardatferden for de tilsvarende piltastene. Andre taster, taster trykket under IME-sammensetning og hendelser som allerede er behandlet, returnerer alle `0`.
- `cycleIndex(index, delta, size)` roterer gjennom begge ender av listen med steg `1` eller `-1`. Når ingenting er valgt, starter den fra første eller siste element. En tom liste returnerer `-1`.
