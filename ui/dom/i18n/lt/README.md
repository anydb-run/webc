# Minimali natyvinio Web DOM primityvių biblioteka

Natūralių naršyklės DOM operacijų, įvykių surišimo ir idempotentinio valymo įrankių rinkinys be trečiųjų šalių priklausomybių, pakeičiantis rankiniu būdu rašomus šabloninius kodo fragmentus ir suderinamas su DOM testavimu be galvos.

## Prieigos pagrindai

Sukūrus mazgą, naudodami `$on` išsaugokite kiekvieno įvykio atjungimo funkciją. Naudodami `$un(un_li, onDone)` sujunkite jas į vieną išmontavimo funkciją, kuri vykdant atjungia jas atvirkštine tvarka ir tada iškviečia `onDone`. Kai reikia pakeisti vietinį vaizdą, `$unClear(un_li)` išvalo tik dabartinį sąrašą, todėl vėliau jį galima toliau pildyti.

## Naudojimo pavyzdys

```js
import { $add, $btn, $div, $on, $txt, $unRoot } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'Patvirtinti')
$add(box, btn)
$add(dom, box)

const unmount = $unRoot(box, [$on(btn, 'tap', () => {})])
```

## Eksportuojami metodai

- Mazgų kūrimas: `$new(tag, cls)`, `$svg(tag)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (automatiškai nustatoma `type="button"`), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- Mazgų skaitymas ir rašymas: `$txt(el, text)`, `$cls(el, cls)`, `$toggle(el, cls, on)`, `$attr(el, key, val)`, `$get(el, key)`, `$has(el, cls)`, `$one(root, cls)`, `$find(root, cls)`, `$style(el, obj)`
- Mazgo medžio operacijos: `$add(parent, ...children)`, `$ins(parent, child, ref)`, `$rm(el)`, `$clear(el)`, `$root()`
- Įvykiai ir valymas: `$on(el, evt, fn, opt)` (palaiko `tap -> click` atitikimą ir pasyvų slinkties stebėjimą), `$hub(target, evt, fn)` (pasitelkdamas `WeakMap + Set` bendrina vieną natūvinį klausytoją pagal tikslo įvykį ir automatiškai atšaukia jį pasiekus nulį), `$esc(fn)`, `un = $un(un_li, onDone)`
- `$unRoot(root, un_li = [])` grąžina pakartotinai iškviečiamą išmontavimo funkciją. Pirmojo išmontavimo metu pirmiausia atvirkštine tvarka atliekamos valymo funkcijos, o tada pašalinamas šaknies mazgas.
- `$trimChildren(el, count)` išlaiko pirmuosius `count` vaiko elementus ir pašalina perteklinius galinius elementus. Atnaujinus sąrašą jau esamus mazgus galima panaudoti iš naujo.
- `$onEsc(el, close, enabled?)` paleidus klavišą Esc sustabdo įvykio burbuliavimą ir iškviečia `close()`; tekstą įvedant įvesties metodu veikimas ignoruojamas. Jei perduodama tikrinimo funkcija, veiksmas atliekamas tik tada, kai `enabled()` grąžina `true`; kitais atvejais leidžiama išoriniam sluoksniui toliau reaguoti. Grąžina atjungimo funkciją.
- Iš `dom/resize.js` importuokite `resizeBind` pagal nutylėjimą. `resizeBind(resize, ...el_li)` naudojant tą patį `ResizeObserver` stebi kelis mazgus ir grąžina funkciją, atjungiančią stebėjimą.
- Iš `dom/resize.js` importuokite `watchLayout` pagal pavadinimą. `watchLayout(onChange, ...el_li)` vienu metu stebi elementų dydžio pokyčius bei `document.fonts` įkėlimo užbaigimo įvykį, o grąžina idempantinę valymo funkciją.
- Iš `dom/detach.js` importuojami vardinti `onDetach` ir `onLeave`. `onDetach(el, onRemove)` per bendrinamą lėtai kraunamą `MutationObserver` grįžtamąjį kvietimą paskelbia vieną kartą, kai įterptas mazgas atsiskiria nuo dokumento; `onLeave(el, onRemove)` sujungia mazgo išmontavimą ir ne-BFCache puslapio `pagehide`, užtikrindama, kad būtų paskelbta tik vieną kartą.

## Slinkimas, laukimas ir sluoksnių uždarymas

- Iš `dom/point.js` numedžioklio importuojama `pointOn`. `pointOn(document, fn)` prenuoša viso puslapio žymeklio judesius. Perdavus elementą vietoje `document`, gaunami tik to elemento ir jo dukterinių mazgų judesiai. Visas puslapis dalijasi tuo pačiu įvesties šaltiniu. Kai palaikomi pirminiai žymeklio atnaujinimai, stebima tik vieną kartą; kitose aplinkose bendrasis sluoksnis vienodai konvertuoja pelės ir lietimo įvestį. Atsargysis funkcija skaito tas pačias koordinates, žymeklio numerį, tipą ir tikslinį elementą. Iškvietus grąžinamą funkciją prenuotė atšaukiama; kai paskutinis prenatą turintis išsijungia, stebėjimas nutraukiamas.
- `$lang(el)` nuskaito savo ar artimiausio protėvio kalbos žymą. Jei nėra deklaracijos arba žyma tuščia, grąžina `undefined` – tinka perduoti žodžių skaidytuvui.
- `$pointX(rect, event, width = 1)` ir `$pointY(rect, event, height = 1)` tiesiogiai naudoja jau išmatuotą stačiakampį ir atskirai grąžina horizontaliąją arba vertikaliąją koordinatę, vėl neskaitant išdėstymo.
- `$point(el, event, width = 1, height = 1)` konvertuoja žymeklio padėtį į elementui atitinkančias `[x, y]` reikšmes. Pagal nutylėjimą grąžinama santykinė padėtis; nurodžius pradinio vaizdo plotį ir aukštį, gaunamos vaizdo koordinatės. Išlaikomi skaičiai po kablelio ir vertės, išeinančios už ribų, kad vilkimo metu būtų galima nuosekliai atlikti skaičiavimus.
- `$motionReduce()` grąžina sistemos „sumažinti animacinius efektus" nuostatos žiniatinklio funkcijų objektą. Naudodami `.matches` galite nustatyti dabartinį nustatymą, o klausydamiesi `change` reaguojama į pasikeitimus. Jei vykymo aplankoje trūksta `matchMedia`, grąžinama `undefined`.
- `$reveal(view, item, block = 'nearest')` slenka tik nurodytą vertikaliąją sritį, kad dabartinis pasirinkimas patektų į matomąjį regioną. Nurodžius `'center'`, pasirinkimas centruojamas. Tinka meniu, paieškos rezultatams ir išskleidžiamiesiems sąrašams.
- `$busy(el, active)` nustato arba pašalina `aria-busy`. `$loadBox(host, target?)` prieglobtyje prideda [Load](https://webc.site/zh/ui/Load) laukimo animaciją ir grąžina vietą užimantį mazgą. Pagal nutylėjimą vietą užimantis mazgas pažymimas kaip užimtas; nurodžius `target`, pažymima nurodyta sritis. Įkėliui pasibaigus vietą užimantis mazgas pašalinamas, o išorinės srities būsena valoma naudojant `$busy(target, false)`.
- `$loadWait(task, signal)` laukiant iškylančiojo lango modulio rodo plaukiojančią `Load` animaciją ir grąžina pradinės užduoties rezultatą. Prieš naudojant importuokite `../Load/_.js`. Animacija pašalinama užduočiai pasibaigus arba gavus nutraukimo signalą. Dinaminis importavimas vis tiek bus užbaigtas, todėl prieš prijungdami turinį patikrinkite `signal.aborted`.
- Iš `dom/layer.js` importuokite `layerBind` pagal nutylėjimą. Atidarant sluoksnį iškvieskite `layerBind(mask, close)`, o jį uždarius arba išmontavus atlikite grąžintą valymo funkciją. [Box](https://webc.site/zh/ui/Box) ir [Side](https://webc.site/zh/ui/Side) naudoja tą pačią uždarymo tvarką, todėl paspaudus Esc kiekvieną kartą apdorojamas tik paskutinis atidarytas sluoksnis. Neįrašę `close` galite užfiksuoti sluoksnį, kad netyčia neužsidarytų žemesni sluoksniai.
