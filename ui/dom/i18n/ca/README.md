# Biblioteca mínima de primitives natives del DOM web

Conjunt d'eines per a l'operació del DOM natiu del navegador, la vinculació d'esdeveniments i la neteja idempotent, sense dependències de tercers; substitueix el codi repetitiu escrit a mà i és compatible amb proves de DOM headless.

## Punts clau d’integració

Després de crear els nodes, utilitzeu `$on` per desar les funcions de desvinculació de cada esdeveniment. Amb `$un(un_li, onDone)` combineu-les en una única funció de desinstal·lació; en executar-se, allibera els recursos en ordre invers i després crida `onDone`. Si cal substituir la vista local, `$unClear(un_li)` només buida la llista actual i, tot seguit, es poden continuar recopilant funcions.

## Exemples d'ús

```js
import { $add, $btn, $div, $on, $txt, $unRoot } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'D\'acord')
$add(box, btn)
$add(dom, box)

const unmount = $unRoot(box, [$on(btn, 'tap', () => {})])
```

## Interfícies exportades

- Creació de nodes: `$new(tag, cls)`, `$svg(tag)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (estableix automàticament `type="button"`), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- Operacions de lectura i escriptura en nodes: `$txt(el, text)`, `$cls(el, cls)`, `$toggle(el, cls, on)`, `$attr(el, key, val)`, `$get(el, key)`, `$has(el, cls)`, `$one(root, cls)`, `$find(root, cls)`, `$style(el, obj)`
- Operacions amb arbres: `$add(parent, ...children)`, `$ins(parent, child, ref)`, `$rm(el)`, `$clear(el)`, `$root()`
- Esdeveniments i neteja: `$on(el, evt, fn, opt)` (admet el mapeig `tap -> click` i l'escolta passiva de desplaçament), `$hub(target, evt, fn)` (comparteix un únic escolta natiu per objectiu i esdeveniment mitjançant `WeakMap + Set` i el desvincula automàticament quan arriba a zero), `$esc(fn)`, `un = $un(un_li, onDone)`
- `$unRoot(root, un_li = [])` retorna una funció de desinstal·lació que es pot cridar repetidament. En la primera desinstal·lació, primer executa les funcions de neteja en ordre invers i després elimina el node arrel.
- `$trimChildren(el, count)` conserva els primers `count` fills i elimina els elements sobrants del final. Després d’actualitzar la llista, es poden reutilitzar els nodes existents.
- `$onEsc(el, close, enabled?)` impedeix la propagació de l’esdeveniment quan es prem Esc i crida `close()`; durant la introducció de text amb un mètode d’entrada, ho ignora. Si es passa una funció de comprovació, només processa l’esdeveniment si `enabled()` retorna `true`; en cas contrari, deixa que el nivell exterior continuï respondent. Retorna la funció de desvinculació.
- Per defecte, s’importa `resizeBind` des de `dom/resize.js`. `resizeBind(resize, ...el_li)` utilitza el mateix `ResizeObserver` per supervisar diversos nodes i retorna una funció per desconnectar-ne la supervisió.
- Importa `watchLayout` de manera nomina de `dom/resize.js`. `watchLayout(onChange, ...el_li)` supervisa alhora els canvis de mida dels elements i l'event de finalització del càrrega de `document.fonts` i retorna una funció de neteja idempotent.
- Importació amb nom de `onDetach` i `onLeave` des de `dom/detach.js`. `onDetach(el, onRemove)` executa la crida de retrocés una sola vegada mitjançant un `MutationObserver` compartit de càrrega diferida quan un node muntat es desconnecta del document; `onLeave(el, onRemove)` combina el desmuntatge del node amb el `pagehide` de pàgines no BFCache, garantint que només es dispari una vegada.

## Desplaçament, espera i tancament jeràrquic

- Importa `pointOn` per defecte des de `dom/point.js`. `pointOn(document, fn)` subscriu al moviment del punter a tota la pàgina. Si es passa un element en lloc de `document`, només es rebrà el moviment sobre aquest element i els seus nodes fills. Tota la pàgina comparteix la mateixa font d'entrada. Quan es donen actualitzacions de punter crues, només s'escolta un cop; en altres entorns, la capa compartida converteix uniformement la entrada de ratolí i tàctil. La reentrant llegeix les mateixes coordenades, el número del punter, el tipus i l'element destí. La funció retornada per la crida cancel·la la subscripció; quan el darrer subscritor surt, es desactiva l'escolta.
- `$lang(el)` llegeix l'etiqueta de llenguatge de si mateix o de l'avi més proper. Si no hi ha cap declaració o l'etiqueta és buida, retorna `undefined`, que és adequat per passar-lo a un tokenitzador.
- `$pointX(rect, event, width = 1)` i `$pointY(rect, event, height = 1)` fan servir directament el rectangle ja mesurat, retornen per separat la coordenada horitzontal o vertical, sense rellegir la disposició.
- `$point(el, event, width = 1, height = 1)` converteix la posició del punter en unes coordenades `[x, y]` relatives a l’element. Per defecte retorna la posició relativa; si es passen l’amplada i l’alçada de la imatge original, es poden obtenir les coordenades de la imatge. Es conserven els decimals i els valors fora dels límits per facilitar càlculs continus durant l’arrossegament.
- `$motionReduce()` retorna un objecte de consulta de mitjans que reflecteix la preferència del sistema per «reduir els efectes dinàmics». Llegiu `.matches` per obtenir la configuració actual i escolteu `change` per respondre als canvis. Si l’entorn no disposa de `matchMedia`, retorna `undefined`.
- `$reveal(view, item, block = 'nearest')` desplaça únicament el contenidor vertical especificat perquè l’opció actual quedi visible. Si es passa `'center'`, l’opció queda centrada. És adequat per a menús, resultats de cerca i llistes desplegables.
- `$busy(el, active)` estableix o elimina `aria-busy`. `$loadBox(host, target?)` afegeix l’animació d’espera [Load](https://webc.site/zh/ui/Load) dins de l’host i retorna el node marcador. Per defecte, marca el marcador com a ocupat; si es passa `target`, marca aquest contenidor en lloc seu. Quan finalitza la càrrega, elimina el marcador i esborra l’estat del contenidor exterior amb `$busy(target, false)`.
- `$loadWait(task, signal)` mostra un `Load` flotant mentre s’espera el mòdul de finestra emergent i retorna el resultat de la tasca original. Abans d’utilitzar-lo, importeu `../Load/_.js`. L’animació s’elimina quan finalitza la tasca o es rep un senyal de cancel·lació. La importació dinàmica continuarà completant-se; abans de muntar el resultat, comproveu `signal.aborted`.
- Per defecte, s’importa `layerBind` des de `dom/layer.js`. Quan s’obre una capa flotant, es crida `layerBind(mask, close)`; en tancar-la o desinstal·lar-la, s’executa la funció de neteja retornada. [Box](https://webc.site/zh/ui/Box) i [Side](https://webc.site/zh/ui/Side) comparteixen l’ordre de tancament; cada cop que es prem Esc, només es processa la capa flotant oberta més recentment. Si s’omet `close`, la capa queda bloquejada per evitar que es tanqui accidentalment una capa inferior.
