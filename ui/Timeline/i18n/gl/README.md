# Navegación de liña temporal con tarxetas de data por grupos anuais

Lista de tarxetas de data agrupadas por ano, orientada a listaxes de artigos de blogue e rexistros de versións; en escritorio móstrase como barra lateral fixa, mentres que en pantallas estreitas (`<= 860px`) regrida a unha lista normal coa anchura da páxina. Admite renderizado CSR e hidratación estática SSG.

## Puntos clave de integración

A liña temporal toma como fonte de datos unha lista de grupos. Tras chamar a `onPick(href, name)`, a aplicación encárgase da navegación. `init(title, group_li)` actualiza de forma sincronizada o título, os grupos por ano e o total. `setActive(indexOrHref)` actualiza por separado o elemento activo. Nunha páxina estática, só cómpre chamar a `timelineHydrate(root)` para que se faga cargo do filtrado por etiquetas.

## Exemplo de uso

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const [init, setActive, unmount] = Timeline(host, navigate)
init('Blog', [
  ['2026', [['Lanzamento do motor', '12-06', '/blog/release', true, '2026-12-06']]]
])

// Hidratación progresiva do DOM estático (filtro desplegable de etiquetas de montaxe)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## Parámetros e exportacións

- `Timeline(dom, onPick = null, extraRender = null)` devolve `[init, setActive, unmount]`.
- `init(title, group_li)` actualiza o título, os grupos e a cantidade. Cada grupo é `[ano, lista de artigos]` e cada artigo é `[título, data, ligazón, estado seleccionado, data ISO]`. A ligazón é por defecto unha cadea baleira, o estado seleccionado é `false` por defecto e, se se omite a data ISO, utilízase o texto da data visible.
- `setActive(indexOrHref)` actualiza o elemento activo segundo un índice (comezando en cero) ou unha dirección de ligazón. Se se pasa `onPick(href, name)`, ao facer clic nunha tarxeta impídese a navegación nativa e invócase a función de retorno; unha vez completada esta, a aplicación decide a navegación.
- `extraRender(act)` recibe o nodo da zona de acción durante a primeira montaxe; permite engadir botóns ou compoñentes e devolver unha función de limpeza.
- Exportación nomeada `timelineHydrate(root)`: hidrata o menú despregable `.TagFilter` xerado directamente por SSR en `ui/TagFilter`, oculta as tarxetas que non coincidan e os anos baleiros segundo o atributo `data-tag` das tarxetas, e devolve unha función de desmontaxe.
