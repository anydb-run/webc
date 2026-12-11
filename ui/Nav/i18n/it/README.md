# Barra di navigazione flottante, fissa in alto, trasparente

Barra di navigazione trasparente e senza bordi con slot su entrambi i lati, che condivide i token di layout `Lg` `--w-max` e `--pad-x` per allinearsi orizzontalmente al contenuto sottostante. Si nasconde automaticamente quando il contenitore scorre verso il basso e riappare in sovraimpressione quando scorre verso l'alto; esporta inoltre `[onNav, navEmit]`, basati su `rx.hook(true)`, per coordinare l'intera pagina con stati esterni come `--nav-top`.

## Esempio di utilizzo

```js
import Nav, { navBind, navEmit, onNav } from './ui/Nav/_.js'

const [left, right, unmount] = Nav(scroll_inner, scroll_view)
navBind(header_el, window, navEmit)
const un_sync = onNav((hide) => document.documentElement.classList.toggle('NavHide', hide))
```

## Parametri ed esportazioni

- Esportazione predefinita `Nav(dom, scroll_view, onState)`: monta gli slot sinistro e destro e il listener che ne gestisce la visibilità durante lo scorrimento, restituendo `[left, right, unmount]`
- Esportazioni nominate `navBind(root, scroll_view, onState)`, `onNav(fn)` e `navEmit(hide, floated)`: associano un nodo di navigazione esistente e condividono le notifiche relative al suo stato di visibilità
