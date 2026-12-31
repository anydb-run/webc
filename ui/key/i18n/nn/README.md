# Vurdering av tastaturinndatastatus og utløysing for tilgjengelegheit

Tilhandlar avgjerding av redigerbare inndataelement og binding for Enter / Space-tasturaktivering, til bruk med eigne knappar og globale snarvegar.

## Viktige punkt ved integrering

Når du integrerer tastaturaktivering for eit eige kontroll, bruker du `onKeyTap(el, fn)` til å binde Enter- og mellomromstasten. Ved avinstallering køyrer du den returnerte avbindingsfunksjonen. Innbygde knappar har allereie tastaturaktivering. For snarvegar på sida kan du først bruke `isEditable(event.target)` for å utelate tekstinnmating.

## Bruksempel

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## Eksporterte grensesnitt

- `isEditable(el)`：Avgjer om noden er `INPUT`, `TEXTAREA`, `SELECT` eller eit redigerbart område
- `onKeyTap(el, fn)`：Binder `Enter`- og `Space`-tastane til utløysing for ikkje-native knappnodar og returnerer ein funksjon for å fjerne bindinga

## Listar, ruter og faner

- `verticalStep(event)` returnerer `-1` ved opp-tast og `1` ved ned-tast.
- `horizontalStep(event, root?)` handterer venstre- og høgre-tastane ut frå lesaretninga. Som standard blir dokumentretninga brukt. Dersom ein container er gitt, blir den faktiske oppstillingsretninga til containera brukt.
- Desse to funksjonane hindrer berre standardatferda for den aktuelle retningstasten. Andre tastar, tastetrykk under komposisjon i inndata-metoden og hendingar som allereie er handsama, gir alle returneringsverdien `0`.
- `cycleIndex(index, delta, size)` syklar mellom endane av lista med steg `1` eller `-1`. Dersom ingenting er valt, startar han frå det første eller siste elementet. Ei tom liste gir `-1`.
