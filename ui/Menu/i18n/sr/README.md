# Viseći matirani bočni navigacioni meni

Глатко пригушени панел за горњу и бочну навигацију од течног стакла (без спољне сенке), који се глатко повлачи/појављује заједно са горњом траком навигације преко `var(--nav-top, 68px)`, прецизно се позиционира и ограничава висину видљивог подручја; уграђене су линије за раздвајање наслова, вишеструко увлачење (`.L3`) и плава лева ознака тренутног стања, уз подршку за динамичко рендеровање путем CSR-а и прогресивну хидратацију путем SSG-а.

## Primer upotrebe

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { setItems, setActive, setTitle, unmount } = Menu(
  host,
  'Dokumentacija',
  [
    ['Brzi početak', '#start', true],
    ['Struktura sadržaja', '#tree', false, 3]
  ],
  (href, idx) => {}
)

// Postepeno hidratizovano statičko renderovanje DOM-a
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## Parametri i izvozi

- Podrazumevani izvoz `Menu(dom, title, item_li, onPick)`: stavke su oblika `[label, href, active, level]`, a vraća se `{ setItems, setActive, setTitle, unmount }`
- Imenovani izvoz `menuHydrate(root, onPick)`: direktno preuzima unapred renderovani `.Menu` čvor i vraća `[setActive, unmount]`
