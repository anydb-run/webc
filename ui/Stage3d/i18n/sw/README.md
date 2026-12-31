# Kaniwa ya 3D na Picha Kimya ya Kufutia

Kwa msingi, WebGPU huanzishwe moja kwa moja, bila kuchora picha za mahali, na bila kuweka muda wa subira. Tu wakati matetemo yamepunguzwa, WebGPU haipatikani, uanzishaji au kuchora hushindikana, na kifaa kimepotea, JS hufunga kwa kina `<img class="StageFallback">`, na inatolewa bila mkazo baada ya ramani ya kwanza kurudi.

```html
<div class="Stage3d Mark" aria-hidden="true"><canvas></canvas></div>
```

```stylus
.Mark
  width 160px

  &>canvas
    inset 0
    width 100%
    height 100%
```

```js
import logo_url from './res/logo.svg'

const unmount = Stage3d(host, poseMake, render, animate, companion, logo_url)
```

- `fallback_url`: maeneo ya SVG ya kugundua ya kudumu, yanayoingizwa kupitia `import` ya JS. CSS haitumii tena `::before` wala `--stage-image`.

- `poseMake()`: Kutengeneza hali ya animesheni ya mfano huu.
- `render(device, canvas, pose)`: Inarudisha kwa njia ya asynkroni `[draw, stop, drop]`. Ikiwa mandhari haiwezi kutumwa, `draw(force, rect)` inarudisha `false`; `drop()` inaweza kutoa msaada wa render ya muda wakati wa hatua ya utulivu.
- `animate(host, pose, frame, hide, connect)`: Inaunganisha mzunguko wa kutekeleza na ingizo na kurudisha kazi ya kusafisha. Ikiwa `frame(force, rect, idle)` inarudisha thamani ya uongo, fremu hii inarudisha `SKIP`, fremu ya utulivu inarudisha `STOP`; `hide?.()` hutumiwa wakati wa kwenda nje ya kitone, kuficha ukurasa, au kupunguza mwendo ili kurejesha kwa usawa kwa wakati mmoja.
- `companion`: canvas ya kushiriki iliyo chaguo (k.m. [alama ya 3D](../../../Word3d/i18n/zh/README.md)), inapokea `(device, host, pose)` na kurudisha `[sync, release, reset, connect, rest]` (vitu viwili vya mwisho vinaweza kuchavunjwa). Ikiwa canvas ya kushiriki inakosea, haithiri canvas ya msingi kuendelea kufanya kazi.
- Wakati wa kuunganishwa kwa mara ya kwanza, ikiwa upunguzo wa mwendo umeanzishwa, kipengele hakitafuti kifaa; kitaanzishwa baada ya mwendo kurudishwa. Kwa kifaa kisichopatikana, kushindwa kuanzishwa, kosa la kuchora, au kutoweka kwa kifaa, picha ya utulivu inahifadhiwa, hakuna kujaribu tena kwa shughuli.
- Inarudisha kazi ya kukata uunganisho `unmount()` ambayo inasalama kutekelezwa mara nguvu; hata ikiwa kutochanganyika wakati wa kuanzishwa kwa asynkroni, mzunguko haianzishwi tena.

## Kuchaji mandhari kulingana na hitaji

Katika mtazamo wa ukurasa wa mwanzo, ingiza `lazyStage` kutoka `Stage3d/lazy.js`. Weka uingizaji wa mchoraji, gridi na shaderi ndani ya moduli ya mandhari; utoaji wa chaguo-msingi ni kazi ya kuambatisha inayopokea chombo na kurudisha kazi ya kuondoa. Mtazamo huingiza mapema mitindo ya mpangilio tuli.

```js
const mount = lazyStage(() => import('./scene.js'), logo_url)
const unmount = mount(host)
```

Ikiwa kivinjari hakitoi WebGPU au mtumiaji amewasha hali ya kupunguza kinamasi, onyesha picha ya akiba pekee. Baada ya kurejesha kinamasi, anza kuchaji mandhari. Ikiwa uingizaji umeshindwa, kagua picha ya akiba; uingizaji uliokamilika baada ya kuondoa hataanzisha uhuishaji.
