# Pirtûkxaneya bingehîn a DOM-a Webê ya xwemalî ya herî sade

Komeke amûran a xwemalî ya gerokê ji bo xebitandina DOMê, girêdana bûyeran û paqijkirina îdempotent bêyî tu girêdayiyên aliyê sêyem, ku cihê koda şablonê ya destnivîsk digire û bi ceribandina DOM-a bêserî re lihevhatî ye.

## Xalên girêdanê

Piştî afirandina girêkê, bi `$on` fonksiyona veqetandina her bûyerê biparêzin. Bi `$un(un_li, onDone)` wan dike yek fonksiyona rakirinê; dema tê xebitandin, bi rêza berevajî azad dikin û paşê `onDone` bang dikin. Dema ku divê dîmena herêmî were guhertin, `$unClear(un_li)` tenê lîsteya heyî vala dike û piştî vê hîn jî dikarin berhevkirinê bidomînin.

## Mînaka bikaranînê

```js
import { $add, $btn, $div, $on, $txt, $unRoot } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'Piştrast bike')
$add(box, btn)
$add(dom, box)

const unmount = $unRoot(box, [$on(btn, 'tap', () => {})])
```

## Navrûyên derxistî

- Çêkirina nodan: `$new(tag, cls)`, `$svg(tag)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (bi awayekî xwebûyî `type="button"` dide), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- Xwendin û nivîsandina girêkan: `$txt(el, text)`, `$cls(el, cls)`, `$toggle(el, cls, on)`, `$attr(el, key, val)`, `$get(el, key)`, `$has(el, cls)`, `$one(root, cls)`, `$find(root, cls)`, `$style(el, obj)`
- Kiryarên darî: `$add(parent, ...children)`, `$ins(parent, child, ref)`, `$rm(el)`, `$clear(el)`, `$root()`
- Bûyer û paqijkirin: `$on(el, evt, fn, opt)`（piştgirî dide nexşekirina `tap -> click` û guhdarîkirina skrola pasîf）、`$hub(target, evt, fn)`（li ser bingeha `WeakMap + Set` li gorî bûyera armancê guhdarîkerekî xwemalî yê yekane parve dike û dema ku jimartin sifir dibe bi xweber girêdanê radike）、`$esc(fn)`、`un = $un(un_li, onDone)`
- `$unRoot(root, un_li = [])` fonksiyoneke rakirinê vedigere ku dikare gelek caran were bangkirin. Di rakirina yekem de, pêşî fonksiyonên paqijkirinê bi rêza berevajî tên xebitandin û paşê girêka kokê tê rakirin.
- `$trimChildren(el, count)` `count` hêmanên zarok ên pêşîn diparêze û hêmanên zêde yên dawiyê radike. Piştî nûkirina lîsteyê, dikare girêkên heyî ji nû ve bên bikaranîn.
- `$onEsc(el, close, enabled?)` dema klîdê Esc tê berdan, pêşî li belavbûna bûyerê digire û `close()` bang dike; di dema nivîsandina bi rêya rêbaza têketinê de wê paşguh dike. Heke fonksiyoneke nirxandinê were derbas kirin, tenê dema ku `enabled()` rast be pêvajoyê dike; di rewşên din de dihêle qata derve bersivê bide. Fonksiyona veqetandinê vedigere.
- Ji `dom/resize.js` bi awayê bingehîn `resizeBind` tê importkirin. `resizeBind(resize, ...el_li)` bi heman `ResizeObserver` gelek girêkan dişopîne û fonksiyoneke rawestandina şopandinê vedigere.
- Ji `dom/resize.js` ve `watchLayout` wekî importa bi navî hilîne. `watchLayout(onChange, ...el_li)` her di heman demê de li guherîna mezinahiya elementan û li bûya dawîbûna barkirina `document.fonts` dinêre, û fonksiyona paqijkirina idempotent vedigerîne.
- Ji `dom/detach.js` `onDetach` û `onLeave` wekî navkirî veguhastin. `onDetach(el, onRemove)` bi `MutationObserver`ê hevpar û dereng-barikê, dema nodê girêdayî ji belavberê vediqete, carekê vegerîne; `onLeave(el, onRemove)` jêbirina nodan û `pagehide` ya rûpelên ne-BFCache digihîne hev û peyda dike ku tenê carekê çalak bibe.

## Skrolkirin, bendewarî û girtina qatî

- Ji `dom/point.js` `pointOn` wekî importa bijîn tê bînin. `pointOn(document, fn)` ser livîna nîşankerê ya rûpela tevahî abone dibe. Bi danîna elementê li cihê `document`, tenê livînên li ser wê elementê û nodên zarok têne wergirtin. Rûpela tevahî heman çavkaniya wergirtinê bi kar tîne. Dema nûvekirina nîşankerê ya bingehîn piştgirî dibîne, tenê carekê guhdar tê bicihkirin; di hawîrdorên din de qatê hevpar guherîna mişk û destê bi awayekî yekgirtî vediguherîne wergirtina nîşankerê. Callback heman koordînat, ID-yê nîşankerê, cure û elementa armanc dixwîne. Fonksiyona ku ji bixweberî tê vegerandin aboneyê radike; dema dîrokî dawî ya aboneyan derkeve, guhdar jî tê jêbirin.
- `$lang(el)` etîketa zimanê xwe an jî ya bavê herî nêzîk dixwîne. Dema daxuyanî tune be an etîket vala be, `undefined` vedigerîne, ji bo radestkirina bo tokenîzerê guncav e.
- `$pointX(rect, event, width = 1)` û `$pointY(rect, event, height = 1)` rasterast rektangula hatî pîvandin bikar tînin, bi tenê koordînatê asoyî an jî vertîkal vedigerînin, û layoutê dîsa naxwînin.
- `$point(el, event, width = 1, height = 1)` cihê nîşanderê vediguherîne `[x, y]` ya di hundirê hêmanê de. Bi awayê bingehîn cihê nisbî vedigere; heke firehî û bilindahiya wêneya orîjînal bên derbas kirin, koordînatên wêneyê tên bidestxistin. Hejmarên piştî xalê û nirxên derveyî sînoran tên parastin, da ku di dema kişandinê de hesabkirin bi berdewamî bidome.
- `$motionReduce()` objekta pirsîna medyayê ya tercîha pergalê ya «kêmkirina bandorên dînamîk» vedigere. Bi xwendina `.matches` mîhengê heyî bistînin û bi guhertina `change` li gorî guhertinan bersiv bidin. Heke di hawîrdorê de `matchMedia` tune be, `undefined` vedigere.
- `$reveal(view, item, block = 'nearest')` tenê konteynera stûnî ya diyarkirî skrol dike da ku vebijarka heyî bikeve nav qada dîtinê. Heke `'center'` were derbas kirin, vebijarka di navenda dîmenê de tê danîn. Ji bo menû, encamên lêgerînê û lîsteyên daxwarinê guncaw e.
- `$busy(el, active)` `aria-busy` datîne an radike. `$loadBox(host, target?)` di hundirê hostê de anîmasyona bendewariyê ya [Load](https://webc.site/zh/ui/Load) zêde dike û girêkeke cihgir vedigere. Bi awayê bingehîn girêka cihgir wekî mijûl tê nîşankirin; heke `target` were derbas kirin, tenê ew konteyner tê nîşankirin. Di dawiya barkirinê de girêka cihgir tê rakirin û bi `$busy(target, false)` rewşa konteynera derve tê paqijkirin.
- `$loadWait(task, signal)` dema ku li moduleya pencereya bendewariyê tê bendewarî, `Load`-eke asoyî nîşan dide û encama peywira orîjînal vedigere. Berî bikaranînê `../Load/_.js` import bikin. Dema peywir bi dawî dibe an jî nîşana betalkirinê tê wergirtin, anîmasyon tê rakirin. Importkirina dînamîk dîsa jî bi dawî dibe; berî veqetandinê divê `signal.aborted` were kontrolkirin.
- Ji `dom/layer.js` bi awayê bingehîn `layerBind` tê importkirin. Dema qata asoyî tê vekirin, `layerBind(mask, close)` tê bangkirin; dema tê girtin an rakirin, fonksiyona paqijkirinê ya ku tê vegerandin tê xebitandin. [Box](https://webc.site/zh/ui/Box) û [Side](https://webc.site/zh/ui/Side) heman rêza girtinê parve dikin; her carê Esc tenê qata asoyî ya herî dawî hatî vekirin diparêze. Heke `close` neyê dayîn, ew qat tê qefilkirin da ku qata jêrîn bi xeletî neyê girtin.
