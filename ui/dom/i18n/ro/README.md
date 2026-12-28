# O bibliotecă minimalistă de primitive DOM web native

Un set de instrumente native pentru browser, fără dependențe terțe, pentru manipularea DOM, legarea evenimentelor și curățarea idempotentă, care înlocuiește codul standard scris manual și este compatibil cu testarea DOM headless.

## Puncte cheie de integrare

După crearea nodurilor, folosiți `$on` pentru a salva funcțiile de dezabonare ale fiecărui eveniment. Folosiți `$un(un_li, onDone)` pentru a le combina într-o singură funcție de dezinstalare; la execuție, acestea se eliberează în ordine inversă, apoi se apelează `onDone`. Când trebuie înlocuită o vizualizare locală, `$unClear(un_li)` golește doar lista curentă, permițând continuarea colectării ulterioare.

## Exemplu de utilizare

```js
import { $add, $btn, $div, $on, $txt, $unRoot } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'Confirmare')
$add(box, btn)
$add(dom, box)

const unmount = $unRoot(box, [$on(btn, 'tap', () => {})])
```

## Interfețe exportate

- Crearea nodurilor: `$new(tag, cls)`, `$svg(tag)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (setează automat `type="button"`), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- Citire/scriere noduri: `$txt(el, text)`, `$cls(el, cls)`, `$toggle(el, cls, on)`, `$attr(el, key, val)`, `$get(el, key)`, `$has(el, cls)`, `$one(root, cls)`, `$find(root, cls)`, `$style(el, obj)`
- Operații pe arbori: `$add(parent, ...children)`, `$ins(parent, child, ref)`, `$rm(el)`, `$clear(el)`, `$root()`
- Evenimente și curățare: `$on(el, evt, fn, opt)` (acceptă maparea `tap -> click` și ascultarea pasivă a derulării), `$hub(target, evt, fn)` (partajează un singur ascultător nativ pentru evenimentul țintă pe baza `WeakMap + Set` și se dezleagă automat când contorul ajunge la zero), `$esc(fn)`, `un = $un(un_li, onDone)`
- `$unRoot(root, un_li = [])` returnează o funcție de dezinstalare reapelabilă. La prima dezinstalare, se execută mai întâi funcțiile de curățare în ordine inversă, apoi se elimină nodul rădăcină.
- `$trimChildren(el, count)` păstrează primii `count` copii și elimină elementele în exces de la coadă. După actualizarea listei, nodurile existente pot fi refolosite.
- `$onEsc(el, close, enabled?)` blochează propagarea la eliberarea tastei Esc și apelează `close()`, ignorând acțiunea în timpul introducerii textului prin metoda de intrare. Dacă se transmite o funcție de verificare, acțiunea se execută doar dacă `enabled()` returnează true; în caz contrar, se permite stratului exterior să continue răspunsul. Returnează funcția de dezabonare.
- Se importă implicit `resizeBind` din `dom/resize.js`. `resizeBind(resize, ...el_li)` folosește același `ResizeObserver` pentru a monitoriza mai multe noduri și returnează funcția de întrerupere a monitorizării.
- Importați `watchLayout` prin import numit din `dom/resize.js`. `watchLayout(onChange, ...el_li)` monitorizează simultan schimbările de dimensiune ale elementelor și evenimentul de finalizare a încărcării `document.fonts` și returnează o funcție de curățare idempotentă.
- Importare nominală a `onDetach` și `onLeave` din `dom/detach.js`. `onDetach(el, onRemove)` invocă `onRemove` o singură dată, printr-un `MutationObserver` partajat, încărcat la cerere, când un nod montat se detașează de document; `onLeave(el, onRemove)` combină dezactivarea nodului cu evenimentul `pagehide` (pagini non-BFCache), garantând o declanșare unică.

## Derulare, așteptare și închidere pe straturi

- Se importă implicit `pointOn` din `dom/point.js`. `pointOn(document, fn)` abonează mișcarea indicatorului pe întreaga pagină. Transmiterea unui element în loc de `document` permite primirea exclusiv a mișcărilor de pe acel element și pe descendenții săi. Toată pagina partajează aceeași sursă de intrare. Dacă actualizările native ale indicatorului sunt suportate, se abonează o singură dată; în alte medii, stratul partajat convertește uniform intrările de mouse și de atingere. Apelearea înapoi citește aceleași coordinate, identificator de indicator, tip și element-țintă. Funcția returnată de apelare anulează abonarea, iar când ultimul abonat părăsește, ascultarea se elimină.
- `$lang(el)` citește eticheta de limbă a elementului însuși sau a celui mai apropiat antecesor. În lipsa unei declarații sau dacă eticheta este goală, returnează `undefined`. Este potrivită pentru a fi transmisă unui segmentator.
- `$pointX(rect, event, width = 1)` și `$pointY(rect, event, height = 1)` utilizează direct rectanglele deja măsurate și returnează separat coordonata orizontală sau verticală, fără a reliza o nouă citire a layout-ului.
- `$point(el, event, width = 1, height = 1)` convertește poziția indicatorului în coordonatele `[x, y]` din interiorul elementului. În mod implicit, returnează poziția relativă; transmiterea lățimii și înălțimii imaginii originale permite obținerea coordonatelor imaginii. Păstrează zecimalele și valorile în afara intervalului, pentru calcule continue în timpul trasării.
- `$motionReduce()` returnează un obiect media query pentru preferința de sistem „reducere efecte dinamice". Citiți `.matches` pentru a obține setarea curentă și ascultați evenimentul `change` pentru a răspunde la modificări. Dacă mediul nu dispune de `matchMedia`, se returnează `undefined`.
- `$reveal(view, item, block = 'nearest')` derulează doar containerul vertical specificat, pentru a aduce opțiunea curentă în zona vizibilă. Transmiterea valorii `'center'` centrează opțiunea. Potrivit pentru meniuri, rezultate de căutare și liste derulante.
- `$busy(el, active)` setează sau elimină `aria-busy`. `$loadBox(host, target?)` adaugă animația de așteptare [Load](https://webc.site/zh/ui/Load) în interiorul elementului gazdă și returnează nodul de spațiu rezervat. În mod implicit, marchează nodul de spațiu rezervat ca fiind ocupat; dacă se transmite `target`, se marchează containerul respectiv. La finalizarea încărcării, nodul de spațiu rezervat este eliminat, iar starea containerului exterior este ștearsă prin `$busy(target, false)`.
- `$loadWait(task, signal)` afișează un `Load` flotant în timpul așteptării modulului de fereastră pop-up și returnează rezultatul sarcinii originale. Înainte de utilizare, importați `../Load/_.js`. Animația este eliminată la finalizarea sarcinii sau la primirea unui semnal de anulare. Importul dinamic va fi totuși finalizat; înainte de montare, verificați `signal.aborted`.
- Se importă implicit `layerBind` din `dom/layer.js`. La deschiderea unui strat flotant, se apelează `layerBind(mask, close)`; la închidere sau dezinstalare, se execută funcția de curățare returnată. [Box](https://webc.site/zh/ui/Box) și [Side](https://webc.site/zh/ui/Side) partajează aceeași ordine de închidere; tasta Esc procesează de fiecare dată doar cel mai recent strat deschis. Omiterea lui `close` blochează stratul respectiv, prevenind închiderea accidentală a straturilor inferioare.
