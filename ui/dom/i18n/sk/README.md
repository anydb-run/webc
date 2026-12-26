# Minimalistická natívna knižnica Web DOM primitív

Súbor nástrojov pre natívne manipulácie s DOM, viazanie udalostí a idempotentné čistenie priamo v prehliadači, bez závislostí od tretích strán. Nahradzuje ručne písaný boilerplate kód a je kompatibilný s testovaním DOM bez hlavy.

## Kľúčové body integrácie

Po vytvorení uzla pomocou `$on` uložte funkciu odpojenia pre každú udalosť. Pomocou `$un(un_li, onDone)` ich skombinujte do jednej funkcie odinštalovania, ktorá ich pri vykonaní uvoľní v opačnom poradí a následne zavolá `onDone`. Ak potrebujete nahradiť lokálny pohľad, `$unClear(un_li)` vymaže iba aktuálny zoznam, naďalej však môžete zbierať ďalšie.

## Príklad použitia

```js
import { $add, $btn, $div, $on, $txt, $unRoot } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'Potvrdiť')
$add(box, btn)
$add(dom, box)

const unmount = $unRoot(box, [$on(btn, 'tap', () => {})])
```

## Exportované rozhrania

- Vytvorenie uzlov: `$new(tag, cls)`, `$svg(tag)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (automaticky nastaví `type="button"`), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- Čítanie a zápis uzlov: `$txt(el, text)`, `$cls(el, cls)`, `$toggle(el, cls, on)`, `$attr(el, key, val)`, `$get(el, key)`, `$has(el, cls)`, `$one(root, cls)`, `$find(root, cls)`, `$style(el, obj)`
- Operácie so stromom: `$add(parent, ...children)`, `$ins(parent, child, ref)`, `$rm(el)`, `$clear(el)`, `$root()`
- Udalosti a čistenie: `$on(el, evt, fn, opt)` (podporuje mapovanie `tap -> click` a pasívne počúvanie posúvania), `$hub(target, evt, fn)` (na základe `WeakMap + Set` zdieľa jediný natívny odpočúvač pre daný cieľ a udalosť a automaticky ho odpojí pri dosiahnutí nuly), `$esc(fn)`, `un = $un(un_li, onDone)`
- `$unRoot(root, un_li = [])` vracia opakovane volateľnú funkciu odinštalovania. Pri prvom odinštalovaní sa najprv v opačnom poradí vykonajú funkcie čistenia, potom sa odstráni koreňový uzol.
- `$trimChildren(el, count)` zachová prvých `count` podprvkov a odstráni prebytočné prvky na konci. Po aktualizácii zoznamu možno existujúce uzly znovu použiť.
- `$onEsc(el, close, enabled?)` pri uvoľnení klávesu Esc zablokuje bublanie udalosti a zavolá `close()`; počas tvorby znakov v režime IME sa ignoruje. Ak sa odovzdá funkcia podmienky, udalosť sa spracuje iba vtedy, keď `enabled()` vracia true; inak sa prenechá nadradenej vrstve. Vracia funkciu odpojenia.
- Z `dom/resize.js` sa predvolene importuje `resizeBind`. `resizeBind(resize, ...el_li)` používa jeden `ResizeObserver` na sledovanie viacerých uzlov a vracia funkciu na ukončenie sledovania.
- Menovaný import `watchLayout` z `dom/resize.js`. `watchLayout(onChange, ...el_li)` súbežne sleduje zmeny rozmerov elementov aj udalosti dokončenia načítania `document.fonts` a vráti idempotentnú upratovaciu funkciu.
- Pomenovaný import z `dom/detach.js` — `onDetach` a `onLeave`. `onDetach(el, onRemove)` prostredníctvom zdieľaného lenivého `MutationObserver` spustí spätné volanie jedenkrát, keď sa pripojený uzel odpojí od dokumentu; `onLeave(el, onRemove)` združuje odpojenie uzla a udalosť `pagehide` stránok mimo BFCache a zaručuje, že sa spustí len jedenkrát.

## Posúvanie, čakanie a vrstvené zatváranie

- Z `dom/point.js` sa dovozi predvolený export `pointOn`. `pointOn(document, fn)` odberá pohyby ukazovateľa na celej stránke. Vloženie prvku namiesto `document` umožní prijímať iba pohyby na danom prvku a jeho potomkoch. Celá stránka zdieľa ten istý zdroj vstupu. Pri podpore natívnych aktualizácií ukazovateľa sa počúva len raz, v iných prostrediach spoločná vrstva jednotne prevádza myšový aj dotykový vstup. Kallback číta tie isté súradnice, identifikátor ukazovateľa, typ a cieľový prvok. Funkcia vrátená zo zavolania zruší odber; keď sa odhlásia poslední odberatelia, zruší sa počúvanie.
- `$lang(el)` načíta jazykový štítok elementu samotného alebo jeho najbližšieho predka. Ak štítok nie je deklarovaný, alebo je prázdny, vráti `undefined`, čo je vhodné na odovzdanie tokenizátoru.
- `$pointX(rect, event, width = 1)` a `$pointY(rect, event, height = 1)` priamo používajú už zmeraný obdĺhnik, vrátia iba horizontálnu alebo vertikanálnu súradnicu a rozloženie sa pri tom nečíta znova.
- `$point(el, event, width = 1, height = 1)` prepočíta polohu ukazovateľa na súradnice `[x, y]` v rámci prvku. Predvolene vracia relatívnu polohu; po odovzdaní šírky a výšky pôvodného obrázka sa získa súradnica v obraze. Zachováva desatinné čísla aj hodnoty mimo rozsahu, čo umožňuje plynulé výpočty počas presúvania.
- `$motionReduce()` vracia objekt mediaquery pre systémovú preferenciu „znížiť dynamické efekty". Čítaním `.matches` získate aktuálne nastavenie a sledovaním udalosti `change` reagujete na jeho zmeny. Ak prostredie nepodporuje `matchMedia`, vráti sa `undefined`.
- `$reveal(view, item, block = 'nearest')` posunie iba určený vertikálny kontajner tak, aby sa aktuálna voľba dostala do viditeľnej oblasti. Hodnota `'center'` voľbu zarovná na stred. Vhodné pre ponuky, výsledky vyhľadávania a rozbaľovacie zoznamy.
- `$busy(el, active)` nastaví alebo odstráni atribút `aria-busy`. `$loadBox(host, target?)` pridá do hostiteľa čakaciu animáciu [Load](https://webc.site/zh/ui/Load) a vracia zástupný uzol. Predvolene označí zástupný uzol ako zaneprázdnený; po odovzdaní `target` označí daný kontajner. Po dokončení načítania sa zástupný uzol odstráni a pomocou `$busy(target, false)` sa vymaže stav vonkajšieho kontajnera.
- `$loadWait(task, signal)` počas čakania na modul vyskakovacieho okna zobrazí plávajúcu animáciu `Load` a vráti výsledok pôvodnej úlohy. Pred použitím importujte `../Load/_.js`. Animácia sa odstráni po dokončení úlohy alebo po prijatí signálu na zrušenie. Dynamický import sa dokončí aj v tomto prípade, preto pred namontovaním skontrolujte `signal.aborted`.
- Z `dom/layer.js` sa predvolene importuje `layerBind`. Pri otvorení plávajúcej vrstvy sa zavolá `layerBind(mask, close)`; pri zatvorení alebo odinštalovaní sa vykoná vrátená funkcia čistenia. [Box](https://webc.site/zh/ui/Box) a [Side](https://webc.site/zh/ui/Side) používajú spoločné poradie zatvárania; kláves Esc vždy spracuje iba posledne otvorenú vrstvu. Vynechaním `close` sa daná vrstva zamkne, čím sa zabráni náhodnému zatvoreniu spodných vrstiev.
