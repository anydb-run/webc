---
publish: false
---

# Eadar-aghaidh binèiseach airson dearbhadh-earrann itealain

Ann am fearann-rìoghail WebC, ruitheadh `bun run captcha` gus an t-seirbheis Bun ionadail a thòiseachadh. Tha an deuchainn a' co-roinn aon Wasm leis an t-seirbheis-fhearainn.

```js
const [mount, open] = captcha('/captcha')
const drop = mount(dom, onDone)
```

- Gus ceist fhaighinn, cuir POST gu `/captcha`. 'S iad na freagairtean, san òrdugh: ID ceist 16-bhìot, fad SVG 2-bhìot, an SVG agus dàta-cluiche 5761-bhìot.
- Gus dearbhadh, cuir ID na ceiste, gnìomh 2-bhìot, comharraiche slighe 4-bhìot, gnìomhan gach frèam agus an slighe gu `/captcha/verify`. Chan fhaod an pasgan iomlan a bhith nas motha na 837 bhìot. Tha a' bhìot as àirde anns gach gnìomh a' comharrachadh losgadh, agus na 7 bhìotan eile a' comharrachadh suidheachadh an sleamhnair.
- Tha iomlanan ioma-bhìot ann an òrdugh beag, agus 's e `application/octet-stream` seòras a' phasgain. Ma bheir an dearbhadh seachad, tilg 204; ma dh'fhalbhas, tilg 422. Chan eir earbaidh ach aon uair.
- Tha an t-seirbheis-fhearainn a' leughadh `{ id, commands, trace, passed }` tro ghlacaidh-roghainneil `onTrace`. Bidh an deuchainn a' sàbhaladh nan tuairtean anns an phròiseas, gun a bhith ceangailte ri seisean gnothaich.
