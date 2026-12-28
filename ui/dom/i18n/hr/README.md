# Minimalistička izvorna biblioteka DOM primitiva za web

Alatni skup za izvorne DOM operacije, vezanje događaja i idempotentno čišćenje u pregledaču, bez zavisnosti od trećih strana. Zamenjuje ručno pisane šablonske kodove i kompatibilan je s testiranjem DOM-a bez glave.

## Ključne točke povezivanja

Nakon stvaranja čvora, upotrijebite `$on` za spremanje funkcije za odvezivanje svakog događaja. Funkcijom `$un(un_li, onDone)` spojite ih u jednu funkciju za deinstalaciju koja ih pri izvršavanju oslobađa obrnutim redoslijedom, a zatim poziva `onDone`. Ako treba zamijeniti lokalni prikaz, `$unClear(un_li)` briše samo trenutačni popis, nakon čega se prikupljanje može nastaviti.

## Primer upotrebe

```js
import { $add, $btn, $div, $on, $txt, $unRoot } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'Potvrdi')
$add(box, btn)
$add(dom, box)

const unmount = $unRoot(box, [$on(btn, 'tap', () => {})])
```

## Izvozne interfejske funkcije

- Kreiranje čvorova: `$new(tag, cls)`, `$svg(tag)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (automatski postavlja `type="button"`), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- Čitanje i zapisivanje čvorova: `$txt(el, text)`、`$cls(el, cls)`、`$toggle(el, cls, on)`、`$attr(el, key, val)`、`$get(el, key)`、`$has(el, cls)`、`$one(root, cls)`、`$find(root, cls)`、`$style(el, obj)`
- Operacije sa stablom: `$add(parent, ...children)`、`$ins(parent, child, ref)`、`$rm(el)`、`$clear(el)`、`$root()`
- Događaji i čišćenje: `$on(el, evt, fn, opt)` (podržava preslikavanje `tap -> click` i pasivno praćenje pomeranja), `$hub(target, evt, fn)` (na osnovu `WeakMap + Set` po cilju i događaju deli jedan izvorni slušalac i automatski ga odvezuje kada broj veza padne na nulu), `$esc(fn)`, `un = $un(un_li, onDone)`
- Funkcija `$unRoot(root, un_li = [])` vraća funkciju za deinstalaciju koja se može ponovno pozvati. Pri prvoj deinstalaciji najprije se obrnutim redoslijedom izvršavaju funkcije čišćenja, a zatim se uklanja korijenski čvor.
- Funkcija `$trimChildren(el, count)` zadržava prvih `count` podčvorova i uklanja višak elemenata na kraju. Nakon ažuriranja popisa postojeći čvorovi mogu se ponovno upotrijebiti.
- Funkcija `$onEsc(el, close, enabled?)` pri puštanju tipke Esc sprečava propagaciju događaja i poziva `close()`, a zanemaruje ga tijekom unosa teksta putem metode unosa. Ako se prenese funkcija za provjeru, radnja se izvršava samo ako `enabled()` vraća `true`; u suprotnom se reagiranje prepušta vanjskom sloju. Vraća funkciju za odvezivanje.
- Iz `dom/resize.js` zadano se uvozi `resizeBind`. Funkcija `resizeBind(resize, ...el_li)` pomoću jednog `ResizeObserver`-a prati više čvorova i vraća funkciju za prekidanje praćenja.
- Iz `dom/resize.js` uvezite imenovani uvoz `watchLayout`. `watchLayout(onChange, ...el_li)` istovremeno prati promjene veličine elemenata i događaj dovršenja učitavanja `document.fonts` te vraća idempotentnu funkciju za čišćenje.
- Imenovani import `onDetach` i `onLeave` iz `dom/detach.js`. `onDetach(el, onRemove)` putem zajedničkog MutationObservera s odgođenim učitavanjem poziva povratnicu točno jednom kada priloženi čvor napusti dokument; `onLeave(el, onRemove)` spaja odmontiranje čvora i `pagehide` van BFCachea, osiguravajući da se pokrene samo jednom.

## Pomak, čekanje i slojevito zatvaranje

- Zadani uvoz iz `dom/point.js` je `pointOn`. Poziv `pointOn(document, fn)` pretplaćuje kretanje pokazivača po cijeloj stranici. Proslijeđivanjem elementa umjesto `document` prima se samo kretanje na tom elementu i njegovim čvorovima potomcima. Cijela stranica dijeli isti izvor ulaza. Uz izvorne ažuriracije pokazivača sluša se samo jednom; u ostalim okruženjima zajednički sloj jedinstveno pretvara ulaz mišem i dodirom. Povratna funkcija čita iste koordinate, ID pokazivača, vrstu i ciljni element. Funkcija koju poziv vraća ukida pretplatu, a praćenje se oslobađa kada zadnji pretplatnik odustane.
- `$lang(el)` čita jezičnu oznaku samog elementa ili najbližeg pretka. Ako nije deklarirano ili je oznaka prazna, vraća `undefined`, što je pogodno za proslijeđivanje tokenizatoru.
- `$pointX(rect, event, width = 1)` i `$pointY(rect, event, height = 1)` izravno koriste već izmjereni pravokutnik, pojedinačno vraćaju horizontalnu ili vertikalnu koordinatu i ne ponovno čitaju raspored.
- Funkcija `$point(el, event, width = 1, height = 1)` pretvara položaj pokazivača u `[x, y]` unutar elementa. Zadano vraća relativni položaj, a ako se prenesu širina i visina izvorne slike, vraća se koordinata unutar slike. Zadržava se decimalni broj i vrijednosti izvan granica kako bi se tijekom povlačenja omogućili kontinuirani izračuni.
- Funkcija `$motionReduce()` vraća objekt medijupita za sustavnu postavku „smanji dinamičke efekte“. Čitanjem `.matches` može se doznati trenutačna postavka, a praćenjem događaja `change` reagira se na promjene. Ako okruženje ne podržava `matchMedia`, vraća se `undefined`.
- Funkcija `$reveal(view, item, block = 'nearest')` pomiče samo navedeni okomiti kontejner tako da trenutačna opcija uđe u vidljivo područje. Ako se prenese `'center'`, opcija se postavlja u sredinu. Primjenjivo je na izbornike, rezultate pretrage i padajuće popise.
- Funkcija `$busy(el, active)` postavlja ili uklanja `aria-busy`. Funkcija `$loadBox(host, target?)` unutar nositelja dodaje animaciju čekanja [Load](https://webc.site/zh/ui/Load) i vraća čvor-označitelja. Zadano se čvor-označitelj označava kao zauzet, a ako se prenese `target`, označava se navedeni kontejner. Nakon završetka učitavanja čvor-označitelj se uklanja, a stanje vanjskog kontejnera briše se pozivom `$busy(target, false)`.
- Funkcija `$loadWait(task, signal)` tijekom čekanja modala prikazuje plutajuću animaciju `Load` i vraća rezultat izvornog zadatka. Prije uporabe uvezite `../Load/_.js`. Animacija se uklanja nakon završetka zadatka ili primljene signale za otkazivanje. Dinamički uvoz i dalje se dovršava, pa prije montiranja treba provjeriti `signal.aborted`.
- Iz `dom/layer.js` zadano se uvozi `layerBind`. Pri otvaranju plutajućeg sloja poziva se `layerBind(mask, close)`, a pri zatvaranju ili deinstalaciji izvršava se vraćena funkcija čišćenja. [Box](https://webc.site/zh/ui/Box) i [Side](https://webc.site/zh/ui/Side) dijele isti redoslijed zatvaranja, a tipka Esc svaki put obrađuje samo posljednji otvoreni plutajući sloj. Izostavljanjem `close` sloj se zaključava kako bi se spriječilo slučajno zatvaranje donjih slojeva.
