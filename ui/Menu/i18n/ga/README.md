# Menú nascleanúna taobh ghloine mhatailte uachtair

Painéal nascleanúna uachtair agus taobhach gloine leachta gan uaimh (gan scáth seachtrach), a dhíreoidh agus a chuirfidh i bhfeidhm go réidh trí `var(--nav-top, 68px)` agus a chuirfidh teorainn le hard an raoin infheicthe de réir gur gearrthaí nó gur taispeántar an barra nascleanúna uachtair; tá líne scoilte teidil, iontráil illeibhéal (`.L3`) agus barra comharthaíochta gorm ar chlé don staid reatha ionsuite ann, agus tacaíonn sé le hionchur dinimiciúil CSR agus le hiontógáil chéimnitheach SSG.

## Sampla úsáide

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { setItems, setActive, setTitle, unmount } = Menu(
  host,
  'Doiciméadú',
  [
    ['Tús tapa', '#start', true],
    ['Struchtúr an chinnse', '#tree', false, 3]
  ],
  (href, idx) => {}
)

// Ionramáil statach le hionúin chéimnitheach DOM
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## Paraiméadair agus aschur

- Aschur réamhshocraithe `Menu(dom, title, item_li, onPick)`: tagraíonn `item_li` do `[label, href, active, level]`; tugann sé ar ais `{ setItems, setActive, setTitle, unmount }`
- Aschur ainmnithe `menuHydrate(root, onPick)`: ghlacann sé go díreach le nod `.Menu` réamhionramálaithe; tugann sé ar ais `[setActive, unmount]`
