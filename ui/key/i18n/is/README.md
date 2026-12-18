# Greining á stöðu lyklaborðsinntöku og virkjun aðgengisleiða

Býður upp á greiningu á ritanlegum inntakselementum og bindingu við Enter / Space til að virkja þau, sem hægt er að nota fyrir sérsniðna hnappa og almennt flýtilykla.

## Notkunardæmi

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## Útflutningsviðmót

- `isEditable(el)`: Greinir hvort hnúturinn sé `INPUT`, `TEXTAREA`, `SELECT` eða ritanlegt svæði
- `onKeyTap(el, fn)`: Bindur `Enter`- og `Space`-takkavirkjun við hnúta sem eru ekki frumgerðar hnappar og skilar falli sem losar bindinguna
