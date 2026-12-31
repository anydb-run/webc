# Klaviatūros įvesties būsenos nustatymas ir prieinamumo veiksmų sužadinimas

Suteikia redaguojamų įvesties elementų nustatymą ir Enter / Space klavišų aktyvavimo sujungimą, skirtą pasirinktiniams mygtukams ir visuotiniams klavišų deriniams.

## Prieigos pagrindai

Kartu pasirinktiniam valdikliui pritaikant klaviatūros aktyvavimą, naudokite `onKeyTap(el, fn)`, kad susietumėte Enter ir tarpo klavišus, o atjungiant – iškvieskite grąžinamą atjungimo funkciją. Originalūs mygtukai jau turi klaviatūros aktyvavimo elgseną. Prieš nustatant puslapio spartuosius klavišus, teksto įvedimui išskirti galima pasinaudoti `isEditable(event.target)`.

## Naudojimo pavyzdys

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## Eksportuojami metodai

- `isEditable(el)`：nustato, ar mazgas yra `INPUT`, `TEXTAREA`, `SELECT` arba redaguojama sritis
- `onKeyTap(el, fn)`：priskiria `Enter` ir `Space` klavišų sužadinimą nenuorodiniams mygtukams ir grąžina funkciją, atšaukiančią šį susiejimą

## Sąrašai, tinkleliai ir skirtukai

- `verticalStep(event)` paspaudus viršutinę rodyklę grąžina `-1`, o paspaudus apatinę – `1`.
- `horizontalStep(event, root?)` apdoroja kairės ir dešinės rodykles pagal skaitymo kryptį. Numatyta dokumento kryptis; nurodžius konteinerį, kryptis nustatoma pagal jo faktinę išdėstymo kryptį.
- Abi funkcijos blokuoja tik atitinkamų krypčių klavišų numatytąją elgseną. Kitiems klavišams, klaviatūros įvesties sistemos simbolių sudarymo metu paspaustiems klavišams ir jau apdorotiems įvykiams grąžinama `0`.
- `cycleIndex(index, delta, size)` su žingsniu `1` arba `-1` cikliškai pereina tarp sąrašo galų. Kai elementas nepasirinktas, pradedama nuo pirmojo arba paskutinio elemento, o tuščiam sąrašui grąžinama `-1`.
