# NavMenu Menú de navegación superior responsivo

Na versión de escritorio, amósanse horizontalmente ligazóns de navegación independentes en forma de cápsulas de vidro (reutilizando `.BtnP` de `Btn`, coa mesma altura e textura ca `.BtnC` á dereita; o elemento activo `.A` indícase cunha sombra rebaixada). Cando o ancho da xanela é `<= 700px`, redúcense automaticamente a un botón de hamburguesa circular. Ao primeiro clic, carga baixo demanda a barra lateral `ui/Side` e tamén permite listas de ligazóns HTML `<a>` con renderizado estático e hidratación progresiva.

## Puntos clave de integración

Invoca `NavMenu(dom, pop_dom?, onPick?)` para montalo; devolve `[init, setActive, unmount]`. Usa `init(items, active?)` para configurar simultaneamente as ligazóns e a páxina activa; cada elemento só precisa `[label, href]`. A páxina activa pode ser a dirección dunha ligazón ou un índice a partir de 0; se se omite, mantense a selección anterior. Para cambiar unicamente a páxina activa, usa `setActive(key)`.

Tanto a navegación de escritorio como a barra lateral móbil comparten a función opcional `onPick(href, index, label)`, que non precisa devolver ningún valor. Se se pasa unha función de retorno, a aplicación xestiona o redireccionamento. Para a navegación estática, usa `navMenuHydrate` para asociar as ligazóns xa existentes; ao desmontar, chama á función de limpeza devolta.

## Uso

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// Renderizado no cliente
const [init, setActive, unmount] = NavMenu(nav_left, document.body)
init([
  ['Inicio', '/zh/'],
  ['Documentación', '/zh/doc/dev'],
  ['Componentes', '/zh/ui/']
], '/zh/')

// Hidratación progresiva de HTML estático con SSG (conserva as etiquetas `<a>` para renderizado directo e SEO)
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## Características

- Os `.NavList > .NavLink.BtnP` da versión de escritorio e os `.NavDrawer > .NavLink` da gaveta móbil comparten o mesmo estado.
- Na versión de escritorio, o estilo das ligazóns procede integramente de `.BtnP`, sen marcos adicionais; o bordo esquerdo alíñase co contido da páxina `.PageW`, polo que non se necesita compensación mediante marxe negativa.
- Admite tanto o renderizado directo con SSG como o renderizado no cliente web

## Parámetros e exportacións

- Exportación por defecto: `NavMenu(dom, pop_dom = null, onPick = null)`, que devolve `[init, setActive, unmount]`. `pop_dom` é o contedor onde se monta a barra lateral móbil; se se omite, úsase o nodo raíz do menú.
- `init(items, active = última selección)` establece a lista de ligazóns e o elemento activo. Cada elemento é `[label, href]`, e `active` pode ser a dirección dunha ligazón ou un índice a partir de 0.
- `setActive(indexOrHref)` actualiza o elemento activo e pecha a barra lateral móbil. `onPick(href, index, label)` actívase ao facer clic no escritorio ou na barra lateral; antes de chamala, xa se actualizou o elemento activo e se impediu o redireccionamento nativo.
- Exportación nomeada `navMenuHydrate(root, pop_dom = $root(), onPick = null)`: asume o control dun `.NavMenu` pre-renderizado; `pop_dom` é por defecto o nodo raíz da páxina. Devolve unha función de desmontaxe. Se faltan os botóns ou a lista, devolve unha función baleira.
