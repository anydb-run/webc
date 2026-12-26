# Minimumisma biblioteko de denaskaj Web-DOM-primitivoj

Ilaro sen dependoj de triaj partioj por denaskaj retumilaj DOM-operacioj, ligado de eventoj kaj idempotenta purigado, kiu anstataŭigas permane skribitan ŝablonkodon kaj kongruas kun senkapa DOM-testado.

## Esencialoj de enmeto

Post krei nodojn, uzu `$on` por stori la malkonektan funkcian de ĉiu evento. Uzu `$un(un_li, onDone)` por kombini ilin en unu demuntan funkcian; ĉe ekzekuto ili estas liberigitaj en inversa ordo, poste oni vokas `onDone`. Kiam necesas anstataŭi lokalan vidon, `$unClear(un_li)` nur purigas la nunan liston, kaj poste oni povas daŭre kolekti.

## Ekzemplo de uzo

```js
import { $add, $btn, $div, $on, $txt, $unRoot } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'Konfirmi')
$add(box, btn)
$add(dom, box)

const unmount = $unRoot(box, [$on(btn, 'tap', () => {})])
```

## Ekportita interfaco

- Nodo-kreo: `$new(tag, cls)`, `$svg(tag)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (aŭtomate agordas `type="button"`), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- Lego kaj skribo de nodoj: `$txt(el, text)`, `$cls(el, cls)`, `$toggle(el, cls, on)`, `$attr(el, key, val)`, `$get(el, key)`, `$has(el, cls)`, `$one(root, cls)`, `$find(root, cls)`, `$style(el, obj)`
- Arbaraj operacioj: `$add(parent, ...children)`, `$ins(parent, child, ref)`, `$rm(el)`, `$clear(el)`, `$root()`
- Eventoj kaj purigo:`$on(el, evt, fn, opt)`(subtenanta la korelon `tap -> click` kaj pasivan ruluman aŭskultadon)、`$hub(target, evt, fn)`(bazita sur `WeakMap + Set`, dividanta unu originan aŭskultadon per celo kaj evento, aŭtomate maligante ĝin ĉe nuligo)、`$esc(fn)`、`un = $un(un_li, onDone)`
- `$unRoot(root, un_li = [])` revenas demuntan funkcian, kiu povas esti ripete vokata. Ĉe la unua demuntado, unue oni ekzektas la purigajn funkciojn en inversa ordo, poste oni forigas la radikan nodon.
- `$trimChildren(el, count)` konservas la unuajn `count` gefilojn kaj forigas la superflujn elementojn ĉe la fino. Post ĝisdatigo de la listo, eblas rekuzi ekzistantajn nodojn.
- `$onEsc(el, close, enabled?)` ĉe liberigo de Esc blokas la suprenfluaĵon kaj vokas `close()`; dum la enmetaĵa komponado ĝin oni ignoras. Kiam oni transdonas decidan funkcian, traktiĝas nur kiam `enabled()` estas vera; aliajn kazojn oni lasas al la pli altaj niveloj daŭri reagi. Revenas malkonektan funkcian.
- Oni alportas `resizeBind` kiel defaŭltan importon el `dom/resize.js`. `resizeBind(resize, ...el_li)` uzas la saman `ResizeObserver` por monitori plurajn nodojn kaj revenas funkcian por forlasigi la monitoradon.
- De `dom/resize.js` nomume enporti `watchLayout`. `watchLayout(onChange, ...el_li)` samtempe viglas dimensiansanĝojn de elementoj kaj la ŝarĝfinan eventon de `document.fonts`, kaj revenas idempotentan purigan funkcion.
- El `dom/detach.js` importu laŭ nomo `onDetach` kaj `onLeave`. `onDetach(el, onRemove)` revenvokas unufoje per komuna pigraŝargita `MutationObserver` kiam montita nodo forlantas la dokumenton; `onLeave(el, onRemove)` kombinas noda elŝardon kun ne-BFCache-a paĝa `pagehide`, garantante, ke ĝi aktivigas nur unufoje.

## Ruligo, atendo kaj hieraĥa fermito

- Enporti `pointOn` kiel defaŭtan enporton el `dom/point.js`. `pointOn(document, fn)` abonas ĉiujn puntero-movojn en la tuta paĝo. Donante elementon anstataŭ `document`, oni ricevas movojn nur sur tiu elemento kaj ties infanaj nodoj. La tuta paĝo komparas saman enigfonton. Kiam originalaj puntero-aktualigoj estas subtenataj, aŭskultu nur fojon; en aliaj medioj, la kunhavata tavolo unue transformas musan kaj tuŝan enigon. La rekonoj legas samajn koordinatojn, puntero-identigilon, tipon kaj cel-elementon. La funkcio, kiun la voko reas, nuligas la abonan; kiam la lasta abonanto eliras, la observo estas nuligita.
- `$lang(el)` legas la lingvan etikedon de la elemento mem aŭ de ĝia plej prokska antaŭulo. Kiam ne estas deklaro aŭ la etikedo estas malplena, returnas `undefined`, taŭge por transdoni al vortigilo.
- `$pointX(rect, event, width = 1)` kaj `$pointY(rect, event, height = 1)` rekte uzas la jam mezuritan rektangulon, aparte returnas horizontalan aŭ vertikan koordinaton, denove ne legas la disponejon.
- `$point(el, event, width = 1, height = 1)` konvertas la pozicion de la montrilon al `[x, y]` ene de la elemento. Defaŭlte ĝi revenas relativajn poziciojn; enmetante la originajn larĝon kaj altecon oni ricevas bildajn koordinatojn. Oni konservas frakciojn kaj valorojn ekster la limoj por faciligi daŭrajn kalkulojn dum trenado.
- `$motionReduce()` revenas la mediaenketan objekton de la sistempa prefero "Redukti movajn efikojn". Legu `.matches` por akizi la nunan agordon; monitoru `change` por respondi al ŝanĝoj. Kiam en la medio mankas `matchMedia`, revenas `undefined`.
- `$reveal(view, item, block = 'nearest')` nur rulas la difinitan vertikalan kontejneron por ke la nuna opcio eniru la videblan regionon. Enmetante `'center'` oni centras la opcion. Tio taŭgas por menuojn, ŝerĉajn rezultojn kaj falantajn listojn.
- `$busy(el, active)` metas aŭ forigas `aria-busy`. `$loadBox(host, target?)` aldonas atendan animacion de [Load](https://webc.site/zh/ui/Load) ene de la gastiganto kaj revenas la anstataŭan nodon. Defaŭlte la anstataŭa nodo estas markata kiel okupata; enmetante `target` oni anstataŭe markas tiun kontejneron. Ĉe la fino de la ŝargo oni forigas la anstataŭan nodon kaj per `$busy(target, false)` forigas la staton de la eksteraj kontejneroj.
- `$loadWait(task, signal)` dum atendo de la popap-modulo montras naĝantan `Load` kaj revenas la rezulton de la originala tasko. Antaŭ uzo alportu `../Load/_.js`. Kiam la tasko finiĝas aŭ oni ricevas signalon de nuligo, oni forigas la animacion. La dinamika importado daŭros al finaĵo; antaŭ montado kontrolu `signal.aborted`.
- Oni alportas `layerBind` kiel defaŭltan importon el `dom/layer.js`. Kiam la ŝvita tavolo estas malfermita, voku `layerBind(mask, close)`; dum fermado aŭ demuntado ekzektu la revenitan purigan funkcian. [Box](https://webc.site/zh/ui/Box) kaj [Side](https://webc.site/zh/ui/Side) komumas la orden de fermado; Esc ĉi-foje traktas nur la laste malfermitan ŝvitan tavolon. Omitante `close` oni ŝlosas tiun nivelon por eviti miskasajn fermadojn de la subaj tavoloj.
