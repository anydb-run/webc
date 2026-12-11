# Timeline navigation ng mga date card na nakagroup ayon sa taon

Sticky na taon-timeline navigation para sa listahan ng blog post at version log. Sa desktop, ipinapakita bilang mga liquid-glass card na walang outer shadow at may `3px double` selection border. Sa mobile (`<= 860px`), awtomatikong nagiging horizontal na sticky sliding rail na kasama ang `Side` full-archive drawer. Sinusuportahan ang CSR rendering at SSG static hydration.

## Halimbawa ng paggamit

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'Blog',
  [['2026', [['Paglabas ng engine', '12-06', '/blog/release', true, '2026-12-06']]]],
  document.body,
  (href) => {}
)

// Progresibong hydration ng static DOM
const unHydrate = timelineHydrate(document.getElementById('BlogSide'), document.body)
```

## Mga parameter at export

- Default export `Timeline(dom, title, group_li, pop_dom, onPick, extraRender)`: nagbabalik ng `{ setGroups, setActive, setTitle, unmount }`
- Named export `timelineHydrate(root, pop_dom, onPick)`: nag-center ng naka-highlight na card sa mobile at nag-i-mount ng archive drawer sa trigger button; nagbabalik ng unmount function
