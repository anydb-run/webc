# 3D Canvas at Estatikong Fallback Image

Sa default, direktang pinagagana ang WebGPU; hindi nililinis ang placeholder image, at walang tinatakdang timeout. Lamang kapag naka-reduced motion effect, hindi available ang WebGPU, nabigo ang initialization o drawing, o nawala ang device, na-attach nang dynamic ng JS ang `<img class="StageFallback">`, na awtomatikong tatanggalin pagkatapos mag-recover ang unang frame.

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

- `fallback_url`: ang address ng static na fallback SVG na na-introduce sa pamamagitan ng JS `import`. Hindi na ginagamit ng CSS ang `::before` o `--stage-image`.

- `poseMake()`: Lumilikha ng animation state ng instance na ito.
- `render(device, canvas, pose)`: Asynchronously nagbabalik ng `[draw, stop, drop]`. Kung hindi mai-post ang frame, ang `draw(force, rect)` ay nagbabalik ng `false`; ang `drop()` ay maaaring mag-release ng temporary na render attachment sa idle period.
- `animate(host, pose, frame, hide, connect)`: Nagbubound ng driving loop at input, may cleanup function ang pagbabalik. Kapag ang `frame(force, rect, idle)` ay nagbabalik ng falsy value, ang frame ay `SKIP`; ang idle frame ay `STOP`; ang `hide?.()` ay ginagamit sa synchronous reset kapag lumalabas sa viewport, naihuhubad ang page, o binabawasan ang motion effects.
- `companion`: Optional na companion canvas (hal. [3D wordmark](../../../Word3d/i18n/zh/README.md)), tinatanggap ang `(device, host, pose)` at nagbabalik ng `[sync, release, reset, connect, rest]` (mababawasan ang huling dalawa). Kung nabigo ang companion canvas, mananatiling gumaganap ang main canvas.
- Sa unang mount, kung aktibo ang reduced motion, hindi hinihingi ng component ang device; hinihintay ang initialization hangga't ibubutas ang motion effects. Kapag hindi available ang device, nabigo ang init, may rendering exception, o nawala ang device, natitipon ang static image at walang automatic na retry.
- Nagbabalik ng idempotent na unmount function `unmount()`; kahit mag-unmount sa gitna

## I-load ang scene ayon sa pangangailangan

Sa view ng home page, i-import ang `lazyStage` mula sa `Stage3d/lazy.js`. Ilagay ang mga import ng renderer, mesh, at shader sa loob ng scene module; ang default export ay isang mount function na tumatanggap ng container at nagbabalik ng unload function. Maagang i-import ng view ang mga static layout style.

```js
const mount = lazyStage(() => import('./scene.js'), logo_url)
const unmount = mount(host)
```

Kapag hindi naibigay ng browser ang WebGPU o naka-enable ng user ang reduced motion effects, ipakita lamang ang fallback image. Pagkatapos ma-restore ang motion effects, simulan ang pag-load ng scene. Kung mabigo ang import, panatilihin ang fallback image; ang import na makakumpleto pagkatapos ng unload ay hindi magpapaandar ng animation.
