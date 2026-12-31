# Kanvasa sê-alî û wêna statîk a dûvkarî

Bi awayê domdar WebGPU rasterast dest pê dike; ne wêneya cihgirtinê tê xêzkirin, ne jî çavdêriya derbasbûna demê tê danîn. Tenê gava bandorên dinamîk bên kêm kirin, WebGPU neberdest be, destpêkirin an xêzkirin bi ser nekeve, an jî amûr winda bibe, JS bi awayê dinamîk `<img class="StageFallback">` dikişîne, û piştî veguherandina çerxa yekem, bi xweber tê rakirin.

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

- `fallback_url`: Adresa SVG-ya piştgiriyê ya statîk a bi rêya `import` ya JS tê birîn. CSS êdî `::before` an `--stage-image` bikar nîne.

- `poseMake()`: rewşa animasyonê ya vê mebestê çêdike.
- `render(device, canvas, pose)`: bi asînkron `[draw, stop, drop]` dîne. Dema ku çarçev neyê şandin, `draw(force, rect)` `false` dîne; `drop()` di dema bêçalakiyê de pelgaveke demkî ya renderê berde.
- `animate(host, pose, frame, hide, connect)`: dîrê xebatê û wergirtina (input) girê dide û fonksiyoneke paqijkirinê dîne. Dema ku `frame(force, rect, idle)` nirxek ne-rast dîne, ev çarçev `SKIP` dîne, çarçevê bêçalak `STOP` dîne; `hide?.()` ji bo dema derketina ji viewportê, veşartina rûpêşkê an kêmkirina bandorên dinamik tê bikaranîn, ji bo reset-a heman-demî.
- `companion`: kanvasa hevkariya bijînî (mînak [Nîşana 3D](../../../Word3d/i18n/zh/README.md)), `(device, host, pose)` wergire û `[sync, release, reset, connect, rest]` dîne (dûv zêdeyên dawî dikarin werin paşguhkirin). Dema ku kanvasa hevkarî têk dê, li ser animasyona sereke bandor nake.
- Dema ku yekem car tê montkirin û bandorên dinamik kêmkirî bin, komponent amrazê nazewme; heta ku bandorên dinamik werin vegerandin, paşê inîsiyalîzasyon tê kirin. Dema ku amraz neyê bikaranîn, inîsiyalîzasyon têk dê, xirabî ya xêzkirinê an amraz winda bibe, wêneya statîk tê parastin, bêyî hewlê otomatîk.
- Fonksiyoneke derkirinê ya hîdempent `unmount()` dîne; heke di nav inîsiyalîzasyona asînkron de were derkirin, dîrê carekî nayê destpêkirin.

## Barkirina dîmenê li gorî hewcedariyê

Di dîtina rûpela sereke de, `lazyStage` ji `Stage3d/lazy.js` bihilînin. Importkirina xêzkar, tor û shaderan bixin nav modula dîmenê; fonksiyona lêdanê ya ku bi awayê standard tê derxistin, konteynerê werdigire û fonksiyona rakirinê vedigerîne. Dîtin şêwazên statîk ên veavakirinê ji berê ve dike nav xwe.

```js
const mount = lazyStage(() => import('./scene.js'), logo_url)
const unmount = mount(host)
```

Gava gerok WebGPU peyda neke an bikarhêner bandorên dînamîk kêm bike, tenê wêneya rezervê nîşan bide. Piştî vegerandina bandorên dînamîk, barandina dîmenê dest pê bike. Gava importkirin têk biçe, wêneya rezervê biparêze; importkirina ku piştî rakirinê temam dibe, divê anîmasyonê dest pê neke.
