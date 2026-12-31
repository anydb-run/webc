# 3D-kanvas och statisk fallback-bild

Som standard startas WebGPU direkt, utan att rendera en placehållarbild eller sätta en tidsgräns för väntan. Endast vid reducerad animation, om WebGPU inte är tillgänglig, vid initierings- eller ritfel samt vid förlorad enhet monteras `<img class="StageFallback">` dynamiskt av JS och tas automatiskt bort när den första bildrattet återhämtats.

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

- `fallback_url`: Statisk reserv-SVG-adress som importeras via JS `import`. CSS använder inte längre `::before` eller `--stage-image`.

- `poseMake()`: Skapar animationsstatus för instansen.
- `render(device, canvas, pose)`: Returnerar asynkront `[draw, stop, drop]`. Om bild inte kan skickas in returnerar `draw(force, rect)` `false`; `drop()` kan frigöra tillfälliga renderingstillbehör under stillaperioder.
- `animate(host, pose, frame, hide, connect)`: Bander drivcycel och inmatning och returnerar en städfunktion. Om `frame(force, rect, idle)` returnerar ett falskt värde returneras `SKIP` för den aktuella bildrutan; stilla bildrutor returnerar `STOP`. `hide?.()` används för att synkroniserat återställas när objektet lämnar viewport, sidan döljs eller dynamiska effekter reduceras.
- `companion`: Valfri companion-canvas (t.ex. [3D-logotyp](../../../Word3d/i18n/zh/README.md)) som tar emot `(device, host, pose)` och returnerar `[sync, release, reset, connect, rest]` (de sista två kan utelämnas). Om companion-canvas misslyckas påverkar det inte att huvudanimationen fortsätter att köras.
- Vid första montering: om reducerade dynamiska effekter är aktiverade, begär komponenten inte enhet utan väntar med initialiseringen tills dynamiska effekter återupptas. Om enheten är otillgänglig, initialiseringen misslyckas, ritningsfel uppstår eller enheten tappas, bevaras den statiska bilden och ingen automatisk återupprepning utförs.
- Returnerar en idempotent avmonteringsfunktion `unmount()`; avmontering under pågående asynkron initialisering startar inte längre cyklusen.

## Ladda scenen vid behov

Importera `lazyStage` från `Stage3d/lazy.js` i startsidans vy. Placera importerna av ritaren, nätverket och shadern i scenmodulen; den standardexporterade monteringsfunktionen tar emot en behållare och returnerar en avregistreringsfunktion. Vyn importerar i förväg stilen för den statiska layouten.

```js
const mount = lazyStage(() => import('./scene.js'), logo_url)
const unmount = mount(host)
```

Om webbläsaren inte stöder WebGPU eller om användaren har aktiverat reducerade dynamiska effekter, visas endast reservbilden. När de dynamiska effekterna återställs börjar scenen laddas. Vid misslyckad import behålls reservbilden, och en import som slutförs efter avregistrering startar inte animationen.
