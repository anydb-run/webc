# Minimalistická knihovna nativních primitiv pro webový DOM

Sada nástrojů pro nativní operace s DOM v prohlížeči, vazbu událostí a idempotentní čištění bez závislostí na třetích stranách, která nahrazuje ručně psaný standardní kód a je kompatibilní s testováním DOM v režimu headless.

## Klíčové body připojení

Po vytvoření uzlu pomocí `$on` uložte funkci odpojení pro každou událost. Pomocí `$un(un_li, onDone)` je zkombinujte do jediné funkce odinstalace, která při provedení uvolní prostředky v opačném pořadí a následně zavolá `onDone`. Při nahrazení místního zobrazení `$unClear(un_li)` vymaže pouze aktuální seznam, po němž lze sběr pokračovat.

## Příklady použití

```js
import { $add, $btn, $div, $on, $txt, $unRoot } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'Potvrdit')
$add(box, btn)
$add(dom, box)

const unmount = $unRoot(box, [$on(btn, 'tap', () => {})])
```

## Exportované rozhraní

- Vytváření uzlů: `$new(tag, cls)`, `$svg(tag)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (automaticky nastaví `type="button"`), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- Čtení a zápis do uzlů: `$txt(el, text)`、`$cls(el, cls)`、`$toggle(el, cls, on)`、`$attr(el, key, val)`、`$get(el, key)`、`$has(el, cls)`、`$one(root, cls)`、`$find(root, cls)`、`$style(el, obj)`
- Operace se stromem: `$add(parent, ...children)`、`$ins(parent, child, ref)`、`$rm(el)`、`$clear(el)`、`$root()`
- Události a čištění: `$on(el, evt, fn, opt)` (podporuje mapování `tap -> click` a pasivní sledování scrollování), `$hub(target, evt, fn)` (na základě `WeakMap + Set` sdílí jediný nativní posluchač pro cílovou událost a při dosažení nuly se automaticky odpojí), `$esc(fn)`, `un = $un(un_li, onDone)`
- `$unRoot(root, un_li = [])` vrací opakovaně volatelnou funkci odinstalace. Při prvním odinstalování se nejprve v opačném pořadí provedou čisticí funkce a poté se odstraní kořenový uzel.
- `$trimChildren(el, count)` zachová prvních `count` podprvků a odstraní přebytečné prvky na konci. Po aktualizaci seznamu lze stávající uzly znovu použít.
- `$onEsc(el, close, enabled?)` při uvolnění klávesy Esc zabrání šíření události a zavolá `close()`, přičemž během tvorby textu ve vstupním režimu událost ignoruje. Je-li předána rozhodovací funkce, událost se zpracuje pouze tehdy, když `enabled()` vrací pravdivou hodnotu; v ostatních případech reaguje nadřazená vrstva. Vrací funkci odpojení.
- Z `dom/resize.js` se výchoze importuje `resizeBind`. `resizeBind(resize, ...el_li)` pomocí jednoho `ResizeObserver` sleduje více uzlů a vrací funkci pro ukončení sledování.
- Pojmenovaný import `watchLayout` z `dom/resize.js`. `watchLayout(onChange, ...el_li)` souběžně sleduje změny rozměrů prvků i událost dokončení načítání `document.fonts`, vrací idempotentní úklidovou funkci.
- Pojmenovaný import `onDetach` a `onLeave` z `dom/detach.js`. `onDetach(el, onRemove)` zavolá zpětné volání jednou prostřednictvím sdíleného lenivě inicializovaného `MutationObserveru`, když připojený uzel opustí dokument; `onLeave(el, onRemove)` sloučí odpojení uzlu a `pagehide` na stránkách mimo BFCache, čímž zajišťuje pouze jedno spuštění.

## Posouvání, čekání a vrstvené zavírání

- Z `dom/point.js` se importuje `pointOn` (výchozí export). Volání `pointOn(document, fn)` se přihlásí k pohybum ukazatele po celé stránce. Předáním elementu místo `document` lze přijímat pohyby pouze na tomto elementu a jeho potomcích. Celá stránka sdílí jeden společný zdroj vstupu. Při podpoře nativních aktualizací ukazatele se naslouchá jen jednou; v ostatních prostředích společná vrstva jednotně převádí vstup myší a dotyku. Zpětná funkce čte stejné souřadnice, číslo ukazatele, typ a cílový element. Vrácenou funkcí se přihlášení zruší; naslouchání se odpojí až po odchodu posledního odběratele.
- `$lang(el)` načte jazykový štítek daného prvku nebo nejbližšího předka. Pokud štítek není deklarován nebo je prázdný, vrací `undefined`, což je vhodné pro předání do tokenizeru.
- `$pointX(rect, event, width = 1)` a `$pointY(rect, event, height = 1)` přímo používají zmerčený obdélník a vracejí samostatně vodorovnou nebo svislou souřadnici, aniž by znovu načítaly rozložení.
- `$point(el, event, width = 1, height = 1)` převede polohu ukazatele na souřadnice `[x, y]` v rámci prvku. Ve výchozím nastavení vrací relativní polohu; po předání šířky a výšky původního obrázku lze získat souřadnice v obrázku. Zachovává desetinná místa i hodnoty mimo rozsah, což umožňuje průběžné výpočty při přetahování.
- `$motionReduce()` vrací objekt media dotazu pro systémové nastavení „snížit dynamické efekty". Pro zjištění aktuálního nastavení se čte `.matches` a pomocí `change` se reaguje na změny. Pokud prostředí neposkytuje `matchMedia`, vrací `undefined`.
- `$reveal(view, item, block = 'nearest')` posouvá pouze určený svislý kontejner tak, aby se aktuální položka dostala do viditelné oblasti. Předáním `'center'` lze položku zarovnat na střed. Vhodné pro nabídky, výsledky vyhledávání a rozevírací seznamy.
- `$busy(el, active)` nastaví nebo odstraní `aria-busy`. `$loadBox(host, target?)` přidá do hostitelského prvku čekací animaci [Load](https://webc.site/zh/ui/Load) a vrací zástupný uzel. Ve výchozím nastavení označí zástupný uzel jako zaneprázdněný; po předání `target` se označí tento kontejner. Po dokončení načítání zástupný uzel odstraní a pomocí `$busy(target, false)` vymaže stav vnějšího kontejneru.
- `$loadWait(task, signal)` při čekání na modul vyskakovacího okna zobrazí plovoucí `Load` a vrací výsledek původního úkolu. Před použitím importujte `../Load/_.js`. Animace se odstraní po dokončení úkolu nebo po obdržení signálu zrušení. Dynamický import se i tak dokončí; před připojením je třeba zkontrolovat `signal.aborted`.
- Z `dom/layer.js` se výchoze importuje `layerBind`. Při otevření plovoucí vrstvy se zavolá `layerBind(mask, close)` a při jejím zavření nebo odinstalaci se provede vrácená čisticí funkce. [Box](https://webc.site/zh/ui/Box) a [Side](https://webc.site/zh/ui/Side) sdílejí stejné pořadí zavírání; stisk Esc pokaždé zpracuje pouze poslední otevřenou plovoucí vrstvu. Vynechání `close` danou vrstvu uzamkne a zabrání nechtěnému zavření spodních vrstev.
