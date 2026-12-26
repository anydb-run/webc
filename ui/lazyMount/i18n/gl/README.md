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
