# Menú de navegación lateral esmerilado adherido ao teito

Panel de navegación superior e lateral de vidro líquido continuo (sen sombras externas), que mediante `var(--nav-top, 68px)` se recolle/mostra de forma coordinada coa barra de navegación superior, establecendo unha posición fluida e limitando a altura da área visible; incorpora unha liña divisoria para títulos, sangría multinivel (`.L3`) e unha barra indicadora azul á esquerda para o estado actual, ademais de compatibilidade co renderizado dinámico CSR e a hidratación progresiva SSG.

## Puntos clave de integración

Bastará pasar unha lista `[label, href, active, level]` para conservar o comportamento nativo das ligazóns. Se se precisa navegación interna, pásase `onPick(href, index, label)`; o elemento seleccionado actualízase primeiro. Un menú estático existente pode vincularse directamente con `menuHydrate`. Ao desmontar, chámase á función de limpeza correspondente.

## Exemplo de uso

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { init, setActive, unmount } = Menu(host, navigate)
init('Documentación', [
  ['Comezo rápido', '#start', true],
  ['Estrutura do índice', '#tree', false, 3]
])

// Renderizado estático DOM con hidratación progresiva
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## Parámetros e exportacións

- `Menu(dom, onPick = null, cls = '')` monta a barra lateral e devolve `{ root, init, setActive, unmount }`. `cls` engádese á clase do nodo raíz.
- `init(title, item_li)` actualiza de forma sincronizada o título e a lista de ligazóns. Cada elemento é `[label, href, active?, level?]`; cando `level` é maior que 2, empréganse clases de indentación como `.L3`. Se se omite, trátase como un elemento de primeiro nivel. Se o título é unha cadea baleira, ocúltase a cabeceira.
- `setActive(indexOrHref)` actualiza o elemento actual segundo o índice (comezando por cero) ou a dirección da ligazón e despraza ata deixalo visible.
- Despois de pasar `onPick(href, index, label)`, antes de facer clic nunha ligazón actualízase o elemento actual, impídese a navegación nativa e invócase a función de retroalimentación; unha vez que esta remate, a aplicación decide a navegación.
- Exportación nomeada `menuHydrate(root, onPick = null)`: asume directamente o nodo `.Menu` pre-renderizado e devolve `[setActive, unmount]`. Se ao nodo lle falta `.MenuList`, devolve funcións baleiras.
