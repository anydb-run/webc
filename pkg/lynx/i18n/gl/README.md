# @webc.site/lynx

Envoltorio de baixo nivel de Element PAPI e biblioteca de ponte multilingüe de dobre fío para [Lynx](https://lynxjs.org/) sen React.

Ofrece primitivas de nodo cunha sinatura compatible coa de [@webc.site/web](https://www.npmjs.com/package/@webc.site/web), de xeito que o mesmo código de compoñentes se poida compilar directamente en `main.lynx.bundle` sen necesidade dunha capa de execución de framework.

## Uso

A demostración procede de [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/lynx/examples/basic.js):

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

// Monta a vista do contador multiplataforma no nodo raíz da páxina de Lynx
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

Ao iniciar o fío principal e o fío de fondo, pódense conectar respectivamente `mtsI18nBind`, `btsI18nBind` e `eventDispatch` para completar a renderización e a obtención baixo demanda:

```js
globalThis.__webcEvent = eventDispatch
```

## Interfaces

### Primitivas de nodos e eventos

A entrada por defecto exporta un conxunto de primitivas cunha sinatura compatible coa do lado Web:

- Creación de nodos: `$new`, `$div`, `$b`, `$span`, `$a` (mapeado a `__CreateView` / `__CreateText` / `__CreateElement`), `$img` (`__CreateImage`), `$scroll` (`__CreateScrollView`) e `$root()`
- Actualización de nodos: `$txt(el, text)` (mantén internamente `__CreateText` e `__CreateRawText` mediante un `WeakMap` e combínaos nas actualizacións de microtarefas), `$cls`, `$attr`, `$style`, `$add`, `$ins`, `$rm`
- Mecanismo de eventos: `$on(el, evt, fn)` multiplexa `__AddEvent` mediante tokens e conxuntos de callbacks (mapea `click` a `tap`); `eventDispatch(token, evt_data)` retransmite desde a entrada global os callbacks xa rexistrados
- Compatibilidade con marcadores de posición: `$esc()` devolve unha función de desvinculación baleira, o que permite chamala incondicionalmente desde a lóxica de negocio

### Ciclo de vida e actualización da páxina

Importa desde `@webc.site/lynx/page.js`:

- `pageInit(page)`: rexistra o nodo raíz da páxina `PAGE` e o identificador `__GetElementUniqueID`
- `renderFlagSet(flag)`: indica se se está na fase de renderización síncrona do primeiro fotograma; durante esta fase non se engaden actualizacións adicionais á cola de microtarefas
- `flushSchedule()` / `flushNow()`: agrupa varias modificacións de primitivas do DOM mediante microtarefas e chama de maneira unificada a `__FlushElementTree`

### Ponte de paquetes de idioma de dobre fío

Importa desde `@webc.site/lynx/bridge.js` (os nomes das constantes `MSG_I18N_LOAD` e `MSG_I18N_DATA` defínense en `const.js`):

- `mtsI18nBind(onMessage, i18nApply)`: escoita `webc:i18n:data` no fío principal; ao recibir un paquete de idioma, escríbeo na caché do tempo de execución e activa a actualización da páxina
- `btsI18nBind(page, lang_map, fetchFn = globalThis.fetch)`: escoita `webc:i18n:load` no fío de fondo, solicita os paquetes JSON compactos correspondentes aos idiomas de `lang_map` e envíaos de volta ao fío principal

### clipWrite

Importa desde `@webc.site/lynx/clip.js`; escribe o contido do portapapeis no anfitrión mediante `globalThis.NativeModules?.bridge?.send('clipboard:write', text)`.

### scrollBind

Importa desde `@webc.site/lynx/scroll.js`:

- `scrollBind(root, view, _inner, bar, si, is_h = false)`: establece a dirección de desprazamento de `scroll-view` e oculta as barras de desprazamento do sistema; escoita os eventos `scroll` e `contentsizechanged` para sincronizar a posición e a opacidade do deslizador, e devolve `[sync, unmount]`.
