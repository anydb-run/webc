# Bibliotekë minimale e primitiveve native të DOM-it në Web

Një grup mjetesh native të shfletuesit për manipulimin e DOM-it, lidhjen e ngjarjeve dhe pastrimin idempotent, pa varësi nga palë të treta; zëvendëson kodin shabllon të shkruar me dorë dhe është i pajtueshëm me testime të DOM-it pa kokë.

## Pika kryesore për integrimin

Pasi të krijoni nyjen, përdorni `$on` për të ruajtur funksionin e shkëputjes së çdo ngjarjeje. Përdorni `$un(un_li, onDone)` për t'i bashkuar ato në një funksion çinstalimi; kur ekzekutohet, i çliron në rend të përmbysur dhe më pas thirr `onDone`. Kur duhet zëvendësuar pamja vendore, `$unClear(un_li)` e zbraz vetëm listën aktuale, ndërsa mbledhja mund të vazhdojë më pas.

## Shembull përdorimi

```js
import { $add, $btn, $div, $on, $txt, $unRoot } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'Konfirmo')
$add(box, btn)
$add(dom, box)

const unmount = $unRoot(box, [$on(btn, 'tap', () => {})])
```

## Ndërfaqet e eksportuara

- Krijimi i nyjave: `$new(tag, cls)`, `$svg(tag)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (vendos automatikisht `type="button"`), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- Leximi dhe shkrimi te nyjet: `$txt(el, text)`, `$cls(el, cls)`, `$toggle(el, cls, on)`, `$attr(el, key, val)`, `$get(el, key)`, `$has(el, cls)`, `$one(root, cls)`, `$find(root, cls)`, `$style(el, obj)`
- Operacionet mbi pemë: `$add(parent, ...children)`, `$ins(parent, child, ref)`, `$rm(el)`, `$clear(el)`, `$root()`
- Ngjarjet dhe pastrimi: `$on(el, evt, fn, opt)` (mbështet mapimin `tap -> click` dhe dëgjimin pasiv të skrollimit), `$hub(target, evt, fn)` (bazuar në `WeakMap + Set`, ndan një dëgjues të vetëm native sipas objektit dhe ngjarjes dhe shkëputet automatikisht kur numri shkon në zero), `$esc(fn)`, `un = $un(un_li, onDone)`
- `$unRoot(root, un_li = [])` kthen një funksion çinstalimi që mund të thirret përsëri. Në çinstalimin e parë, fillimisht ekzekutohen në rend të përmbysur funksionet e pastrimit, pastaj hiqet nyja rrënjë.
- `$trimChildren(el, count)` mban `count` nënshtesit e para dhe i heq elementet e tepërta në fund. Pas përditësimit të listës, nyjet ekzistuese mund të ripërdoren.
- `$onEsc(el, close, enabled?)` ndalon përhapjen e ngjarjes kur lëshohet tasta Esc dhe thirr `close()`; gjatë formimit të sinjalit me tastierën e dërgimit, e shpërfill. Kur kalohet një funksion kontrolli, përpunohet vetëm nëse `enabled()` kthen `true`; përndryshe, lejon shtresat e jashtme të vazhdojnë të reagojnë. Kthen funksionin e shkëputjes.
- Nga `dom/resize.js` importohet paraprakisht `resizeBind`. `resizeBind(resize, ...el_li)` përdor të njëjtin `ResizeObserver` për të monitoruar disa nyje dhe kthen funksionin që ndërpret monitorimin.
- Importo me emërtohuar `watchLayout` nga `dom/resize.js`. `watchLayout(onChange, ...el_li)` monitoron njëkohësisht ndryshimet e madhësisë së elementeve dhe ngjarjen e përfundimit të ngarkimit të `document.fonts`, duke kthyer një funksion pastrimi idempotent.
- Importo me emër `onDetach` dhe `onLeave` nga `dom/detach.js`. `onDetach(el, onRemove)` përdor një `MutationObserver` të përbashkët me ngarkim të vónuar për të thirrur kthimin një herë kur një nyje e montuar shkëputet nga dokumenti; `onLeave(el, onRemove)` bashkon çmontimin e nyjes me `pagehide` të faqes jo-BFCache, duke garantuar se aktivizohet vetëm një herë.

## Rrëshqitja, pritja dhe mbyllja në shtresa

- Importo `pointOn` si importim parazgjedhje nga `dom/point.js`. `pointOn(document, fn)` abonohet për lëvizjen e dorezës në të gjithë faqen. Duke kaluar një element në vend të `document`, merrni vetëm lëvizjet mbi atë element dhe nën-përbërësit e tij. E gjithë faqja përdor të njëjtën burim hyrjeje. Kur mbështeten përditësime natyrore doreze, monitorohet vetëm një herë; në mjete të tjera, shtresa e përbashkët i konverton në mënyrë të njëtrajtshme hyrjet e miut dhe prekje. Kthimi lexon të njëjtat koordinata, identifikuesin e dorezës, llojin dhe elementin e synuar. Funksioni i kthyer nga thirrja anulon abonimin, dhe monitorimi hiqet kur dalë abonuesi i fundit.
- `$lang(el)` lexon etiketën e gjuhës së vetë ose të paraardhësit më të afërt. Kur nuk ka deklaratë ose etiketa është bosh, kthen `undefined`, e përshtatshme për t'u kaluar ndarësit të fjalëve.
- `$pointX(rect, event, width = 1)` dhe `$pointY(rect, event, height = 1)` përdorin drejtpërdrejt drejtkëndëshin e matur dhe kthejnë veçse koordinatën horizontale ose vertikale, pa e lexuar sërish renditjen.
- `$point(el, event, width = 1, height = 1)` e konvertonte pozicionin e treguesit në `[x, y]` brenda elementit. Paraprakisht kthen pozicionin relativ; duke kaluar gjerësinë dhe lartësinë e figurës origjinale, merren koordinatat e figurës. Mbahen vlerat dhjetore dhe ato jashtë kufijve, për të lehtësuar llogaritjet e vazhdueshme gjatë tërheqjes.
- `$motionReduce()` kthen objektin e media-query-së për parapëlqimin e sistemit për «pakësimin e lëvizjeve». Lexoni `.matches` për të marrë cilësimin aktual dhe monitoroni `change` për të reaguar ndaj ndryshimeve. Nëse mjedisi nuk ka `matchMedia`, kthen `undefined`.
- `$reveal(view, item, block = 'nearest')` rrëshqit vetëm kutinë vertikale të caktuar, në mënyrë që opsioni aktual të hyjë në zonën e dukshme. Duke kaluar `'center'`, opsioni qendrohet. I përshtatshëm për menu, rezultate kërkimi dhe lista të rrëzuara.
- `$busy(el, active)` vendos ose heq `aria-busy`. `$loadBox(host, target?)` shton animacionin e pritjes [Load](https://webc.site/zh/ui/Load) brenda elementit pritës dhe kthen nyjen zëvendësuese. Paraprakisht nyja zëvendësuese shënohet si e zënë; kur kalohet `target`, në vend të saj shënohet atë kuti. Pas përfundimit të ngarkimit, hiqet nyja zëvendësuese dhe gjendja e kutisë së jashtme pastrohet me `$busy(target, false)`.
- `$loadWait(task, signal)` shfaq `Load`-in pezull gjatë pritjes së modulit të dritares dhe kthen rezultatin e detyrës origjinale. Përpara përdorimit, importoni `../Load/_.js`. Animacioni hiqet kur detyra përfundon ose kur merret sinjali i anulimit. Importimi dinamik përfundon gjithsesi; para montimit, kontrollojeni `signal.aborted`.
- Nga `dom/layer.js` importohet paraprakisht `layerBind`. Kur hapet një shtresë pezulluese, thirr `layerBind(mask, close)`; gjatë mbylljes ose çinstalimit, ekzekutohet funksioni i pastrimit i kthyer. [Box](https://webc.site/zh/ui/Box) dhe [Side](https://webc.site/zh/ui/Side) përdorin të njëjtin rend mbylljeje; Esc përpunon çdo herë vetëm shtresën e fundit të hapur. Duke lënë jashtë `close`, mund të bllokohet ajo shtresë për të shmangur mbylljen aksidentale të shtresave të poshtme.
