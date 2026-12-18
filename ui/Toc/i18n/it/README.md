# Navigazione tramite indice dell'articolo

Componente a indice fluttuante laterale basato sulla combinazione di `Menu` e `scrollSpy`, in grado di scansionare automaticamente i titoli con `id` dal contenitore dell'articolo, sincronizzare l'evidenziazione durante lo scorrimento e idratare direttamente l'indice statico in SSG.

## Esempio di utilizzo

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// Rendering automatico tramite scansione in CSR
const [setSource, setTitle, unmount] = Toc(aside, 'Indice', spyScan(article_el))

// Idratazione statica in SSG
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Parametri ed esportazioni

- Esportazione predefinita di `Toc(dom, title, src, scroll_view = window, offset = 110)`: `src` è fissato come array `[[id, label, level, el?], ...]`, coerente con l'output di `spyScan`, e restituisce `[setSource, setTitle, unmount]`; se è necessario eseguire la scansione da un contenitore, chiamare prima `spyScan(container)`
- L'esportazione nominata `tocHydrate(root, scroll_view = window, offset = 110)` gestisce i nodi `.Menu.Toc` renderizzati staticamente, vi associa l'evidenziazione tramite scorrimento e restituisce la funzione di dismontaggio.
