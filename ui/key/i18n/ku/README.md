# Tesbîtkirina rewşa têketina klavyeyê û çalakkirina aksesîblî

Tesbîtkirina hêmanên têketinê yên sererastbar û girêdana çalakkirina bi klavyeya Enter / Space peyda dike, ji bo bikaranîna bişkojkên xwerûkirî û kurtkirinên klavyeyê yên giştî.

## Xalên girêdanê

Dema ku hûn kontrola xweser bi çalakkirina klavyeyê ve girêdidin, bi `onKeyTap(el, fn)` klavyeyên Enter û valahiyê ve girêdin; dema rakirinê, fonksiyona veqetandinê ya ku vedigere bimeşînin. Bişkokên resen jixwe xwedî tevgera çalakkirina klavyeyê ne. Ji bo kurtkeyên rûpelê, hûn dikarin pêşî bi `isEditable(event.target)` têketinên nivîsê derxin.

## Mînaka bikaranînê

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## Navberên derxistinê

- `isEditable(el)`: Tesbîtk dike ka nodek `INPUT`, `TEXTAREA`, `SELECT` an herêmeke sererastbar e
- `onKeyTap(el, fn)`: Ji bo nodeyên bişkojkên ne-destpêkî çalakkirina bi klavyeyên `Enter` û `Space` girêdide û fonksiyona rakirina girêdanê vedigere

## Lîste, tor û pelên etîketan

- `verticalStep(event)` bi zextandina bişka jorê `-1` vedigere, bi zextandina bişka jêrê jî `1` vedigere.
- `horizontalStep(event, root?)` bişkokên çep û rastê li gorî arasteya xwendinê rê dide. Bi awayê bingehîn arasteya belgeyê tê bikaranîn; dema konteynerek tê derbaskirin, biryar li gorî arasteya rastîn a rêzkirina wê tê dayîn.
- Her du fonksiyon tenê tevgera bingehîn a bişkokên arasteya têkildar asteng dikin. Ji bo bişkokên din, bişkokên di dema nivîsandina bi rêbaza têketinê de û bûyerên ku jixwe hatine rêvebirin, `0` vedigerin.
- `cycleIndex(index, delta, size)` bi mezinahiya gavê `1` an `-1` li ser her du seriyên lîsteyê digere. Dema ti nehatiye hilbijartin, ji hêlana yekem an ya dawî dest pê dike; ji bo lîsteyeke vala `-1` vedigere.
