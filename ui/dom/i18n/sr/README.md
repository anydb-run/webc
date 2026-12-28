# Минималистичка библиотека нативних Web DOM примитива

Скуп алата без зависности од трећих страна за нативне DOM операције, повезивање догађаја и идемпотентно чишћење у прегледачу; замењује ручно писани шаблонски код и компатибилан је са headless DOM тестирањем.

## Кључне тачке интеграције

Након креирања чворова, користите `$on` да сачувате функцију за одвезивање сваког догађаја. Користите `$un(un_li, onDone)` да их обједините у једну функцију за деинсталацију; при извршавању се ослобађају у обрнутом редоследу, па се позива `onDone`. Када је потребно заменити локални приказ, `$unClear(un_li)` брише само тренутну листу, након чега се прикупљање може наставити.

## Пример употребе

```js
import { $add, $btn, $div, $on, $txt, $unRoot } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'Потврди')
$add(box, btn)
$add(dom, box)

const unmount = $unRoot(box, [$on(btn, 'tap', () => {})])
```

## Експортовани интерфејси

- Kreiranje čvorova: `$new(tag, cls)`, `$svg(tag)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (automatski postavlja `type="button"`), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- Читање и писање чворова: `$txt(el, text)`, `$cls(el, cls)`, `$toggle(el, cls, on)`, `$attr(el, key, val)`, `$get(el, key)`, `$has(el, cls)`, `$one(root, cls)`, `$find(root, cls)`, `$style(el, obj)`
- Операције над стаблом: `$add(parent, ...children)`, `$ins(parent, child, ref)`, `$rm(el)`, `$clear(el)`, `$root()`
- Догађаји и чишћење: `$on(el, evt, fn, opt)` (подржава мапирање `tap -> click` и пасивно слушање скроловања), `$hub(target, evt, fn)` (на основу `WeakMap + Set` за циљни догађај дели један нативни слушалац и аутоматски га одвезује када се број врати на нулу), `$esc(fn)`, `un = $un(un_li, onDone)`
- `$unRoot(root, un_li = [])` враћа функцију за деинсталацију коју је могуће поново позвати. При првој деинсталацији прво се у обрнутом редоследу извршавају функције чишћења, а затим се уклања коренски чвор.
- `$trimChildren(el, count)` задржава првих `count` поделемената и уклања вишак елемената на крају. Након ажурирања листе, постојећи чворови могу се поново користити.
- `$onEsc(el, close, enabled?)` при ослобађању тастера Esc спречава проширивање догађаја и позива `close()`; док корисник саставља карактере преко улазног метода, радња се занемарује. Ако се пренесе функција за проверу, обрада се извршава само када је `enabled()` истинита; у супротном се омогућава да спољашњи ниво настави да реагује. Враћа функцију за одвезивање.
- Из `dom/resize.js` подразумевано се увози `resizeBind`. `resizeBind(resize, ...el_li)` користи истог `ResizeObserver` за праћење више чворова и враћа функцију за прекид праћења.
- Увезите `watchLayout` као именовани увоз из `dom/resize.js`. `watchLayout(onChange, ...el_li)` истовремено прати промене димензија елемената и догађај завршетка учитавања `document.fonts`, а враћа идемпотентну функцију за чишћење.
- Uvoze se nazivni importovi `onDetach` i `onLeave` iz `dom/detach.js`. `onDetach(el, onRemove)` — pomoću zajedničkog, ležerno učitani `MutationObserver` — poziva callback jednom kada već pričvršćeni čvor napusti dokument; `onLeave(el, onRemove)` spaja odspajanje čvora i `pagehide` događaj za strane izvan BFCache-a, garantujući da se aktivira samo jednom.

## Померање, чекање и слојевито затварање

- Uvezite `pointOn` kao podrazumevani uvoz iz `dom/point.js`. `pointOn(document, fn)` pretplaća se na pokrete pokazivača na celoj stranici. Proslanjem elementa umesto `document`-a primaju se samo pokreti na tom elementu i njegovim potomcima. Stranica deli isti izvor unosa. Kada se podržava originalno ažuriranje pokazivača, posmatra se samo jednom; u ostalim okruženjima zajednički sloj uniformno konvertuje unose miša i dodira. Povratna funkcija čita iste koordinate, identifikator pokazivača, tip i ciljni element. Funkcija koju poziv vraća otkažuje pretplatu; kada poslednji pretplatnik prekine, posmatranje se ukida.
- `$lang(el)` čita jezičku oznaku samog elementa ili najbližeg prethodnika. Ako oznaka nije deklarisanа ili je prazna, vraća `undefined`, pa je pogodna za prosleđivanje delimariju.
- `$pointX(rect, event, width = 1)` i `$pointY(rect, event, height = 1)` direktno koriste već izmeren pravougaonik i odvojeno vraćaju horizontalnu ili vertikalnu koordinatu, ne čitajući ponovo raspored.
- `$point(el, event, width = 1, height = 1)` претвара позицију показивача у `[x, y]` координате унутар елемента. Подразумевано враћа релативну позицију; преношењем ширине и висине оригиналне слике добијају се координате слике. Одржавају се децимални делови и вредности ван граница ради непрекидног израчунавања током превлачења.
- `$motionReduce()` враћа објекат медијског упита за системску поставку „смањење анимације“. Прочитајте `.matches` за текућу поставку и пратите догађај `change` за реакцију на промене. Ако окружење не поседује `matchMedia`, враћа се `undefined`.
- `$reveal(view, item, block = 'nearest')` помера само наведени вертикални контејнер тако да тренутна опција уђе у видљиво поље. Преношењем `'center'` опција се позиционира у средину. Погодно за меније, резултате претраге и падајуће листе.
- `$busy(el, active)` поставља или уклања атрибут `aria-busy`. `$loadBox(host, target?)` додаје анимацију чекања [Load](https://webc.site/zh/ui/Load) унутар домаћина и враћа чвор који заузима место. Подразумевано се тај чвор означава као заузет; када се пренесе `target`, означава се тај контејнер. По завршетку учитавања чвор се уклања, а стање спољашњег контејнера брише се помоћу `$busy(target, false)`.
- `$loadWait(task, signal)` приказује лебдећу анимацију `Load` док се чека модул прозорчића и враћа резултат оригиналног задатка. Пре употребе увезите `../Load/_.js`. Анимација се уклања по завршетку задатка или приликом пријема сигнала за отказивање. Динамичко увозање ће се ипак довршити, па пре монтирања проверите `signal.aborted`.
- Из `dom/layer.js` подразумевано се увози `layerBind`. При отварању плутајућег слоја позива се `layerBind(mask, close)`, а при затварању или деинсталацији извршава се враћена функција чишћења. [Box](https://webc.site/zh/ui/Box) и [Side](https://webc.site/zh/ui/Side) деле исти редослед затварања; тастер Esc сваки пут обрађује само последњи отворени слој. Изостављањем `close` слој се закључава како би се спречило случајно затварање доњих слојева.
