# @webc.site/lynx

Encapsulamiento del PAPI de Element subyacente de [Lynx](https://lynxjs.org/) y biblioteca de puente multilingüe de doble hilo, sin React.

Proporciona primitivas de nodo con la misma firma que [@webc.site/web](https://www.npmjs.com/package/@webc.site/web), de modo que el mismo código de componentes se compila directamente a `main.lynx.bundle` sin necesidad de una capa de ejecución de framework.

## Uso

Demostración de [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/lynx/examples/basic.js):

```js
import {
  $add,
  $b,
  $cls,
  $div,
  $on,
  $txt,
  eventDispatch
} from '@webc.site/lynx'
import { pageInit, renderFlagSet } from '@webc.site/lynx/page.js'

// Montar la vista del contador multiplataforma en el nodo raíz de la página de Lynx
const mount = (page) => {
  let count = 0
  const box = $div('Counter'),
    btn = $b('Btn'),
    label = $div('Label')

  $txt(btn, 'Add')
  $txt(label, 'Count: 0')
  $add(box, btn, label)
  $add(page, box)

  const unTap = $on(btn, 'tap', () => {
    ++count
    $cls(box, 'Counter Active')
    $txt(label, 'Count: ' + count)
  })

  return () => {
    unTap()
  }
}

export default mount
```

Al iniciar los hilos principal y de fondo, se pueden conectar respectivamente `mtsI18nBind`, `btsI18nBind` y `eventDispatch` para completar la renderización y la carga bajo demanda:

```js
globalThis.__webcEvent = eventDispatch
```

## Interfaz

### Primitivas de nodo y eventos

La entrada predeterminada exporta un conjunto de primitivas con firmas coincidentes con las de Web:

- Creación de nodos: `$new`, `$div`, `$b`, `$btn`, `$span`, `$a` (mapeados a `__CreateView` / `__CreateText` / `__CreateElement`), `$img` (`__CreateImage`), `$scroll` (`__CreateScrollView`) y `$root()`
- Actualización de nodos: `$txt(el, text)` (mantiene internamente `__CreateText` y `__CreateRawText` mediante `WeakMap` y los fusiona en la actualización de microtareas), `$cls`, `$toggle(el, cls, on)` (añade o elimina clases de forma incremental basándose en `WeakMap<Set>` y sincroniza `__SetClasses`, devolviendo un valor booleano), `$attr`, `$style`, `$add`, `$ins`, `$rm`
- Mecanismo de eventos: `$on(el, evt, fn)` multiplexa `__AddEvent` mediante tokens y colecciones de callbacks (mapea `click` a `tap`); `eventDispatch(token, evt_data)` reenvía desde la entrada global para activar los callbacks registrados
- Compatibilidad de marcador de posición: `$esc()` devuelve una función de desvinculación sin efecto, permitiendo su uso incondicional en la lógica de negocio

### Ciclo de vida y actualización de la página

Se importa desde `@webc.site/lynx/page.js`:

- `pageInit(page)`: registra el nodo raíz de la página `PAGE` y el identificador `__GetElementUniqueID`
- `renderFlagSet(flag)`: marca si se está en la fase de renderización síncrona del primer fotograma; durante esta fase no se encolan actualizaciones adicionales de microtareas
- `flushSchedule()` / `flushNow()`: agrupa múltiples cambios de primitivas del DOM mediante microtareas y llama de forma unificada a `__FlushElementTree`

### Puente de paquetes de idioma de doble hilo

Se importa desde `@webc.site/lynx/bridge.js` (los nombres de constantes `MSG_I18N_LOAD` y `MSG_I18N_DATA` se definen en `const.js`):

- `mtsI18nBind(onMessage, i18nApply)`: escucha `webc:i18n:data` en el hilo principal; al recibir un paquete de idioma, lo escribe en la caché de tiempo de ejecución y activa la actualización de la página
- `btsI18nBind(page, lang_map, fetchFn = globalThis.fetch)`: escucha `webc:i18n:load` en el hilo de fondo, solicita el paquete JSON compacto del idioma correspondiente según `lang_map` y lo reenvía al hilo principal

### clipWrite

Se importa desde `@webc.site/lynx/clip.js` y se escribe el contenido del portapapeles en el host mediante `globalThis.NativeModules?.bridge?.send('clipboard:write', text)`.

### scrollBind

Se importa desde `@webc.site/lynx/scroll.js`:

- `scrollBind(root, view, _inner, bar, si, is_h = false)`: establece la dirección de desplazamiento de `scroll-view` y oculta la barra de desplazamiento del sistema; escucha los eventos `scroll` y `contentsizechanged` para sincronizar la posición y la opacidad del control deslizante, y devuelve `[sync, unmount]`.
