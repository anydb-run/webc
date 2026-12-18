# Navigacija vremenskom linijom s karticama datuma grupiranih po godinama

Popis kartica s datumima grupiranih po godinama, namijenjen popisu blog članaka i evidenciji verzija; na stolnim uređajima prikazuje se kao fiksna bočna traka, a na uskim zaslonima (`<= 860px`) prelazi u običan popis širine stranice. Podržava CSR renderiranje i statičku hidratizaciju SSG-om.

## Primjer uporabe

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'Blog',
  [['2026', [['Izdanje mehanizma', '12-06', '/blog/release', true, '2026-12-06']]]],
  (href) => {}
)

// Postupna hidratizacija statičkog DOM-a (montaža ispadajućeg filtra oznaka)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## Parametri i izvozi

- Zadani izvoz `Timeline(dom, title, group_li, onPick, extraRender)`: vraća `{ setGroups, setActive, setTitle, unmount }`
- Imenovan izvoz `timelineHydrate(root)`: hidratizira SSR-om izravno izvedeni ispadajući filtar `.TagFilter` u `ui/TagFilter`, skriva kartice koje ne odgovaraju oznaci te prazne godine prema atributu `data-tag` kartice, vraća funkciju za odmontiranje
