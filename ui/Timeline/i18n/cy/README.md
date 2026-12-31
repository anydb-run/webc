# Llywiod Amserlinell Cardiau Dyddiad wedi'u Grwpio yn ôl Blwyddyn

Rhestr o gardiau dyddiad wedi'u grwpio yn ôl blwyddyn ar gyfer rhestrau erthyglau blog a chlogiau fersiwn; ar y ddesg mae'n bar ochr sy'n ymddegu i'r brig, ac ar sgriniau cul (`<= 860px`) mae'n dychwelyd i restr arferol sy'n cyd-fynd â lled y dudalen, gan gefnogi rhaglenwaith CSR a hidredu statig SSG.

## Pwyntiau allweddol cyrchu

Mae'r amserlen yn defnyddio rhestr grwpiau fel ffynhonnell ddata. Ar ôl trosglwyddo `onPick(href, name)`, mae'r cais yn trin y neidio. Mae `init(title, group_li)` yn diweddaru'r teitl, y grwpiau blwyddyn a'r cyfanswm yn gydamserol. Mae `setActive(indexOrHref)` yn diweddaru'r eitem gyfredol ar ei phen ei hun. Dim ond `timelineHydrate(root)` sydd angen ei alw ar dudalen statig i ymgymryd â'r hidlo tagiau.

## Enghraifft Defnydd

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const [init, setActive, unmount] = Timeline(host, navigate)
init('Blog', [
  ['2026', [['Cyhoeddiad Peiriant', '12-06', '/blog/release', true, '2026-12-06']]]
])

// Hidredu statig DOM yn raddol (hongian hidlo islaw tagiau)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## Paramedrau ac Allforio

- Mae `Timeline(dom, onPick = null, extraRender = null)` yn dychwelyd `[init, setActive, unmount]`.
- Mae `init(title, group_li)` yn diweddaru'r teitl, y grwpiau a'r nifer. Mae pob grŵp yn `[blwyddyn, rhestr erthyglau]`, ac mae pob erthygl yn `[teitl, dyddiad, dolen, a yw wedi'i ddewis, dyddiad ISO]`. Yn ddiofyn, mae'r ddolen yn ddynodiad gwag a'r detholiad yn ffug; os yw'r dyddiad ISO yn cael ei hepgor, defnyddir y testun dyddiad a ddangosir.
- Mae `setActive(indexOrHref)` yn diweddaru'r eitem gyfredol yn ôl y mynegai sy'n dechrau o sero neu'r cyfeiriad dolen. Pan fydd `onPick(href, name)` wedi'i drosglwyddo, bydd clicio ar y cerdyn yn atal y neidio gwreiddiol ac yn galw'r adborth; ar ôl i'r adborth ddychwelyd, y cais sy'n penderfynu'r llywio.
- Mae `extraRender(act)` yn derbyn nod y panel gweithrediadau pan gaiff ei fowntio am y tro cyntaf, ac yn gallu ychwanegu botymau neu gydrannau, gan ddychwelyd ffwythiant glanhau.
- Mae'r allforio enwedig `timelineHydrate(root)` yn hidreiddio'r `.TagFilter` a allbynnwyd yn uniongyrchol gan SSR i `ui/TagFilter`, gan guddio cardiau nad ydynt yn cyd-fynd a blwyddynnoedd gwag yn ôl `data-tag` y cardiau, ac yn dychwelyd ffwythiant dad-fowntio.
