# Vurdering av tastaturinndata og utløsing for tilgjengelighet

Tilbyr vurdering av redigerbare inndataelementer og binding for aktivering med Enter / Space, for bruk i tilpassede knapper og globale hurtigtaster.

## Bruksempel

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## Eksporterte grensesnitt

- `isEditable(el)`: Vurderer om noden er `INPUT`, `TEXTAREA`, `SELECT` eller et redigerbart område
- `onKeyTap(el, fn)`: Binder utløsing med `Enter` og `Space` til noder som ikke er native knapper, og returnerer en funksjon for å fjerne bindingen
