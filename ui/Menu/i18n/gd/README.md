# Menù seòlaidh taobhach frosted air mullach

Pannal seòlaidh mullach is taobh de ghlaodh leaghaidh gun chrìoch (gun sgàil a-muigh), a’ cleachdadh `var(--nav-top, 68px)` gus gluasad rèidh agus suidheachadh a cho-òrdanachadh nuair a thèid an bàr-seòlaidh àrd a chur dheth no a nochdadh, agus gus àirde na h-earrann fhaicsinneach a chuingealachadh; tha loidhne-sgaraidh chinn-uidhe, dùnadh ioma-ìre (`L3`) agus bàraichean comharrachaidh gorma air an taobh chlì airson an staid làithreach air an togail a-steach, agus tha e a’ toirt taic do thearbhachd dinimigeach CSR agus uisgeachadh mean-fhàsach SSG.

## Eisimpleir cleachdaidh

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { setItems, setActive, setTitle, unmount } = Menu(
  host,
  'Diosan',
  [
    ['Tòiseachadh luath', '#start', true],
    ['Structar an clàir-innse', '#tree', false, 3]
  ],
  (href, idx) => {}
)

// DOM stèidhichte air a thaisbeanadh le uisgeachadh mean-fhàsach
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## Paramadairean agus às-tharraingean

- Às-tharraing àbhaisteach `Menu(dom, title, item_li, onPick)`: tha gach nì a' ciallachadh `[label, href, active, level]`, agus a' tilleadh `{ setItems, setActive, setTitle, unmount }`
- Às-tharraing ainmichte `menuHydrate(root, onPick)`: a' gabhail os làimh gu dìreach nód `.Menu` air a thaisbeanadh ro-làimh, agus a' tilleadh `[setActive, unmount]`
