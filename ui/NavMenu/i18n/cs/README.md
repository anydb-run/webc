# NavMenu – responzivní horní navigační nabídka

Na plošině se zobrazují vodorovně nezávislé navigační odkazy ve skleněných kapslích (opětovně využívají `.BtnP` komponenty `Btn`, mají stejnou výšku a vizuální zpracování jako `.BtnC` napravo; aktuální položka `.A` je označena vnořeným stínem). Při šířce prohlížeče `<= 700px` se automaticky sbalí do kruhového hamburgerového tlačítka. Při prvním kliknutí se na vyžádání načte postranní zásuvka `ui/Side`. Zároveň podporuje seznam odkazů HTML `<a>` s progresivní hydratací statického vykreslení.

## Klíčové body integrace

Pro připojení zavolejte `NavMenu(dom, pop_dom?, onPick?)`, což vrátí `[init, setActive, unmount]`. Pomocí `init(items, active?)` nastavíte současně seznam odkazů i aktuální stránku; každá položka stačí mít tvar `[label, href]`. Jako aktuální stránku lze předat adresu odkazu nebo index začínající na 0; při vynechání se použije předchozí volba. Samostatnou změnu aktuální stránky provedete pomocí `setActive(key)`.

Navigace pro plošinu i mobilní zásuvka sdílejí volitelný `onPick(href, index, label)`, který nemusí vracet žádnou hodnotu. Po předání této zpětné vazby zajistí aplikace přesměrování. Pro statickou navigaci použijte `navMenuHydrate` k navázání vazby na již existující odkazy; při odinstalaci zavolejte vrácenou funkci čištění.

## Použití

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// Vykreslení na straně klienta
const [init, setActive, unmount] = NavMenu(nav_left, document.body)
init([
  ['Domovská stránka', '/zh/'],
  ['Dokumentace', '/zh/doc/dev'],
  ['Komponenty', '/zh/ui/']
], '/zh/')

// SSG statické HTML s progresivní hydratací (zachovává přímo vykreslené značky <a> pro SEO)
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## Vlastnosti

- `.NavList > .NavLink.BtnP` na ploše a `.NavDrawer > .NavLink` v mobilní posuvné nabídce sdílejí stejný stav.
- Vzhled odkazů na ploše vychází výhradně z `.BtnP`, bez dodatečného rámečku; levý okraj je zarovnán s obsahem stránky `.PageW`, takže není potřeba kompenzace záporným marginem.
- Podporuje přímé vykreslení předgenerované pomocí SSG i vykreslení na straně webového klienta.

## Parametry a exporty

- Výchozí export `NavMenu(dom, pop_dom = null, onPick = null)` vrací `[init, setActive, unmount]`. `pop_dom` je kontejner pro připojení mobilní zásuvky; při vynechání se použije kořenový uzel nabídky.
- `init(items, active = předchozí volba)` nastaví seznam odkazů i aktuální položku. Každá položka má tvar `[label, href]` a jako `active` lze předat adresu odkazu nebo index začínající na nulu.
- `setActive(indexOrHref)` aktualizuje aktuální položku a skryje mobilní zásuvku. `onPick(href, index, label)` se spustí při kliknutí na plošině nebo v zásuvce; aktuální položka je před spuštěním již aktualizována a původní navigace je zablokována.
- Název exportu `navMenuHydrate(root, pop_dom = $root(), onPick = null)` převzme předem vykreslenou `.NavMenu`; `pop_dom` výchoze představuje kořenový uzel stránky. Vrací funkci pro odinstalaci. Pokud chybí tlačítko nebo seznam, vrátí prázdnou funkci.
