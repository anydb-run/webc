# @webc.site/web

Libreria di primitive minimali per la manipolazione nativa del DOM nel browser, senza overhead di virtual DOM né di parsing dei template a runtime.

Tutte le interfacce, in modalità di build [Lynx](https://lynxjs.org/), possono essere mappate automaticamente da [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild) alle primitive di nodo equivalenti di [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx).

## Utilizzo

La demo è disponibile in [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/web/examples/basic.js):

```js
import { $add, $attr, $b, $cls, $div, $on, $style, $txt } from '@webc.site/web'
import { clipWrite } from '@webc.site/web/clip.js'

const TEXT = 'https://webc.site'

// Monta una barra di stato con azione di copia al clic e restituisce la funzione di smontaggio
const mount = (dom) => {
  const root = $div('Copy'),
    btn = $b('Btn'),
    status = $div('Status')

  $txt(btn, 'Copy URL')
  $txt(status, 'Idle')
  $attr(btn, 'role', 'button')
  $style(root, { display: 'flex', gap: '8px' })
  $add(root, btn, status)
  $add(dom, root)

  const unTap = $on(btn, 'tap', async () => {
    await clipWrite(TEXT)
    $cls(root, 'Copy Done')
    $txt(status, 'Copied')
  })

  return () => {
    unTap()
    root.parentNode?.removeChild(root)
  }
}

export default mount
```

## Interfacce

### Creazione dei nodi

Le seguenti funzioni creano gli elementi corrispondenti ai tag e, quando viene passato un `cls` non vuoto, impostano `className`:

- `$new(tag, cls)`: crea un elemento con un nome di tag qualsiasi
- `$div(cls)`, `$b(cls)`, `$span(cls)`, `$a(cls)`, `$img(cls)`: creano nodi semantici comuni
- `$scroll(cls)`: crea un elemento contenitore scorrevole
- `$root()`: restituisce `document.body`

### Operazioni sui nodi

- `$txt(el, text)`: imposta `textContent`; quando vengono passati `null` o `undefined`, imposta una stringa vuota
- `$cls(el, cls)`: sovrascrive l'attributo `className` dell'elemento
- `$attr(el, key, val)`: imposta il valore dell'attributo; quando `val` è `true`, imposta un attributo vuoto; quando è `false`, `null` o `undefined`, rimuove l'attributo
- `$style(el, style_obj)`: supporta una stringa di stile inline oppure un oggetto di stile da unire direttamente
- `$add(parent, ...child_li)`: aggiunge in blocco più nodi figli alla fine
- `$ins(parent, child, ref)`: inserisce un nodo figlio prima del nodo `ref` (se `ref` è omesso, lo aggiunge alla fine)
- `$rm(parent, child)`: rimuove il nodo figlio specificato dal nodo padre

### Ascolto degli eventi

- `$on(el, evt, fn)`: associa un listener di eventi e restituisce la funzione per rimuoverlo; per garantire coerenza multipiattaforma, il nome dell'evento `tap` viene mappato automaticamente su `click` nel browser
- `$esc(fn)`: ascolta il tasto `Escape` sull'evento `keyup` in `document.body`; se il focus è attualmente su un `INPUT` o `TEXTAREA`, rimuove prima il focus, altrimenti attiva `fn()`; restituisce la funzione per rimuovere il listener

### css e cssLoad

Importare da `@webc.site/web/css.js` per consentire ai componenti pacchettizzati separatamente e importati tramite URL online di montare automaticamente gli stili deduplicati:

- `css(txt, root = document)`: deduplica per contenuto testuale all'interno di `root`; inietta preferibilmente tramite `CSSStyleSheet` e `adoptedStyleSheets` e, se non supportato, ripiega sulla scrittura in un nodo `<style>`
- `cssLoad(url, doc = document)`: deduplica in base all'URL normalizzato e aggiunge un `<link rel="stylesheet">` a `document.head`

### clipWrite

Importare da `@webc.site/web/clip.js` per chiamare `navigator.clipboard.writeText(text)` del browser e scrivere il testo.

### scrollBind

Importare da `@webc.site/web/scroll.js`:

- `scrollBind(root, view, inner, bar, si, is_h = false)`: associa a `view` e `inner` la barra di scorrimento virtuale `bar` / il cursore `si` da trascinare al passaggio del mouse, sincronizza automaticamente le dimensioni tramite `ResizeObserver` e microtask e restituisce una tupla di controllo `[sync, unmount]`.
