# Slabhaidh triceat agus ìomhaigh chùis stèidhichte

Gu àbhaist, thèid WebGPU a thòiseachadh gu dìreach, gun dealbh-tùna a bhith air a reanndadh agus gun àm-fuirich a shuidheachadh. A-mhàin nuair a bhios buaidhean-dinimigeach air an lagachadh, nuair nach eil WebGPU rim faighinn, nuair a dh’fhailligidh stèidheachadh no dreachadh, agus nuair a chaillear an t-inneal, bidh JS a’ cur `<img class="StageFallback">` gu dinimigeach; bidh e air a thoirt air falbh gu fèin-ghluasadach às deidh an chiad fhraim a bhith air a thilleadh。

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

- `fallback_url`：seòladh SVG cùl-taic staitigeach a chaidh a thoirt a-steach le `import` JS. Cha b’ eil CSS a’ cleachdadh `::before` no `--stage-image` tuilleadh。

- `poseMake()`: cruthaich staid ghluasad an eisimpleir seo.
- `render(device, canvas, pose)`: a' tilleadh `[draw, stop, drop]` gu neo-chòmhnard. Nuair nach gabh an dealbh a chur a-mach, tillearn `draw(force, rect)` `false`; faodaidh `drop()` teannachadh a leigeal sa h-ùine shàmhach.
- `animate(host, pose, frame, hide, connect)`: ceanglaich an t-seòladh agus an ceadachadh agus tillean gnìomh-càraich. Ma tillearn `frame(force, rect, idle)` luach dhialta, tillearn an t-ìomhaigh seo `SKIP`; tillearn frèam samh `STOP`. Cleachdar `hide?.()` airson ath-shuidheachadh co-chruinnithe nuair a thèid faic a shìth, a' chùis a fhalach, no gluasadan a lagachadh.
- `companion`: canbais aonaid roghainneil (m.e. [comharra-faca 3D](../../../Word3d/i18n/zh/README.md)), a gheibh `(device, host, pose)` agus a thilleas `[sync, release, reset, connect, rest]` (faodar an dà eileamaid mu dheireadh a leigeil seachad). Nuair a dh'fhailligheas a' chanbais aonaid, cha bhi buaidh aice air a' phrìomh-chanbais a dhol air adhart.
- Nuair a thèid a chur air a' chiad uair, ma tha an roghainn ghluasad a bhi lagach air a chur an cèill, cha iarr am pàirt uidheamachd; feumaidh e feannainn gus an tèid gluasadan a ath-shuidheachadh mus tèid an t-atharrachadh a dhèanamh. Ma tha uidheamachd ri fhaighinn, ma dh'fhailligheas atharrachadh, ma bhi casgadh ann, no ma thèid uidheamachd a chall, coisric an dealbh statach, chan eil ath-iarraidh gu fèin-ghluasadach.
- Thillean gnìomh-dhìonaidh aig `unmount()` aig a bheil comas, chan eil e a' tòiseachadh an t-seòlaidh a-rithist eadhon nuair a thèid a dhìonadh fada an t-seòladh gu neo-chòmhnard.

## Luchdadh sealladh a rèir feuma

Anns an t-sealladh a' chiad-duilleig, toir a-steach `lazyStage` bho `Stage3d/lazy.js`. Cuir na h-ionnsrghaidhean airson an neach-dèanamh, a' mhèis agus an neach-dathach a-staigh an earrainn-seallaidh; le àbhaist, thèid gnìomh-stàlaidh a leigeil a-mach a ghlacas a' chonaltradh agus a thilgeas gnìomh-dhì-stàlaidh. Thig an t-sealladh a-steach ris na stoidhlichean rèitiche statach ro-làimh.

```js
const mount = lazyStage(() => import('./scene.js'), logo_url)
const unmount = mount(host)
```

Mura h-eil WebGPU rim faighinn aig a' bhraibsear, no ma tha an neach-cleachdaidh air lùghdachadh bhuaidhean dinimigeach a chur an sàs, seall an dealbh-taic a-mhàin. Nuair a thèid na buaidhean dinimigeach a thilleadh, tòisich air an t-sealladh a luchdadh. Ma dh'fhaillig an toirt a-steach, cum an dealbh-taic; cha thòisich beòthailtean airson toirt a-steach a chrìochnaicheas às deidh dì-stàladh.
