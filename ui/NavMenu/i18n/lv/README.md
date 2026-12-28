# NavMenu — responsīvs augšējās navigācijas izvēlne

Darbvirsmas versijā šķērsvirzienā tiek parādītas savstarpēji neatkarīgas stiklveida kapsulu navigācijas saites (atkal izmantojot `Btn` komponenta `.BtnP` — tās ir tāda paša augstuma un izskata kā labajā pusē esošais `.BtnC`, bet pašreizējais elements `.A` tiek atzīmēts ar ieliektu ēnu). Kad loga platums ir `<= 700px`, tās automātiski tiek sarautas apaļā burgera pogā. Pēc pirmās noklikšķināšanas pēc vajadzības tiek ielādēta sānu izveltnes navigācija `ui/Side`; tiek atbalstīti arī HTML `<a>` saites saraksti ar progresīvu hidratāciju un statisku renderēšanu.

## Integrācijas pamatprincipi

Lai piesaistītu komponentu, izsauciet `NavMenu(dom, pop_dom?, onPick?)`; tas atgriež `[init, setActive, unmount]`. Ar `init(items, active?)` vienlaikus tiek iestatītas saites un pašreizējā lapa; katram elementam nepieciešams tikai `[label, href]`. Kā pašreizējo lapu var norādīt saites adresi vai indeksu, sākot no 0; ja tas netiek norādīts, tiek saglabāta iepriekšējā izvēle. Lai mainītu tikai pašreizējo lapu, izmantojiet `setActive(key)`.

Gan darbvirsmas navigācija, gan mobilā izveltnes izvēlne izmanto vienu un to pašu opcionālo `onPick(href, index, label)`; funkcijai nav jāatgriež vērtība. Ja tiek nodots atgriezeniskais izsaukums, pāreju apstrādā lietotne. Statiskajai navigācijai izmantojiet `navMenuHydrate`, lai piesaistītu jau esošās saites; atinstalēšanas laikā izsauciet atgriezto tīrīšanas funkciju.

## Lietošana

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// Renderēšana klienta pusē
const [init, setActive, unmount] = NavMenu(nav_left, document.body)
init([
  ['Sākumlapa', '/zh/'],
  ['Dokumentācija', '/zh/doc/dev'],
  ['Komponenti', '/zh/ui/']
], '/zh/')

// SSG statiskais HTML ar pakāpenisku hidrēšanu (saglabājot SEO draudzīgās <a> iezīmes)
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## Iespējas

- Darbvirsmas versijas `.NavList > .NavLink.BtnP` un mobilās versijas izveltnes `.NavDrawer > .NavLink` izmanto vienu un to pašu stāvokli
- Darbvirsmas versijas saites stils pilnībā izriet no `.BtnP` — papildu rāmji nav nepieciešami, kreisā mala atrodas tajā pašā līmenī kā lapas satura bloks `.PageW`, un negatīvas malas attāluma kompensācija nav vajadzīga
- Atbalsta gan SSG iepriekšējo renderēšanu un tiešo izvadi, gan tīkla klienta renderēšanu

## Parametri un eksportētie elementi

- Noklusējuma eksports ir `NavMenu(dom, pop_dom = null, onPick = null)`, kas atgriež `[init, setActive, unmount]`. `pop_dom` ir konteiners mobilās izveltnes piesaistei; ja tas netiek norādīts, tiek izmantots izvēlnes saknes elements.
- `init(items, active = iepriekšējā izvēle)` iestata saites sarakstu un pašreizējo elementu. Katrs elements ir `[label, href]`, bet `active` var būt saites adrese vai indekss, sākot no 0.
- `setActive(indexOrHref)` atjaunina pašreizējo elementu un paslēpj mobilās izveltnes izvēlni. `onPick(href, index, label)` tiek izsaukts, noklikšķinot uz darbvirsmas versijas vai izveltnes; pirms izsaukuma jau ir atjaunināts pašreizējais elements un novērsta dzimtā pāreja.
- Nosauktais eksports `navMenuHydrate(root, pop_dom = $root(), onPick = null)` pārņem iepriekš renderētu `.NavMenu`; `pop_dom` noklusējuma vērtība ir lapas saknes elements, un funkcija atgriež atinstalēšanas funkciju. Ja trūkst pogas vai saraksta, tiek atgriezta tukša darbības funkcija.
