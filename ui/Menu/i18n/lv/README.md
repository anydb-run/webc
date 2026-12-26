# Griestē piestiprināts matēta stikla sānu navigācijas izvēlne

Neraugāma šķidra stikla griestu un sānu navigācijas panelis (bez ārējām ēnām), kas, izmantojot `var(--nav-top, 68px)`, plūstoši sinhronizējas ar augšējās navigācijas joslas paslēpšanu/unrādīšanu, nosakot pozīciju un ierobežojot redzamās zonas augstumu. Tas ietver virsrakstu nodalošu līniju, vairāku līmeņu iekšējo atkāpi (`.L3`) un pašreizējā stāvokļa zilu indikācijas joslu kreisajā pusē, kā arī atbalsta dinamisko CSR renderēšanu un SSG progresīvo hidratāciju.

## Pievienošanas pamatprincipi

Norādiet sarakstu `[label, href, active, level]`, lai saglabātu saites sākotnējo darbību. Ja nepieciešama vietnes iekšējā navigācija, norādiet `onPick(href, index, label)`; atlasītais elements tiks atjaunināts vispirms. Jau esošu statisku izvēlni varat tieši piesaistīt, izmantojot `menuHydrate`. Atinstalēšanas laikā izsauciet attiecīgo tīrīšanas funkciju.

## Lietošanas piemērs

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { init, setActive, unmount } = Menu(host, navigate)
init('Dokumentācija', [
  ['Ātrā sākšana', '#start', true],
  ['Saturs struktūra', '#tree', false, 3]
])

// Progresīvas hidratācijas statiskā renderēšanas DOM
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## Parametri un eksporta funkcijas

- `Menu(dom, onPick = null, cls = '')` piesaista sānu paneli un atgriež `{ root, init, setActive, unmount }`. `cls` tiek pievienots saknes mezgla klašu sarakstam.
- `init(title, item_li)` sinhroni atjaunina virsrakstu un saites sarakstu. Katrs elements ir `[label, href, active?, level?]`; ja `level` ir lielāks par 2, tiek izmantotas tādas iekšējas atkāpes klases kā `.L3`, bet, ja tas nav norādīts, elements tiek apstrādāts kā pirmā līmeņa elements. Ja virsraksts ir tukša virkne, virsraksta josla tiek paslēpta.
- `setActive(indexOrHref)` atjaunina pašreizējo elementu, izmantojot indeksu no nulles vai saites adresi, un ritina līdz redzamajai vietai.
- Pēc `onPick(href, index, label)` norādīšanas pirms saites noklikšķināšanas tiek atjaunināts pašreizējais elements, novērsta sākotnējā pāreja un izsaukta atgriezeniskā saite; pēc tās pabeigšanas navigāciju nosaka lietotne.
- Nosauktais eksports `menuHydrate(root, onPick = null)` tieši pārņem iepriekš renderēto `.Menu` mezglu un atgriež `[setActive, unmount]`. Ja mezglam trūkst `.MenuList`, tiek atgriezta tukšas darbības funkcija.
