# WebC

Co-phàirtean Web gnìomhachais ultra-ìosal, ioma-chànanachd aig àm compaileachaidh gun chosgais ruithidh, agus einnsean làraich stèidhichte air HTML + eileanan dinimigeach.

## Prìomh dhealbhadh

- Gun cho-cheangal ri frèam aig àm ruithidh: chan eil co-phàirtean a' toirm a-mach ach gnìomhan glan `(dom, ...args) => unmount`, a' stiùireadh an DOM tùsail gu dìreach tro phrìomh-eileamaidean mionaideach `$`
- Macrò `$i18n` aig àm compaileachaidh: aig ìre togail, thèil teacsa ioma-chànanach a chompail gu dìreach do phacaidean cànanach air an roinn a rèir feum, le slotaichean àireamhach agus gun chosgais dùnaidh sgapte
- Sreath sgaoilidh gun eisimeileachdan: cruthaichidh `webc dl` agus `webc pub` tùs-co-phàirtean nach eil ag iarraidh stàladh npm, a ghabhas a thoirm a-steach gu dìreach le URL ESM sa bhrabhsair no a chleachdadh às dèidh leath-bhreac ionadail
- Stèidhichte-an-toiseach, eileanan dinimigeach (SSG + Islands): thèil prìomh sgrìobhainnean, seòladh, liosta co-phàirtean agus foirmlean MathML a thoirm a-mach mar HTML seòlta iomlan aig àm togail; thèil lorg, eadar-ghluasad cànan, leath-bhreac còd agus bogsa-sabaid co-phàirtean a neartachadh mean air mhean le eileanan aotrom

> [!TIP]
> Ruitheadh `bun dev` sa chrìoch gus ro-shealladh beò a ghabhail air an làrach seo aig `http://127.0.0.1:3000`; tha ùrachadh teirmeach airson `.md`, `.pug` agus `.nt` ri fhaighinn.

## Tòisich luath

```sh
bun dev
bun site --ext .html --preview
```
