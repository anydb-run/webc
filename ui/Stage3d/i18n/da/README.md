# 3D-kanvas og statisk reservebillede

Som standard startes WebGPU direkte – der renderes ingen pladsholder, og der opstilles ingen timeout. Alene ved reducerede animationer, utilgængelig WebGPU, initierings- eller tegnefejl samt enhedstab monteres `<img class="StageFallback">` dynamisk af JS og fjernes automatisk, når det første billedt er genoprettet.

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

- `fallback_url`: Statisk SVG-adresse til fallback, indlæst via JS `import`. CSS bruger ikke længere `::before` eller `--stage-image`.

- `poseMake()` opretter animationsstatus for denne instans.
- `render(device, canvas, pose)` returnerer asynkront `[draw, stop, drop]`. Hvis et billede ikke kan indsendes, returnerer `draw(force, rect)` `false`; `drop()` kan frigive midlertidige renderingsbilag under stilleperioder.
- `animate(host, pose, frame, hide, connect)` binder drivløkken og input og returnerer en oprydningsfunktion. Hvis `frame(force, rect, idle)` returnerer en falsk værdi, returneres `SKIP` for det aktuelle billede; stille billeder returneres som `STOP`; `hide?.()` bruges til synkron nulstilling ved forladelse af visningsfeltet, skjulning af siden eller reduktion af dynamiske effekter.
- `companion`：valgfri ledsager-canvas（f.eks. [3D-ordmærke](../../../Word3d/i18n/zh/README.md)），der modtager `(device, host, pose)` og returnerer `[sync, release, reset, connect, rest]`（de to sidste kan udelades）。Fejl i ledsager-canvas'en påvirker ikke, at den primære animation fortsætter.
- Ved første montering, hvis reducerede dynamiske effekter er aktiveret, anmoder komponenten ikke om en enhed; initialisering sker først, når dynamiske effekter er genoprettet. Hvis enheden er utilgængelig, initialiseringen fejler, der opstår tegningsundtagelser eller enheden tabes, bevares det statiske billede uden automatisk genprøvning.
- Returnerer en idempotent udmonteringsfunktion `unmount()`, som ikke genstarter løkken selv ved udmontering under asynkron initialisering.

## Indlæs scenen efter behov

Importér `lazyStage` fra `Stage3d/lazy.js` i startsidevisningen. Placer importen af tegneren, netværket og shaderne i scenemodulet, og lad den standardeksporterede monteringsfunktion modtage en beholder og returnere en afinstallationsfunktion. Visningen indlæser statiske layoutstile på forhånd.

```js
const mount = lazyStage(() => import('./scene.js'), logo_url)
const unmount = mount(host)
```

Hvis browseren ikke understøtter WebGPU, eller brugeren har slået reducerede dynamiske effekter til, vises kun reservebilledet. Når de dynamiske effekter genaktiveres, begynder scenen at blive indlæst. Ved importfejl bevares reservebilledet, og en import, der først gennemføres efter afinstallering, starter ikke animationen.
