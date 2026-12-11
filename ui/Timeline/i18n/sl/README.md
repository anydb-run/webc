# Navigacijska časovna os z letniki za kartice datumov

Stalno pritrjena časovna os z letniki za sezname blogovskih člankov in dnevnike različic. Na namizju se prikazuje kot kartice iz tekočega stekla brez senčevja, z izbranim okvirjem `3px double`; na mobilnih napravah (`<= 860px`) se samodejno zloži v vodoravno pritrjeno drsno tirnico in dopolni s predalnikom za celotno arhiviranje `Side`. Podpira CSR upodabljanje in statično hidracijo SSG.

## Primer uporabe

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'Blog',
  [['2026', [['Izdaja pogonskega sistema', '12-06', '/blog/release', true, '2026-12-06']]]],
  document.body,
  (href) => {}
)

// Postopna hidracija statičnega DOM-a
const unHydrate = timelineHydrate(document.getElementById('BlogSide'), document.body)
```

## Parametri in izvozi

- Privzeti izvoz `Timeline(dom, title, group_li, pop_dom, onPick, extraRender)` vrača `{ setGroups, setActive, setTitle, unmount }`
- Imenovani izvoz `timelineHydrate(root, pop_dom, onPick)` osredišči poudarjeno kartico na mobilnih napravah in priključi predalnik za arhiviranje sprožilnemu gumbu; vrača funkcijo za odstranitev.
