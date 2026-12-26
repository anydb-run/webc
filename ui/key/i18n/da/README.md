# Bestemmelse af tastaturinputstatus og tilgængelighedsaktivering

Tilbyder bestemmelse af redigerbare inputelementer samt binding til Enter / Space-tastaturaktivering, til brug i brugerdefinerede knapper og globale genvejstaster.

## Adgangspunkter

Når du kobler et brugerdefineret kontrol ind med tastaturaktivering, binder du Enter- og mellemrumstasterne med `onKeyTap(el, fn)` og udfører den returnerede afbindingsfunktion ved frakobling. Indbyggede knapper har allerede tastaturaktiveringsadfærd. For genvejstaster på siden kan du først bruge `isEditable(event.target)` til at udelade tekstfelter.

## Brugseksempel

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## Eksporteret grænseflade

- `isEditable(el)`: afgør, om noden er et `INPUT`, `TEXTAREA` eller `SELECT`-element eller et redigerbart område
- `onKeyTap(el, fn)`: binder `Enter`- og `Space`-tastens udløsning til en ikke-native knapnode og returnerer en funktion til at fjerne bindingen

## Liste, gitter og faner

- `verticalStep(event)` returnerer `-1`, når den øverste piltast trykkes, og `1`, når den nederste piltast trykkes.
- `horizontalStep(event, root?)` behandler venstre- og højretasterne efter læseretningen. Som standard bruges dokumentets retning, men hvis en beholder overføres, afgøres det efter beholderens faktiske layoutretning.
- De to funktioner blokerer kun standardadfærden for de tilsvarende piletaster. Andre taster, taster under inputmetodens tegnsammensætning og allerede behandlede hændelser returnerer `0`.
- `cycleIndex(index, delta, size)` cykler med trinlængden `1` eller `-1` mellem listens to ender. Hvis intet er valgt, startes der ved henholdsvis første eller sidste element; for en tom liste returneres `-1`.
