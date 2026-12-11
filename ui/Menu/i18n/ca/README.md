# Menú de navegació lateral amb vidre esmerilat fixat a la part superior

Panell de navegació superior i lateral de vidre líquid sense costures (sense ombres externes), que es retrau i es mostra de manera fluida juntament amb la barra de navegació superior mitjançant `var(--nav-top, 68px)`, ajustant-ne la posició i limitant l’altura de la zona visible; incorpora una línia divisòria per als títols, sangries multinivell (`.L3`) i una barra indicadora blava a l’esquerra per a l’estat actiu; admet la renderització dinàmica CSR i l’hidratació progressiva SSG.

## Exemple d'ús

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { setItems, setActive, setTitle, unmount } = Menu(
  host,
  'Documentació',
  [
    ['Primeres passes', '#start', true],
    ['Estructura del catàleg', '#tree', false, 3]
  ],
  (href, idx) => {}
)

// Renderització estàtica amb idratació progressiva del DOM
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## Paràmetres i exportacions

- L'exportació per defecte és `Menu(dom, title, item_li, onPick)`: cada element és `[label, href, active, level]` i retorna `{ setItems, setActive, setTitle, unmount }`
- Exportació anomenada `menuHydrate(root, onPick)`: pren directament el control del node `.Menu` prerenderitzat i retorna `[setActive, unmount]`
