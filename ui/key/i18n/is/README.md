# Greining á stöðu lyklaborðsinntöku og virkjun aðgengisleiða

Býður upp á greiningu á ritanlegum inntakselementum og bindingu við Enter / Space til að virkja þau, sem hægt er að nota fyrir sérsniðna hnappa og almennt flýtilykla.

## Lykilatriði við innlimun

Þegar lyklaborðsvirkjun er innlimuð í sérsniðin stýrielement, notaðu `onKeyTap(el, fn)` til að binda Enter- og billyklana og keyrðu afbindingarfallið sem skilað verður við afbindingu. Innbyggðir hnappar hafa þegar lyklaborðsvirkjun. Fyrir flýtilykla á síðunni má fyrst útiloka textainnslátt með `isEditable(event.target)`.

## Notkunardæmi

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## Útflutningsviðmót

- `isEditable(el)`: Greinir hvort hnúturinn sé `INPUT`, `TEXTAREA`, `SELECT` eða ritanlegt svæði
- `onKeyTap(el, fn)`: Bindur `Enter`- og `Space`-takkavirkjun við hnúta sem eru ekki frumgerðar hnappar og skilar falli sem losar bindinguna

## Listar, net og flipar

- `verticalStep(event)` skilar `-1` fyrir efri lykilann og `1` fyrir neðri lykilann.
- `horizontalStep(event, root?)` meðhöndlar vinstri og hægri lykla eftir lestrarstefnu. Sjálfgefið er að nota stefnu skjalsins, en ef vettvangur er sendur inn er stefnu ákveðið út frá raunverulegri útfarsstefnu vettvangsins.
- Fallin tvö stöðva aðeins sjálfgefna hegðun samsvarandi stefnulykla. Aðrir lyklar, lyklar sem ýst er á meðan innslagsaðferð er að setja saman staf og atburðir sem þegar hafa verið meðhöndlaðir skila öll `0`.
- `cycleIndex(index, delta, size)` fer í hringrás milli beggja enda listans með skrefinu `1` eða `-1`. Þegar ekkert er valið er byrjað í fyrsta eða síðasta lið, og fyrir tóman lista er skilað `-1`.
