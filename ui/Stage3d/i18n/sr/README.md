# Трозимензионална платна и статичка резервна слика

По основи се директно покреће WebGPU, без приказивања заплутњајуће слике и без постављања таймаута. Исключиво у случају смањених динамичких ефеката, недоступности WebGPU, неуспеха иницијализације или цртања, те губитка уређаја, JS динамички монтира `<img class="StageFallback">`, који се аутоматски уклања након враћања првог кадра.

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

- `fallback_url`: адреса статичког резервног SVG-а, уведена преко JS `import`. CSS више не користи `::before` нити `--stage-image`.

- `poseMake()`: Kreira stanje animacije za ovu instancu.
- `render(device, canvas, pose)`: Asinhrono vraća `[draw, stop, drop]`. Kada slika ne može biti poslata, `draw(force, rect)` vraća `false`; `drop()` može osloboditi privremene priloge za renderovanje u periodu mirovanja.
- `animate(host, pose, frame, hide, connect)`: Povezuje vođenu petlju i unos te vraća funkciju za čišćenje. Kada `frame(force, rect, idle)` vrati lažnu vrednost, kadar vraća `SKIP`; kadar mirovanja vraća `STOP`; `hide?.()` služi za sinhrono resetovanje pri izlasku iz vidnog polja, skrivanju stranice ili smanjenju dinamičkih efekata.
- `companion`: Izborni prateći platno (npr. [3D logotip](../../../Word3d/i18n/zh/README.md)), prima `(device, host, pose)` i vraća `[sync, release, reset, connect, rest]` (poslednja dva su izborna). Neuspeh pratećeg platna ne utiče na rad glavnog platna.
- Ako je pri prvom montiranju omogućeno smanjeno kretanje, komponenta ne zahteva uređaj; inicijalizacija se vrši tek nakon vraćanja dinamičkih efekata. Ako uređaj nije dostupan, inicijalizacija ne uspe, javi se greška pri crtanju ili uređaj bude izgubljen, statička slika ostaje, bez automatskog ponovnog pokušaja.
- Vraća idempotentnu funkciju za odmontiranje `unmount()`; odmontiranje tokom asinhronog procesa inicijalizacije ne pokreće petlju.

## Сцена се учитава по потреби

У приказу почетне стране увези `lazyStage` из `Stage3d/lazy.js`. Пресели увоз рендера, мреже и шејдера у модул сцене; подразумевано извеси функцију монтирања која прима контејнер и враћа функцију за деинсталирање. Приказ унапред уводи стилове статичког распореда.

```js
const mount = lazyStage(() => import('./scene.js'), logo_url)
const unmount = mount(host)
```

Када прегледач не понуди WebGPU или када корисник укључи смањење динамичких ефеката, прикажи само резервну слику. Након враћања динамичких ефеката почни учитавање сцене. При неуспеху увоза очувај резервну слику, а увоз завршен после деинсталирања неће покренути анимацију.
