# Maktaba ndogo sana ya asili ya DOM ya Wavuti

Seti ya zana za asili za kivinjari za uendeshaji wa DOM, ufungaji wa matukio na usafishaji unaoweza kurudiwa bila kutegemea vyombo vya upande wa tatu, inayobadilisha msimbo wa kiolezo ulioandikwa kwa mkono na inaendana na majaribio ya DOM yasiyo na kichwa.

## Makipa Muhimu ya Uingizaji

Baada ya kutengeneza node, tumia `$on` kuhifadhi kitendo cha kutorosha kwa kila tukio. Tumia `$un(un_li, onDone)` kuunganisha vitendo hivyo viwe kitendo kimoja cha kutohama; linapoendeshwa hutoa kwa mpangilio kinyume, kisha kutuma `onDone`. Unapotaka kubadilisha tesho la sehemu, `$unClear(un_li)` inasafisha orodha ya sasa tu, na baadae bado unaweza kuendelea kusanya.

## Mfano wa matumizi

```js
import { $add, $btn, $div, $on, $txt, $unRoot } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'Thibitisha')
$add(box, btn)
$add(dom, box)

const unmount = $unRoot(box, [$on(btn, 'tap', () => {})])
```

## Vianzio vinavyotolewa

- Uundaji wa nodi: `$new(tag, cls)`, `$svg(tag)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (inapanga `type="button"` kiotomatiki), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- Kusoma na kuandika node: `$txt(el, text)`, `$cls(el, cls)`, `$toggle(el, cls, on)`, `$attr(el, key, val)`, `$get(el, key)`, `$has(el, cls)`, `$one(root, cls)`, `$find(root, cls)`, `$style(el, obj)`
- Vitendo vya mtiti: `$add(parent, ...children)`, `$ins(parent, child, ref)`, `$rm(el)`, `$clear(el)`, `$root()`
- Matukio na usafishaji: `$on(el, evt, fn, opt)` (inaunga mkono uchoraji ramani wa `tap -> click` na usikilizaji wa kusogeza unaotumika), `$hub(target, evt, fn)` (kwa msingi wa `WeakMap + Set` hushirikisha msikilizaji mmoja wa asili kwa tukio lengwa na hujifungua kiotomatiki wakati idadi inapofikia sifuri), `$esc(fn)`, `un = $un(un_li, onDone)`
- `$unRoot(root, un_li = [])` inarudisha kitendo cha kutohama kinachoweza kutumwa mara nyingi. Kutohama kwa mara ya kwanza huteleza vitendo vya kusafisha kwa mpangilio kinyume kwanza, kisha kuondoa node ya msingi.
- `$trimChildren(el, count)` inalinda vitu vilivyotangulia `count` na kuondoa vilivyozidi mwishoni. Baada ya kusahihisha orodha, unaweza kutumia tena node iliyopo.
- `$onEsc(el, close, enabled?)` inainua kutambuliwa na kutuma `close()` wakati Esc inapotoshwa, na kuitulia wakati wa kuingiza herufu. Ulikupa kitendo cha kudhibiti, inahuduliya tu `enabled()` ikiwa ni kweli; katika hali nyingine, inaruhusu nguzo ya nje kuendelea kujibu. Inarudisha kitendo cha kutorosha.
- Kutoka `dom/resize.js`, shusha `resizeBind` kwa chaguo-msingi. `resizeBind(resize, ...el_li)` inatumia `ResizeObserver` ileile kuangalia node nyingi, na kurudisha kitendo cha kutenganisha ufuatiliaji.
- Ingiza `watchLayout` kwa jina kutoka `dom/resize.js`. `watchLayout(onChange, ...el_li)` husikiliza mabadiliko ya ukubwa wa elementi pamoja na tukio la kumaliza kuleta `document.fonts`, na hurudisha kazi ya kusafisha yenye sifa ya idempotent.
- Importa kwa jina `onDetach` na `onLeave` kutoka `dom/detach.js`. `onDetach(el, onRemove)` inawasilisha callback mara moja kupitia `MutationObserver` ya pamoja inayopakiwa polepole wakati nodi iliyomshikwa inapotoroka kwenye nyaraka; `onLeave(el, onRemove)` inajumuisha kutoa nodi na `pagehide` ya kurasa isiyotumia BFCache, na inahakikisha inatishwa mara moja tu.

## Kusogeza, Kimsongelea na Kufunga kwa Vihali

- Kutoka `dom/point.js`, ingiza `pointOn` ya chaguo-msingi. `pointOn(document, fn)` hufanya usajili wa hatua za pointer kwenye ukurasa mzima. Kuingiza element badala ya `document` kunaruhusu kupokea tu hatua kwenye element huyo na node zake za mtoto. Ukurasa mzima hutumia chanzo kimoja cha ingizo. Pale pointer update asili inapowezekana, hufuatilwa mara moja tu; mazingira mengine yana tawi shirikishi linalobadilisha kwa usawa ingizo la panya na la kutikisha. Callback hufikili koordinati, namba ya pointer, aina, na element ya lengo zote zikiwa zinatoka chanzo kimoja. Fankusheni inayorudishwa hushuka usajili; mteja wa usajili wa mwisho anapotoka, ufuasi huachiliwa.
- `$lang(el)` inasoma lebo ya lugha ya yenyewe au ya mzee wa karibu. Ikiwa haijatakwa au lebo iko tupu, inarudisha `undefined`, inafua kupitishwa kwa kigawanyaji maneno.
- `$pointX(rect, event, width = 1)` na `$pointY(rect, event, height = 1)` zinatumia moja kwa moja mraba uliopimwa, zinarudisha peke yake koordinati ya mwinuko au ya wima, bila kujaribu mpangilio tena.
- `$point(el, event, width = 1, height = 1)` inagawisha mahali pa kielelezo kuwa `[x, y]` ndani ya kipengee. Kwa chaguo-msingi inarudisha mahali jamaa; ukikupa ukubwa wa picha asili unapata miguu ya picha. Inahifadhi sehemu za desimali na thamani zilizo nje ya mipaka, ili kuwezekanisha hesabu za mfululizo wakati wa kupinda.
- `$motionReduce()` inarudisha kitu cha media query cha chaguo la mifumo la "kupunguza athari za mwendo". Soma `.matches` kupata seting ya sasa, na kufuatilia `change` kujibu mabadiliko. Mazingira yasilayo na `matchMedia`, inarudisha `undefined`.
- `$reveal(view, item, block = 'nearest')` husogeza chombo cha mstari maalum tu, kiasi cha kuleta chaguo la sasa kwenye eneo linazoeleka. Ukikupa `'center'`, chaguo huchanjikizwa katikati. Inatumika kwa menyu, matokeo ya utafutaji na orodha za kuanguka.
- `$busy(el, active)` hupanga au kuondoa `aria-busy`. `$loadBox(host, target?)` huongeza harakati ya kimsongelea ya [Load](https://webc.site/zh/ui/Load) ndani ya mwenyeji, na kurudisha node ya mahali. Kwa chaguo-msingi inaitunza node ya mahali kama shughuli; ukikupa `target`, haitunza chombo hicho badala yake. Mara anapoisha kusaka, inaondoa node ya mahali, na kutumia `$busy(target, false)` kufuta hali ya chombo cha nje.
- `$loadWait(task, signal)` inonyesha `Load` iliyozunguka wakati wa kimsongelea moduli ya popup, na kurudisha matokeo ya kazi asili. Kabla ya kutumia, shusha `../Load/_.js`. Mara anapoisha kazi au kupokea ishara ya kufuta, inaondoa harakati. Ushushwaji wa kimuta unaweza bado kuisha; kabla ya kukusanya, angalia `signal.aborted`.
- Kutoka `dom/layer.js`, shusha `layerBind` kwa chaguo-msingi. Mara anapofunguliwa tabaka la juu, tuma `layerBind(mask, close)`; mara anapofunga au kutohama, tekeleza kitendo cha kusafisha kinachorudishwa. [Box](https://webc.site/zh/ui/Box) na [Side](https://webc.site/zh/ui/Side) hutumia mpangilio mmoja wa kufunga; Esc inahuduliya tu tabaka la mwisho lililofunguliwa. Ukiacha `close`, inavuka tabaka hilo, kuzuia kufunga kwa makosa tabaka la chini.
