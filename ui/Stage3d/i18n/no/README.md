# Tre dimensjoners lerret og statisk reservebilde

Starter WebGPU direkte som standard, uten å tegne en plassholder eller sette en timeout. Bare ved reduserte bevegelser, når WebGPU er utilgjengelig, ved initierings- eller tegnefeil samt ved enhetstap, monteres `<img class="StageFallback">` dynamisk av JS, og fjernes automatisk når første ramme er gjenopprettet.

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

- `fallback_url`: Statisk URL til en reserve-SVG som importeres via JS `import`. CSS bruker ikke lenger `::before` eller `--stage-image`.

- `poseMake()`: Opprett animasjonsstatusen for denne instansen.
- `render(device, canvas, pose)`: Returnerer asynkront `[draw, stop, drop]`. Når bildet ikke kan sendes inn, returnerer `draw(force, rect)` `false`; `drop()` kan frigjøre midlertidige gjengivelsesvedlegg i hvileperioden.
- `animate(host, pose, frame, hide, connect)`: Kobler drivløkken og inndata og returnerer en opprydningsfunksjon. Når `frame(force, rect, idle)` returnerer en falsk verdi, returnerer denne rammen `SKIP`; hvilebilder returnerer `STOP`; `hide?.()` brukes til synkron tilbakestilling når elementet forlater visningsområdet, siden skjules eller bevegelsesreduksjon er aktiv.
- `companion`: Valgfritt følgecanvas (for eksempel [tredimensjonalt ordmerke](../../../Word3d/i18n/zh/README.md)), mottar `(device, host, pose)` og returnerer `[sync, release, reset, connect, rest]` (de to siste kan utelates). Hvis følgecanvaset feiler, påvirkes ikke hovedanimasjonen, som fortsetter å kjøre.
- Hvis bevegelsesreduksjon er slått på ved første montering, ber komponenten ikke om enhet, og initialiseres først når bevegelsesreduksjonen oppheves. Hvis enheten er utilgjengelig, initialiseringen mislykkes, tegningen gir en feil eller enheten mister forbindelsen, beholdes det statiske bildet uten automatisk nytt forsøk.
- Returnerer en idempotent avmonteringsfunksjon `unmount()`; avmontering under asynkron initialisering vil heller ikke starte løkken på nytt.

## Last inn scene etter behov

Importer `lazyStage` fra `Stage3d/lazy.js` i startsiden. Legg importene av renderer, mesh og shader i scenemodulen. Den standardeksporterte monteringsfunksjonen mottar en beholder og returnerer en avmonteringsfunksjon. Utsikten importerer de statiske layoutstilene på forhånd.

```js
const mount = lazyStage(() => import('./scene.js'), logo_url)
const unmount = mount(host)
```

Når nettleseren ikke støtter WebGPU, eller når brukeren har aktivert reduserte bevegelser, vises kun reservebildet. Når dynamiske effekter gjenopprettes, begynner scenelastningen. Ved importfeil beholdes reservebildet, og en import som fullføres etter avmontering starter ikke animasjonen.
