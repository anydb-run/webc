# Montaxe asíncrona de módulos e cargador con reintento

Cando se carga, amosa inmediatamente [Load](../Load/); se a carga falla, amosa un botón de reintento. Unha vez desinstalado, os resultados atrasados serán ignorados.

## Puntos clave da integración

Os parámetros obrigatorios son o anfitrión e `loader(signal)`. O cargador devolve un módulo, e a función por defecto do módulo recibe o anfitrión e pode devolver unha función de desinstalación. Despois de que a carga se complete con éxito ou de amosar o botón de reintento, tamén se executa a función opcional `onReady()`. `errTextGet()` proporciona o texto de reintento. Tras chamar á función de desinstalación, os módulos atrasados xa non se montarán.

## Exemplo de uso

```js
import lazyMount from './ui/lazyMount/_.js'

const unmount = lazyMount(
  demo_box,
  () => import('./demo.js'),
  () => {},
  () => 'Erro ao cargar, preme para reintentalo'
)
```

## Parámetros e valor de retorno

- `host`: nodo contedor onde se monta
- `loader`: función de carga do módulo que devolve unha Promise `() => import(...)`; debe exportar por defecto `(dom) => unmount`
- `onReady`: callback de finalización opcional (execútase tras montar con éxito ou renderizar o botón de reintento)
- `errTextGet`: función opcional que obten o texto de erro `() => string`
- Devolve a función de limpeza `unmount()`, que cancela as cargas pendentes e desmonta as subvistas xa montadas

## Carga simultánea de módulos e datos

`lazyView(host, load, render, failed?, onReady?, target?)` amosa o estado de espera nun contedor dedicado. Cada intento pasa un novo `AbortSignal` a `load`. Se ten éxito, chámase a `render(result)`, que pode devolver unha función de limpeza. Para personalizar o botón de reintento, pasa `failed(button, host)`. `target` especifica o nodo a marcar cun estado de ocupación.

Chama a `lazyDialog(card, load, render, failed?)` dentro da función de renderizado de [Box](../Box/); isto enfocará inmediatamente a caixa de diálogo e marcará `aria-busy`. Entrega a función de limpeza devolta á caixa de diálogo; ao pechala, a solicitude cancelarase.

```js
const close = Box((card) =>
  lazyDialog(
    card,
    (signal) => Promise.all([import('./detail.js'), readDetail(signal)]),
    ([{ default: detail }, data]) => detail(card, data)
  )
)
```

## Montar no contido existente segundo sexa necesario

`lazyCached(host, un_li, [load, peek], render)` úsase xunto con [preload](../preload/). Cando hai caché, renderízase de forma síncrona. Na primeira carga, móstrase o progreso nun nodo provisional. Se a carga falla, ao facer clic para reintentar vólvese invocar a función de carga. A función de limpeza da subvista incorpórase no mesmo `un_li` para que se libere ao saír da páxina. Se non é necesario ler a caché de forma síncrona, pódese usar directamente `lazySlot(host, un_li, load, render)`.

## Carga paralela

`lazyGroup(host, un_li, load_li, render)` chama simultaneamente cada función de carga, compartindo unha única indicación de carga. Cando todos os resultados están listos, `render` recibe o array de resultados na orde orixinal. Se todas as funcións de carga devolven resultados de forma síncrona, realiza a renderización directamente. Se algún elemento falla, pódese reintentar todo o grupo; combinado con [loadCached](../preload/), pódense reutilizar os resultados que xa tiveron éxito. Despois de desmontar, ignóranse os resultados que cheguen tarde.

`lazyCached` e `lazySlot` teñen por defecto `true` no último parámetro opcional `progress`. Para contido adicional que non afecte á operación principal, pódese pasar `false` para omitir a indicación de carga; en caso de fallo, aínda se mostra o botón de reintentar.
