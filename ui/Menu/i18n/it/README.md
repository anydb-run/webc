# Menu di navigazione laterale a soffitto con pannello smerigliato

Pannello di navigazione a soffitto e laterale in vetro liquido senza ombre esterne, che si contrae e si espande in modo fluido insieme alla barra di navigazione superiore tramite `var(--nav-top, 68px)`, garantendo un posizionamento coordinato e limitando l’altezza dell’area visibile. Include una linea di separazione per i titoli, rientri multilivello (`.L3`) e una barra indicatrice blu a sinistra per lo stato corrente; supporta il rendering dinamico CSR e l’idratazione progressiva SSG.

## Esempio di utilizzo

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { setItems, setActive, setTitle, unmount } = Menu(
  host,
  'Documentazione',
  [
    ['Guida rapida', '#start', true],
    ['Struttura del catalogo', '#tree', false, 3]
  ],
  (href, idx) => {}
)

// DOM renderizzato staticamente con idratazione progressiva
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## Parametri ed esportazioni

- Esportazione predefinita `Menu(dom, title, item_li, onPick)`: le voci sono definite come `[label, href, active, level]`; restituisce `{ setItems, setActive, setTitle, unmount }`
- Esportazione nominata `menuHydrate(root, onPick)`: gestisce direttamente il nodo `.Menu` prerenderizzato; restituisce `[setActive, unmount]`
