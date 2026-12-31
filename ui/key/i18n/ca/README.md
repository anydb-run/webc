# Determinació de l'estat d'entrada del teclat i activació per a accessibilitat

Ofereix la determinació d'elements d'entrada editables i l'enllaç d'activació mitjançant Enter / Space, per a botons personalitzats i dreceres globals.

## Punts clau d'integració

Quan integreu l'activació per teclat en controls personalitzats, utilitzeu `onKeyTap(el, fn)` per associar les tecles Enter i Espai; en desvincular-los, executeu la funció de desvinculació que retorna. Els botons nadius ja tenen comportament d'activació per teclat. Per a les dreceres de teclat a nivell de pàgina, primer podeu excloure els camps d'entrada de text mitjançant `isEditable(event.target)`.

## Exemple d'ús

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## Interfícies d'exportació

- `isEditable(el)`: Determina si un node és `INPUT`, `TEXTAREA`, `SELECT` o una àrea editable
- `onKeyTap(el, fn)`: Enllaça l'activació per les tecles `Enter` i `Space` a nodes que no siguin botons nadius i retorna la funció de desvinculació

## Llistes, graella i pestanyes

- `verticalStep(event)` retorna `-1` quan es prem la tecla de dalt i `1` quan es prem la de baix.
- `horizontalStep(event, root?)` gestiona les tecles dreta i esquerra segons la direcció de lectura. Per defecte, utilitza la direcció del document; quan s'hi passa un contenidor, es determina la direcció segons l'orientació real de disseny del contenidor.
- Ambdues funcions només impedeixen el comportament predeterminat de les tecles de direcció corresponents. Per a altres tecles, les tecles premudes durant la composició de text amb el mètode d'entrada (IME) i els esdeveniments ja processats, retornen `0`.
- `cycleIndex(index, delta, size)` recorre cíclicament pels extrems de la llista segons el pas `1` o `-1`. Quan no hi ha cap element seleccionat, comença pel primer o l'últim element; si la llista és buida, retorna `-1`.
