# Bestemmelse af tastaturinputstatus og tilgængelighedsaktivering

Tilbyder bestemmelse af redigerbare inputelementer samt binding til Enter / Space-tastaturaktivering, til brug i brugerdefinerede knapper og globale genvejstaster.

## Brugseksempel

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## Eksporteret grænseflade

- `isEditable(el)`: afgør, om noden er et `INPUT`, `TEXTAREA` eller `SELECT`-element eller et redigerbart område
- `onKeyTap(el, fn)`: binder `Enter`- og `Space`-tastens udløsning til en ikke-native knapnode og returnerer en funktion til at fjerne bindingen
