# Menú de navegación lateral esmerilado adherido ao teito

Panel de navegación superior e lateral de vidro líquido continuo (sen sombras externas), que mediante `var(--nav-top, 68px)` se recolle/mostra de forma coordinada coa barra de navegación superior, establecendo unha posición fluida e limitando a altura da área visible; incorpora unha liña divisoria para títulos, sangría multinivel (`.L3`) e unha barra indicadora azul á esquerda para o estado actual, ademais de compatibilidade co renderizado dinámico CSR e a hidratación progresiva SSG.

## Exemplo de uso

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { setItems, setActive, setTitle, unmount } = Menu(
  host,
  'Documentación',
  [
    ['Comezo rápido', '#start', true],
    ['Estrutura do índice', '#tree', false, 3]
  ],
  (href, idx) => {}
)

// Renderizado estático DOM con hidratación progresiva
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## Parámetros e exportacións

- Exportación por defecto `Menu(dom, title, item_li, onPick)`: os elementos son `[label, href, active, level]`; devolve `{ setItems, setActive, setTitle, unmount }`
- Exportación nomeada `menuHydrate(root, onPick)`: asume directamente o nodo `.Menu` prerenderizado e devolve `[setActive, unmount]`
