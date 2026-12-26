# Biblioteca minimalista de primitivas nativas para o DOM web

Conxunto de ferramentas nativas do navegador para manipular o DOM, asociar eventos e realizar limpeza idempotente, sen dependencias de terceiros; substitúe o código repetitivo escrito a man e é compatible coas probas de DOM sen cabeza.

## Puntos clave de integración

Despois de crear os nodos, usa `$on` para gardar a función de desvinculación de cada evento. Usa `$un(un_li, onDone)` para combinalas nunha única función de desmontaxe; ao executala, libéranse en orde inversa e despois chámase a `onDone`. Cando necesites substituír unha vista local, `$unClear(un_li)` só baleira a lista actual e, despois, podes seguir engadindo elementos.

## Exemplos de uso

```js
import { $add, $btn, $div, $on, $txt, $unRoot } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'Confirmar')
$add(box, btn)
$add(dom, box)

const unmount = $unRoot(box, [$on(btn, 'tap', () => {})])
```

## Interfaces exportadas

- Creación de nós: `$new(tag, cls)`, `$svg(tag)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (establece automaticamente `type="button"`), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- Lectura e escritura en nodos: `$txt(el, text)`, `$cls(el, cls)`, `$toggle(el, cls, on)`, `$attr(el, key, val)`, `$get(el, key)`, `$has(el, cls)`, `$one(root, cls)`, `$find(root, cls)`, `$style(el, obj)`
- Operacións con árbores: `$add(parent, ...children)`, `$ins(parent, child, ref)`, `$rm(el)`, `$clear(el)`, `$root()`
- Eventos e limpeza: `$on(el, evt, fn, opt)` (admite o mapeo `tap -> click` e a escoita pasiva de desprazamento), `$hub(target, evt, fn)` (comparte un único listener nativo por evento e obxectivo mediante `WeakMap + Set` e desvincúlao automaticamente cando chega a cero), `$esc(fn)`, `un = $un(un_li, onDone)`
- `$unRoot(root, un_li = [])` devolve unha función de desmontaxe que se pode chamar varias veces. Na primeira desmontaxe, execútanse primeiro as funcións de limpeza en orde inversa e despois elimínase o nodo raíz.
- `$trimChildren(el, count)` conserva os primeiros `count` elementos fillos e elimina os elementos sobrantes do final. Despois de actualizar a lista, pódense reutilizar os nodos existentes.
- `$onEsc(el, close, enabled?)` impide a propagación ao soltar a tecla Esc e chama a `close()`; ignórase a acción durante a composición de texto do método de entrada. Cando se pasa unha función de comprobación, só se procesa cando `enabled()` devolve verdadeiro; noutros casos, déixase que o nivel exterior continúe respondendo. Devolve a función de desvinculación.
- Importa `resizeBind` por defecto desde `dom/resize.js`. `resizeBind(resize, ...el_li)` usa o mesmo `ResizeObserver` para supervisar varios nodos e devolve a función que interrompe a supervisión.
- Importa `watchLayout` como exportación nomeada de `dom/resize.js`. `watchLayout(onChange, ...el_li)` observa simultaneamente os cambios de tamaño dos elementos e o evento de finalización da carga de `document.fonts`, e devolve unha función de limpeza idempotente.
- Importación nomeada de `onDetach` e `onLeave` desde `dom/detach.js`. `onDetach(el, onRemove)` invoca `onRemove` unha vez cando un nodo xa montado se desprende do documento, empregando un `MutationObserver` compartido de carga diferida; `onLeave(el, onRemove)` agrupa a retirada de nodos e `pagehide` de páxinas non BFCache, garantindo que se dispare unha única vez.

## Desprazamento, espera e pechamento por capas

- Importa `pointOn` como exportación predeterminada desde `dom/point.js`. `pointOn(document, fn)` suscríbese a todos os movementos do punteiro en toda a páxina. Ao transmitir un elemento no lugar de `document`, só se reciben movementos sobre ese elemento e os seus nós fillos. Toda a páxina comparte a mesma fonte de entrada. Cando se admiten actualizacións de punteiro orixinal, só se escoita unha vez; noutros entornos, a capa compartida converte de forma unificada a entrada de ratón e táctil. O callback le as mesmas coordenadas, número de punteiro, tipo e elemento obxectivo. A función que devolve a chamada cancela a subscrición; cando o último subscritor sae, rescíndese o escoitador.
- `$lang(el)` le a etiqueta de lingua propia ou do devanceiro máis próximo. Cando non hai declaración ou a etiqueta está baleira, devolve `undefined`, axeitado para pasalo ao tokenizador.
- `$pointX(rect, event, width = 1)` e `$pointY(rect, event, height = 1)` usan directamente o rectángulo xa medido e devolven por separado a coordenada horizontal ou vertical, sen volver ler o layout.
- `$point(el, event, width = 1, height = 1)` converte a posición do punteiro en `[x, y]` dentro do elemento. Por defecto devolve a posición relativa; se se indican as dimensións da imaxe orixinal, obtense a coordenada en espazo de imaxe. Consérvanse os decimais e os valores fóra de rango para permitir cálculos continuos durante o arrastre.
- `$motionReduce()` devolve o obxecto de consulta de medios correspondente á preferencia do sistema de «reducir efectos dinámicos». Léese `.matches` para obter a configuración actual e escóitase o evento `change` para responder aos cambios. Se o entorno non dispón de `matchMedia`, devólvese `undefined`.
- `$reveal(view, item, block = 'nearest')` só despraza o contedor vertical especificado para que a opción actual quede visíbel. Se se pasa `'center'`, a opción quédase centrada. Axéitase para menús, resultados de busca e listas despregables.
- `$busy(el, active)` establece ou elimina `aria-busy`. `$loadBox(host, target?)` engade a animación de espera [Load](https://webc.site/zh/ui/Load) dentro do contedor anfitrión e devolve o nodo marcador. Por defecto márcase o marcador como ocupado; se se pasa `target`, márcase ese contedor. Ao rematar a carga, elimínase o marcador e límpase o estado do contedor exterior con `$busy(target, false)`.
- `$loadWait(task, signal)` mostra un `Load` flotante mentres se agarda polo módulo de xanela emerxente e devolve o resultado da tarefa orixinal. Antes de usalo, importa `../Load/_.js`. A animación elimínase cando a tarefa remata ou se recibe unha sinalización de cancelación. A importación dinámica continúa completándose; antes de montala, compróbase `signal.aborted`.
- Importa `layerBind` por defecto desde `dom/layer.js`. Ao abrir unha capa flotante, chámase a `layerBind(mask, close)`; ao pechar ou desmontar, execútase a función de limpeza devolta. [Box](https://webc.site/zh/ui/Box) e [Side](https://webc.site/zh/ui/Side) comparten a orde de peche; cada pulsación de Esc só procesa a capa flotante aberta por última vez. Se se omite `close`, a capa quédase bloqueada para evitar pechar accidentalmente as capas inferiores.
