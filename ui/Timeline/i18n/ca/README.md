# Navegació de línia de temps en targetes de dates agrupades per any

Llista de targetes de data agrupades per any, destinada a llistats d'articles de blog i registres de versions. En escriptori es mostra com una barra lateral fixa (sticky), i en pantalles estretes (`<= 860px`) es redueix a una llista normal de l'amplada de la pàgina. Admet renderització per CSR i hidratació estàtica per SSG.

## Exemple d'ús

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'Blog',
  [['2026', [['Llançament del motor', '12-06', '/blog/release', true, '2026-12-06']]]],
  (href) => {}
)

// Hidratació progressiva del DOM estàtic (muntatge del filtratge desplegable d'etiquetes)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## Paràmetres i exportacions

- Exportació per defecte `Timeline(dom, title, group_li, onPick, extraRender)`: retorna `{ setGroups, setActive, setTitle, unmount }`
- Exportació anomenada `timelineHydrate(root)`: hidrata el desplegable `.TagFilter` generat directament per SSR cap a `ui/TagFilter`, amaga les targetes que no coincideixen segons el `data-tag` de cada targeta i els anys buits, i retorna una funció de desmuntatge
