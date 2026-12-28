# Minimalistična knjižnica izvornih primitivov za spletni DOM

Nabor orodij za izvorno upravljanje DOM v brskalniku, vezavo dogodkov in idempotentno čiščenje, brez odvisnosti od zunanjih knjižnic. Nadomešča ročno pisano ponavljajočo kodo in je združljiv s testiranjem DOM v brezglavem okolju.

## Ključne točke povezave

Po ustvarjanju vozlišč z `$on` shranite funkcije preklica za vsak dogodek. Z `$un(un_li, onDone)` jih združite v eno funkcijo za odstranitev, ki ob izvedbi sprosti vire v obratnem vrstnem redu in nato pokliče `onDone`. Če morate zamenjati lokalni pogled, `$unClear(un_li)` počisti samo trenutni seznam, nato pa lahko nadaljujete z zbiranjem.

## Primer uporabe

```js
import { $add, $btn, $div, $on, $txt, $unRoot } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'Potrdi')
$add(box, btn)
$add(dom, box)

const unmount = $unRoot(box, [$on(btn, 'tap', () => {})])
```

## Izvozni vmesniki

- Ustvarjanje vozlišča: `$new(tag, cls)`, `$svg(tag)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (samodejno nastavi `type="button"`), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- Branje in pisanje vozlišč: `$txt(el, text)`, `$cls(el, cls)`, `$toggle(el, cls, on)`, `$attr(el, key, val)`, `$get(el, key)`, `$has(el, cls)`, `$one(root, cls)`, `$find(root, cls)`, `$style(el, obj)`
- Drevesne operacije: `$add(parent, ...children)`, `$ins(parent, child, ref)`, `$rm(el)`, `$clear(el)`, `$root()`
- Dogodki in čiščenje: `$on(el, evt, fn, opt)` (podpira preslikavo `tap -> click` in pasivno poslušanje drsenja), `$hub(target, evt, fn)` (na podlagi `WeakMap + Set` za vsak dogodek na cilju uporablja en sam izvorni poslušalec in ga ob padcu števila na nič samodejno odstrani), `$esc(fn)`, `un = $un(un_li, onDone)`
- `$unRoot(root, un_li = [])` vrne funkcijo za odstranitev, ki jo je mogoče večkrat klicati. Ob prvi odstranitvi najprej v obratnem vrstnem redu izvede funkcije za čiščenje, nato pa odstrani korensko vozlišče.
- `$trimChildren(el, count)` ohrani prvih `count` podelementov in odstrani odvečne elemente na koncu. Po posodobitvi seznama je mogoče ponovno uporabiti obstoječa vozlišča.
- `$onEsc(el, close, enabled?)` ob sprostitvi tipke Esc prepreči prenašanje dogodka in pokliče `close()`, med tipanjem v vhodnem načinu pa dogodek ignorira. Če je podana funkcija za preverjanje, dogodek obravnava le, če `enabled()` vrača resnico; sicer omogoči, da nanj reagira zunanja plast. Vrne funkcijo za preklic.
- Iz `dom/resize.js` privzeto uvozite `resizeBind`. `resizeBind(resize, ...el_li)` z enim samim `ResizeObserver` spremlja več vozlišč in vrne funkcijo za prekinitev spremljanja.
- Imenovano uvozite `watchLayout` iz `dom/resize.js`. `watchLayout(onChange, ...el_li)` hkrati spremlja spremembe velikosti elementov in dogodek zaključka nalaganja pisav `document.fonts` ter vrne idempotentno čistilno funkcijo.
- Iz `dom/detach.js` poimenovalno uvozite `onDetach` in `onLeave`. `onDetach(el, onRemove)` prek skupne leno napolnjene instance `MutationObserver` enkrat pokliče, ko pripeto vozlišče zapusti dokument; `onLeave(el, onRemove)` združi odstranitev vozlišča in dogodek `pagehide` za strani, ki niso v BFCache, s čimer se zagotovi, da se sproži le enkrat.

## Pomikanje, čakanje in zapiranje plasti

- Iz `dom/point.js` privzeto uvozi `pointOn`. `pointOn(document, fn)` se naroči na premikanje kazalca po celotni strani. Namesto `document` lahko predatest element, s čimer prejmete samo premikanja na tem elementu in njegovih podrejenih vozlih. Celotna stran deli isti vire vnosa. Če okolje podpira izvirne posodobitve kazalca, se posluša le enkrat; v drugih okoljih skupna plast uniformno pretvori mišinske in dotikne vhode. Poziv prebere iste koordinate, številko kazalca, tip in ciljni element. Funkcija, ki jo vrne klic, prekine naročilo; ko zadnji naročnik odstopi, se odstrani poslušalnik.
- `$lang(el)` prebere jezikovno oznako samega elementa ali najbližjega prednika. Če oznaka ni navedena ali je prazna, vrne `undefined`, kar je primerno za prenos v tokenizator.
- `$pointX(rect, event, width = 1)` in `$pointY(rect, event, height = 1)` neposredno uporabita že izmerjen pravokotnik, vsak ločeno vrne vodoravno oziroma navpično koordinato, brez ponovnega branja postavitve.
- `$point(el, event, width = 1, height = 1)` pretvori položaj kazalca v `[x, y]` znotraj elementa. Privzeto vrne relativni položaj; če podate širino in višino izvorne slike, dobite koordinate na sliki. Ohrani decimalne vrednosti in vrednosti zunaj meja, kar omogoča neprekinjene izračune med vlečenjem.
- `$motionReduce()` vrne objekt medijskega poizveda za sistemsko nastavitev »zmanjšaj dinamične učinke«. Z `.matches` preberete trenutno nastavitev, s spremljanjem `change` pa se odzovete na spremembe. Če okolje ne podpira `matchMedia`, vrne `undefined`.
- `$reveal(view, item, block = 'nearest')` pomakne samo določeno navpično vsebnico tako, da je trenutna možnost vidna. Če podate `'center'`, je možnost osredotočena. Primerno za menije, rezultate iskanja in spustne sezname.
- `$busy(el, active)` nastavi ali odstrani `aria-busy`. `$loadBox(host, target?)` v gostiteljski element doda animacijo čakanja [Load](https://webc.site/zh/ui/Load) in vrne nadomestno vozlišče. Privzeto označi nadomestno vozlišče kot zaposleno; če podate `target`, namesto tega označi navedeno vsebnico. Ko se nalaganje konča, nadomestno vozlišče odstrani in z `$busy(target, false)` počisti stanje zunanje vsebnice.
- `$loadWait(task, signal)` med čakanjem na modul pojavnega okna prikaže plavajočo animacijo `Load` in vrne rezultat prvotne naloge. Pred uporabo uvozite `../Load/_.js`. Animacijo odstrani, ko se naloga konča ali ko prejme signal preklica. Dinamični uvoz se kljub temu dokonča, zato pred priklopom preverite `signal.aborted`.
- Iz `dom/layer.js` privzeto uvozite `layerBind`. Ob odprtju plavajočega sloja pokličite `layerBind(mask, close)`, ob zaprtju ali odstranitvi pa izvedite vrnjeno funkcijo za čiščenje. [Box](https://webc.site/zh/ui/Box) in [Side](https://webc.site/zh/ui/Side) uporabljata isti vrstni red zapiranja; tipka Esc vsakič obravnava le zadnji odprti plavajoči sloj. Če `close` izpustite, ta sloj zaklenete in preprečite naključno zaprtje spodnjih slojev.
