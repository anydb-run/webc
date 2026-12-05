# @webc.site/lynx

Embolcall de la PAPI d'Elements de nivell baix de [Lynx](https://lynxjs.org/) sense React i biblioteca de pont multilingüe de doble fil.

Ofereix primitives de node amb la mateixa signatura que [@webc.site/web](https://www.npmjs.com/package/@webc.site/web), de manera que el mateix codi de components es pot compilar directament a `main.lynx.bundle` sense necessitat de la capa d'execució del framework.

## Ús

Demostració provinent de [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/lynx/examples/basic.js):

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

// Munta la vista del comptador multiplataforma al node arrel de la pàgina de Lynx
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

En iniciar-se, el fil principal i el fil de fons poden connectar respectivament `mtsI18nBind`, `btsI18nBind` i `eventDispatch` per completar el renderitzat i la càrrega sota demanda:

```js
globalThis.__webcEvent = eventDispatch
```

## Interfície

### Primitives de nodes i esdeveniments

L'entrada per defecte exporta el conjunt de primitives amb la mateixa signatura que el costat web:

- Creació de nodes: `$new`, `$div`, `$b`, `$span`, `$a` (mapejats a `__CreateView` / `__CreateText` / `__CreateElement`), `$img` (`__CreateImage`), `$scroll` (`__CreateScrollView`) i `$root()`
- Actualització de nodes: `$txt(el, text)` (internament manté `__CreateText` i `__CreateRawText` mitjançant un `WeakMap` i ho fusiona amb l'actualització de microtasques), `$cls`, `$attr`, `$style`, `$add`, `$ins`, `$rm`
- Mecanisme d'esdeveniments: `$on(el, evt, fn)` multiplexa `__AddEvent` basant-se en tokens i conjunts de callbacks (mapejant `click` a `tap`); `eventDispatch(token, evt_data)` reenvia des de l'entrada global i dispara els callbacks registrats
- Compatibilitat de farciment: `$esc()` retorna una funció de desvinculació sense operació, per facilitar que la lògica de negoci la cridi sense condicions

### Cicle de vida de la pàgina i actualització

Importat des de `@webc.site/lynx/page.js`:

- `pageInit(page)`: registra el node arrel de la pàgina `PAGE` i l'identificador `__GetElementUniqueID`
- `renderFlagSet(flag)`: marca si es troba en la fase de renderitzat síncron del primer fotograma, durant la qual no s'encuen més actualitzacions de microtasques
- `flushSchedule()` / `flushNow()`: fusiona múltiples canvis de primitives del DOM mitjançant microtasques i crida unificadament `__FlushElementTree`

### Pont de paquets d'idioma de doble fil

Importat des de `@webc.site/lynx/bridge.js` (els noms de les constants `MSG_I18N_LOAD` i `MSG_I18N_DATA` es defineixen a `const.js`):

- `mtsI18nBind(onMessage, i18nApply)`: escolta `webc:i18n:data` al fil principal; en rebre el paquet d'idioma, l'escriu a la memòria cau d'execució i dispara l'actualització de la pàgina
- `btsI18nBind(page, lang_map, fetchFn = globalThis.fetch)`: escolta `webc:i18n:load` al fil de fons, sol·licita el paquet JSON compacte de l'idioma corresponent segons `lang_map` i el retorna al fil principal

### clipWrite

Importat des de `@webc.site/lynx/clip.js`; escriu el contingut del porta-retalls a l'amfitrió mitjançant `globalThis.NativeModules?.bridge?.send('clipboard:write', text)`.

### scrollBind

Importat des de `@webc.site/lynx/scroll.js`:

- `scrollBind(root, view, _inner, bar, si, is_h = false)`: estableix la direcció de desplaçament de `scroll-view` i amaga la barra de desplaçament del sistema, escolta els esdeveniments `scroll` i `contentsizechanged` per sincronitzar la posició i l'opacitat del control lliscant, i retorna `[sync, unmount]`.
