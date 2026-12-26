# Navegació de línia de temps en targetes de dates agrupades per any

Llista de targetes de data agrupades per any, destinada a llistats d'articles de blog i registres de versions. En escriptori es mostra com una barra lateral fixa (sticky), i en pantalles estretes (`<= 860px`) es redueix a una llista normal de l'amplada de la pàgina. Admet renderització per CSR i hidratació estàtica per SSG.

## Punts clau d'integració

La línia temporal utilitza una llista de grups com a font de dades. Després de rebre `onPick(href, name)`, l'aplicació gestiona el desplaçament. `init(title, group_li)` actualitza sincronitzadament el títol, els grups per any i el recompte total. `setActive(indexOrHref)` actualitza individualment l'element actiu. Per a pàgines estàtiques, només cal cridar `timelineHydrate(root)` per assumir el control del filtratge per etiquetes.

## Exemple d'ús

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const [init, setActive, unmount] = Timeline(host, navigate)
init('Blog', [
  ['2026', [['Llançament del motor', '12-06', '/blog/release', true, '2026-12-06']]]
])

// Hidratació progressiva del DOM estàtic (muntatge del filtratge desplegable d'etiquetes)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## Paràmetres i exportacions

- `Timeline(dom, onPick = null, extraRender = null)` retorna `[init, setActive, unmount]`.
- `init(title, group_li)` actualitza el títol, els grups i el recompte. Cada grup té la forma `[any, llista d'articles]`, i cada article, `[títol, data, enllaç, si està seleccionat, data ISO]`. Per defecte, l'enllaç és una cadena buida, l'estat seleccionat és fals i, si s'omet la data ISO, s'utilitza el text de data mostrat.
- `setActive(indexOrHref)` actualitza l'element actiu mitjançant un índex que comença a zero o l'adreça de l'enllaç. Si es passa `onPick(href, name)`, en fer clic a una targeta es bloqueja el desplaçament natiu i es crida el callback; un cop completat, l'aplicació decideix si navega.
- `extraRender(act)` rep el node de l'àrea d'operacions durant el primer muntatge; hi es poden afegir botons o components i retornar una funció de neteja.
- Exportació anomenada `timelineHydrate(root)`: hidrata el desplegable `.TagFilter` generat directament per SSR com a `ui/TagFilter`, amaga les targetes que no coincideixen i els anys buits segons el `data-tag` de cada targeta, i retorna una funció de desmuntatge.
