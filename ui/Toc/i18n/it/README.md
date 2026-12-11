# Navigazione tramite indice dell'articolo

Componente a indice fluttuante laterale basato sulla combinazione di `Menu` e `scrollSpy`, in grado di scansionare automaticamente i titoli con `id` dal contenitore dell'articolo, sincronizzare l'evidenziazione durante lo scorrimento e idratare direttamente l'indice statico in SSG.

## Esempio di utilizzo

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'

// Rendering automatico tramite scansione in CSR
const [setSource, setTitle, unmount] = Toc(aside, 'Indice', article_el)

// Idratazione statica in SSG
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Parametri ed esportazioni

- L'esportazione predefinita `Toc(dom, title, src, scroll_view = window, offset = 110)` accetta come `src` un elemento contenitore o un array `[[label, id, level], ...]` e restituisce `[setSource, setTitle, unmount]`.
- L'esportazione nominata `tocHydrate(root, scroll_view = window, offset = 110)` gestisce i nodi `.Menu.Toc` renderizzati staticamente, vi associa l'evidenziazione tramite scorrimento e restituisce la funzione di dismontaggio.
