# Navegació de línia de temps en targetes de dates agrupades per any

Navegació de línia de temps per anys amb fixació superior per a llistes d'articles de blog i registres de versions; a l'escriptori es presenta amb targetes de vidre líquid sense ombra exterior i un marc de selecció `3px double`, i al mòbil (`<= 860px`) es replega automàticament en una barra lliscant horitzontal amb ajust i s'acompanya d'un calaix d'arxiu complet `Side`; admet renderització CSR i hidratació estàtica SSG.

## Exemple d'ús

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'Blog',
  [['2026', [['Llançament del motor', '12-06', '/blog/release', true, '2026-12-06']]]],
  document.body,
  (href) => {}
)

// Hidratació progressiva del DOM estàtic
const unHydrate = timelineHydrate(document.getElementById('BlogSide'), document.body)
```

## Paràmetres i exportacions

- Exportació per defecte `Timeline(dom, title, group_li, pop_dom, onPick, extraRender)`: retorna `{ setGroups, setActive, setTitle, unmount }`
- Exportació amb nom `timelineHydrate(root, pop_dom, onPick)`: centra la targeta destacada al mòbil i munta el calaix d'arxiu al botó desencadenant; retorna la funció de desmuntatge
