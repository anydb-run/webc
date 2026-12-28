# Menù seòlaidh taobhach frosted air mullach

Pannal seòlaidh mullach is taobh de ghlaodh leaghaidh gun chrìoch (gun sgàil a-muigh), a’ cleachdadh `var(--nav-top, 68px)` gus gluasad rèidh agus suidheachadh a cho-òrdanachadh nuair a thèid an bàr-seòlaidh àrd a chur dheth no a nochdadh, agus gus àirde na h-earrann fhaicsinneach a chuingealachadh; tha loidhne-sgaraidh chinn-uidhe, dùnadh ioma-ìre (`L3`) agus bàraichean comharrachaidh gorma air an taobh chlì airson an staid làithreach air an togail a-steach, agus tha e a’ toirt taic do thearbhachd dinimigeach CSR agus uisgeachadh mean-fhàsach SSG.

## Prìomh phuingean ceangail

Thoir a-steach liosta `[label, href, active, level]` gus giùlan tùsail a' cheangail a chumail. Ma tha rathad-inntrigidh taobh a-staigh an làraich a dhìth, thoir a-steach `onPick(href, index, label)`; thèid an roghainn a thaghadh ùrachadh an toiseach. Faodar `menuHydrate` a chleachdadh gu dìreach gus ceangal ri meun stèidhichte. Nuair a thèid a thoirt air falbh, gairm an gnìomh glanaidh iomchaidh.

## Eisimpleir cleachdaidh

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { init, setActive, unmount } = Menu(host, navigate)
init('Sgrìobhainnean', [
  ['Tòiseachadh luath', '#start', true],
  ['Structar an clàir-innse', '#tree', false, 3]
])

// DOM stèidhichte air a thaisbeanadh le uisgeachadh mean-fhàsach
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## Paramadairean agus às-tharraingean

- `Menu(dom, onPick = null, cls = '')` ceanglaicheas an taobh-bhàr agus tilleas `{ root, init, setActive, unmount }`. Thèid `cls` a chur ri ainm clasa a' phrìomh nòd.
- `init(title, item_li)` ùraicheas an tiotal agus an liosta cheanglaichean aig an aon àm. Tha gach nì na `[label, href, active?, level?]`; ma tha `level` nas motha na 2, cleachdar clasan inbheachaidh leithid `.L3`. Ma thèid a fhàgail às, thèid a làimhseachadh mar nì ìre a h-aon. Ma tha an tiotal na shreath fhalamh, falbhaidh an stiall-thiotal.
- `setActive(indexOrHref)` ùraicheas an nì làithreach a rèir an innseachaidh a thòisicheas aig neoni no seòladh a' cheangail, agus gluaisidh e gus am bi e ri fhaicinn.
- Ma thèid `onPick(href, index, label)` a thoirt a-steach, mus briogar air ceangal thèid an nì làithreach ùrachadh, thèid casg a chur air an t-sgàin thùsail agus thèid an t-ghairm air ais a chur an gnìomh. Às dèidh don ghairm air ais tilleadh, bidh an aplacaid a' toirt co-dhúnadh mu rathad-inntrigidh.
- Cuir a-mach ainmeil `menuHydrate(root, onPick = null)`: gabhaidh e thairis gu dìreach nòd `.Menu` ro-labhdairte agus tilleas `[setActive, unmount]`. Mura h-eil `.MenuList` aig an nòd, tilleas e gnìomh neo-ghnìomhach.
