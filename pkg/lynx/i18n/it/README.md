# @webc.site/lynx

Libreria di bridge multilingua a doppio thread e wrapper a basso livello della PAPI degli Elementi per [Lynx](https://lynxjs.org/), senza React.

Fornisce primitive di nodo con firme coerenti con quelle di [@webc.site/web](https://www.npmjs.com/package/@webc.site/web), consentendo alla stessa porzione di codice componente di essere compilata direttamente in `main.lynx.bundle` senza un layer di runtime del framework.

## Uso

Esempio tratto da [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/lynx/examples/basic.js):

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

// Montaggio della vista contatore cross-platform sulla radice della pagina Lynx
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

All'avvio dei thread principale e di sfondo è possibile collegare rispettivamente `mtsI18nBind`, `btsI18nBind` e `eventDispatch` per completare il rendering e il recupero on-demand:

```js
globalThis.__webcEvent = eventDispatch
```

## Interfaccia

### Primitive di nodo ed eventi

L'entry point di default esporta un insieme di primitive con firme coerenti con la versione Web:

- Creazione di nodi: `$new`, `$div`, `$b`, `$span`, `$a` (mappate a `__CreateView` / `__CreateText` / `__CreateElement`), `$img` (`__CreateImage`), `$scroll` (`__CreateScrollView`) e `$root()`
- Aggiornamento di nodi: `$txt(el, text)` (internamente mantiene `__CreateText` e `__CreateRawText` tramite `WeakMap` e li aggrega in un aggiornamento su microtask), `$cls`, `$attr`, `$style`, `$add`, `$ins`, `$rm`
- Meccanismo degli eventi: `$on(el, evt, fn)` multiplexa `__AddEvent` su base di token e insieme di callback (mappando `click` in `tap`); `eventDispatch(token, evt_data)` inoltra dal punto di ingresso globale per attivare i callback registrati
- Compatibilità placeholder: `$esc()` restituisce una funzione di unbind no-op, per consentire alle chiamate di business di essere eseguite in modo incondizionato

### Ciclo di vita e aggiornamento della pagina

Importato da `@webc.site/lynx/page.js`:

- `pageInit(page)`: registra il nodo radice della pagina `PAGE` e l'identificatore `__GetElementUniqueID`
- `renderFlagSet(flag)`: segna se si trova nella fase di rendering sincrono del primo frame, durante la quale non si mettono in coda aggiuntivi aggiornamenti su microtask
- `flushSchedule()` / `flushNow()`: aggrega su microtask le modifiche multiple alle primitive DOM e chiama in modo unificato `__FlushElementTree`

### Bridge dei pacchetti linguistici a doppio thread

Importato da `@webc.site/lynx/bridge.js` (i nomi delle costanti `MSG_I18N_LOAD` e `MSG_I18N_DATA` sono definiti in `const.js`):

- `mtsI18nBind(onMessage, i18nApply)`: ascolta `webc:i18n:data` sul thread principale; ricevuto il pacchetto linguistico, lo scrive nella cache di runtime e innesca un aggiornamento della pagina
- `btsI18nBind(page, lang_map, fetchFn = globalThis.fetch)`: ascolta `webc:i18n:load` sul thread di sfondo; in base a `lang_map` richiede il pacchetto JSON compatto della lingua corrispondente e lo restituisce al thread principale

### clipWrite

Importato da `@webc.site/lynx/clip.js`, scrive il contenuto della clipboard sull'host tramite `globalThis.NativeModules?.bridge?.send('clipboard:write', text)`.

### scrollBind

Importato da `@webc.site/lynx/scroll.js`:

- `scrollBind(root, view, _inner, bar, si, is_h = false)`: imposta la direzione di scorrimento di `scroll-view` e nasconde la barra di scorrimento di sistema; ascolta gli eventi `scroll` e `contentsizechanged` per sincronizzare la posizione e l'opacità del cursore; restituisce `[sync, unmount]`.
