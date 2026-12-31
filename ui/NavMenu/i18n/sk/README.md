# NavMenu – responzívne horné navigačné menu

Na stolnej verzii sa navigačné odkazy zobrazujú vodorovne ako navzájom nezávislé sklenené kapsuly (opätovne sa využíva `.BtnP` z `Btn`, s rovnakou výškou a vizuálnym štýlom ako `.BtnC` napravo; aktuálna položka `.A` je vyznačená vnútorným tieňom). Pri šírke okna `<= 700px` sa automaticky zbalia do kruhového hamburgerového tlačidla. Pri prvom kliknutí sa podľa potreby načíta bočný posuvný panel `ui/Side`, pričom je podporovaný aj zoznam odkazov HTML `<a>` s progresívnou hydrataciou a statickým vykresľovaním.

## Kľúčové body integrácie

Zavolajte `NavMenu(dom, pop_dom?, onPick?)` na pripojenie, čo vráti `[init, setActive, unmount]`. Pomocou `init(items, active?)` nastavíte súčasne odkazy aj aktuálnu stránku; každá položka potrebuje iba `[label, href]`. Ako aktuálnu stránku môžete zadať adresu odkazu alebo index začínajúci od 0; ak ho vynecháte, použije sa predchádzajúca voľba. Na samostatné prepnutie aktuálnej stránky použite `setActive(key)`.

Stolná navigácia aj mobilný posuvný panel spoločne využívajú voliteľný `onPick(href, index, label)`, ktorý nemusí vracať hodnotu. Ak sa poskytne spätné volanie, presmerovanie spracuje aplikácia. Pri statickej navigácii zavolajte `navMenuHydrate` na prepojenie už existujúcich odkazov a pri odmontovaní zavolajte vrátenú funkciu na čistenie.

## Použitie

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// Vykresľovanie na strane klienta
const [init, setActive, unmount] = NavMenu(nav_left, document.body)
init([
  ['Domovská stránka', '/zh/'],
  ['Dokumentácia', '/zh/doc/dev'],
  ['Komponenty', '/zh/ui/']
], '/zh/')

// SSG – statické HTML s progresívnou hydrataciou (zachovanie priamo generovaných značiek <a> pre SEO)
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## Vlastnosti

- Stolná verzia `.NavList > .NavLink.BtnP` a mobilný posuvný panel `.NavDrawer > .NavLink` zdieľajú rovnaký stav.
- Vzhľad odkazov v stolnej verzii vychádza výlučne z `.BtnP`, bez dodatočného vonkajšieho okraja; ľavý okraj je zarovnaný s obsahom stránky `.PageW`, kompenzácia zápornej vonkajšej vzdialenosti nie je potrebná.
- Podporuje priame generovanie pri predvykresľovaní SSG aj vykresľovanie na strane webového klienta

## Parametre a exporty

- Predvolene sa exportuje `NavMenu(dom, pop_dom = null, onPick = null)`, čo vráti `[init, setActive, unmount]`. `pop_dom` je kontajner na pripojenie mobilného posuvného panela; ak sa vynechá, použije sa koreňový uzol ponuky.
- `init(items, active = posledná voľba)` nastaví zoznam odkazov a aktuálnu položku. Každá položka má tvar `[label, href]` a ako `active` možno zadať adresu odkazu alebo index začínajúci od nuly.
- `setActive(indexOrHref)` aktualizuje aktuálnu položku a zbalí mobilný posuvný panel. `onPick(href, index, label)` sa spustí pri kliknutí na stolnej verzii alebo v posuvnom paneli; aktuálna položka je pred spustením už aktualizovaná a natívne presmerovanie je zablokované.
- Názvovo sa exportuje `navMenuHydrate(root, pop_dom = $root(), onPick = null)`: prevezme vopred vykreslený `.NavMenu`, pričom `pop_dom` má predvolene hodnotu koreňového uzla stránky a vráti funkciu na odmontovanie. Ak chýbajú tlačidlá alebo zoznam, vráti sa funkcia bez operácie.
