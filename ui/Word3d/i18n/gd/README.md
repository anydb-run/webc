# Comhar-ainm 3D a tha co-rèir ris a' deilbh

Tha e a' roinn an inneal WebGPU, an t-ionnstradaireadh comharrach, agus cearcall nan frèam le prìomh-iconean. Tha am branda-fhreagair is an gearrad-sgrìobhaidh a' loidhneachadh gu co-shìnte, slat air slat — a' lìonadh sreathan trasnach air a' bhun-chàrad 2D an toiseach; fàgar a' bhun-chàrad sa bhad, thog an pàidhear mheadhanach is an fhreumhad stèidhichte àrd le cnàimh-fhrèam fhalamh, an uair sin leig a-steach an siùcair gu mall air tìdean eadar-dhealaichte. Nuair a thèid na foirmean air ais don àite, fàs a' bhun-chàrad leudach. Cumail os cionn no tapadh air loidhne sam bith, agus ghluaisidh na h-aon àitean air an dà loidhne gu co

```pug
.HeroRow
  .Stage3d.Logo3d.HeroMark(aria-hidden="true")
    canvas
  .H1
    h1.Stage3d.Word3d
      canvas(aria-hidden="true")
      span WebC
    .Brief= t.brief
```

```js
import word_svg from '../../ui/Logo3d/res/wordmark.svg?raw'
import { WORD_THEME } from '../../ui/Logo3d/js/const.js'

const unmount = Logo3d(mark, Word3d(track, word_svg, WORD_THEME))
```

Air an t-solachair pàrant, stèidhich `--hero-aspect` (co-mheas eadar-àirde-fhad a' bhalla-seallaidh) a-mhàin. Thèir a' chòd tùs SVG an ainm-chlò a-steach tro `?raw` ann an JS, le dathan agus tiotachd loidhne air a thoirt a-steach tro pharameadar `theme`; chan eil `--hero-word` air a chleachdadh tuilleadh. Faodar cruth-òra an tiotal is an cur-seachad a lorg ann an [Hero](../../../Hero/i18n/zh/README.md).

- Riatanachd glic SVG: na litrichean uile a' gluasad bho chlapa gu deas a-steach slig aon, an folus a-staigh a' leantainn an loidhne a-muigh gu dlùth, dìreach co-chomharran absolute `M/L/H/V/Q/Z` agus dùinte, chan eil raon co-thàthach a' còmhdach a chèile. Cleachd gràdhiant triùir-dath 0%, 55%, 100% gu h-inghearach; `y` sa chiad `<use>` airson tiughad an sguir is dath a' bhalla-taobh, an dàrna uair air an aghaidh a dhealbadh, dathan uile ann an sia figear hex.
- Foincsean sioncronach `track(out, pose)`: sgrìobhaidh e an t-eadar-dhùill a tha air a mhìneachadh le [paramadairean gliceim](../../../wgpu/draft/letter.js), ag tilleadh earbs [geàrr-chunntas 3D](../../../Text3d/i18n/zh/README.md) (bho 0 gu 1).
- [Earbs cruthachaidh](../../js/form.js) gu h-àbhaisteach, gairmidh e `form(out, t)`, far a bheil `t` mar an t-earbs iomlan bho 0 gu 1. Nuair a dh'fheumas tu aonadh no dìnneadh an t-soidhne a leantainn, gairm [foincsean aonaidh](../../js/assembly.js) `stack(out, gap, spacer, layer, frame, fill)` agus `assembly(out, time, paper, face, written = 1)`. Thilleadh `assembly` `FORM` a chuireas tu gu dìreach an cois ris an geàrr-chunntas airson sgrìobhadh sioncronach; `written` a' seòlacadh an t-àm crìochnachaidh sgrìobhaidh.
- `HATCH` a' smachd air earbs lìnean trastain an t-uachdar-bun, `GAP` agus `SPACER` a' smachd air eadar-ama nan srònagan mheadhanaich agus lìonadh leugh, `FRAME` a' smachd air tiodear an fhràma fhalamh air an uachdar as ùir gun lìnean trastain, `FILL` a' smachd air uachdar prìomh na leugh, `LAYER` a' smachd air an t-astar eadar aghaidh a' gliceim agus an t-uachdar-bun. `CLEARANCE` ann an [paramadairean tilgeadh](../../js/projection.js) a' meudachd a-mhàin àirde an tiotlaidh phrìomh a' snàmh, le àirde gliceim mar aonad.
- Tha `SWEEP` a' smachdachadh sgaoileadh na crìon. Tha `PULL`, `DUST`, agus `CLOCK` a' smachdachadh fìorachas agus gràineanan air taobh a' chlòimh a tha faisg air an icon, a' tilleadh gu neoni nuair a tha stèidhichte.
- Tha an ainm-chlò is an cur-seachad 3D a' cur taic ris an tòiseachadh parallel; thig stad air cur a-steach nuair a bhios na parameadair seasmhach. Nuair a thèid na buaidhean dinimigeach a dhìon, nuair a thèid a-mach bhon bhalla-seallaidh, no nuair a thèid an inneal a chall, toir air ais na caractaran falaichte is an cur-seachad slàn.
