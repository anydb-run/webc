# Þrívítt skjal og stöðug öfundamynd

Sjálfgefinu er beitt strax í WebGPU; engin stöðlmynd er teiknin og engin tímatjón er sett á bið. Aðeins þegar hreyfing er minnkuð, WebGPU er ótengjanlegt, upphafsetning eða teikning mistekst, eða tæki tapast, setur JS `<img class="StageFallback">` sjálfvirkt og fjarlægir það sjálfkrafa eftir að fyrsta myndblöð hefur endurheimst.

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

- `fallback_url`: Stillandi bakvið SVG-slóð, innleyst með JS `import`. CSS notar ekki lengur `::before` eða `--stage-image`.

- `poseMake()`: Búa til hreyfimyndaástand fyrir þetta dæmi.
- `render(device, canvas, pose)`: Skilar ósynjum `[draw, stop, drop]`. Þegar ómögulegt er að skila mynd, skilar `draw(force, rect)` gildinu `false`; `drop()` getur sleppt tímabundnum gerðarsamliðum í hvíldartíma.
- `animate(host, pose, frame, hide, connect)`: Tengir drifhring og inntak og skilar hreinsunarfalli. Þegar `frame(force, rect, idle)` skilar ósönnunargildi, skilar þessi rammi gildinu `SKIP`; hvíldarhammi skilar `STOP`; `hide?.()` er notuð til að endurstilla samstillt þegar fjarlægst sjónsvæði, felur síðu eða dregur úr hreyfimyndum.
- `companion`: Valfrjáls fylgipall (t.d. [3D textmerki](../../../Word3d/i18n/zh/README.md)), tekur við `(device, host, pose)` og skilar `[sync, release, reset, connect, rest]` (seinni tvö geta verið sleppt). Þegar fylgipall mistekst, hindrar það ekki aðalmynd í framhaldsfærslu.
- Við fyrstu upphfestingu, ef dregið er úr hreyfimyndum, biður íhluturinn ekki um tæki heldur er hann upphafsettur þegar hreyfimyndir eru endurvundnar. Ef tæki er óeigið, upphafsetning mistekst, gerð mistakast eða tæki tapast, er fastmyndin geymd og ekki endurbeðnið sjálfkrafa.
- Skilar idempótt afvænslufall `unmount()`, og afvænsla á meðan ósynja upphafsetning á stað hefur ekki aftur á móti cirkul.

## Hlaða sviði að þörfum

Í forsjíðusýninni innflytjið `lazyStage` úr `Stage3d/lazy.js`. Setjið innflutning teiknara, netlaga og litaþátta inn í sviðseininguna; sjálfgefinn útflutningur er festifall sem tekur við íláti og skilar losunarfalli. Sýnin innflytur stillaðar mynstur fyrirfram.

```js
const mount = lazyStage(() => import('./scene.js'), logo_url)
const unmount = mount(host)
```

Ef vafrinn býður ekki upp á WebGPU eða ef notandinn virkjar minnkaða hreyfingar, sýnið aðeins varalið. Þegar hreyfingar eru endurraktar hlaðið sviði. Ef innflutningur mistekst, varðveitið varalið; innflutningur sem klárist eftir losun rækir ekki hreyfimynd.
