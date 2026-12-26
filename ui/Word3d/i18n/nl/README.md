# Driedimensionale wordmark gesynchroniseerd met het icoon

Deelt de WebGPU-apparatuur, pointerinput en frame-loop met het hoofdicoon. Het woordmerk en de ondertiteling worden synchroon, streep voor streep, ingetekend: eerst komen diagonale hachuren op het tweedimensionale schetswerk. Het schetswerk blijft op zijn plek; de tussenliggende schijven en de hogere driedimensionale bovenkader worden als holle draadstammen omhooggetild, waarna gestaggerd langzaam vloeistof wordt ingevoerd. Als de solides elementen op hun oorspronkelijke positie teruggaan, vervaagt het schetswerk. Bij hoveren of tikken op een willekeurige regel buigen beide regels op dezelfde positie mee en draait het icoon bij.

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

Op de oudercontainer staat alleen `--hero-aspect` (aspectverhouding van het viewframe). De SVG-broncode van het woordmerk wordt via `?raw` in de JS geïmporteerd; kleurenschema en lijndikte worden doorgegeven via de `theme`-parameter. `--hero-word` wordt niet langer gebruikt. Voor de opmaak van kop en ondertiteling zie [Hero](../../../Hero/i18n/zh/README.md).

- Vereisten voor het SVG-letterteken: alle letters worden van links naar rechts in één pad samengevoegd, de lettergaten volgen direct de buitencontour, er worden uitsluitend absolute coördinaten `M/L/H/V/Q/Z` gebruikt en het pad wordt gesloten; de horizontale reikwijdtes overlappen elkaar niet. Gebruik een verticale gradiënt met drie kleurenpunten (0%, 55%, 100%); de eerste `<use>` specificeert via `y` de samenpersdikte en de zijwandkleur, de tweede tekent het lettervlak; alle kleuren in zes-cijferige hexadecimale notatie.
- Synchrone functie `track(out, pose)`: schrijft de in [lettervormparameters](../../../wgpu/draft/letter.js) gedefinieerde verplaatsingen en retourneert de voortgang van [3D-overzicht](../../../Text3d/i18n/zh/README.md) (0 tot 1).
- [Vormingsvoortgang](../../js/form.js) roept standaard `form(out, t)` aan, waarbij `t` de totale voortgang is van 0 tot 1. Roep bij het volgen van het assembleren of demonteren van een icoon de [assembleerfuncties](../../js/assembly.js) `stack(out, gap, spacer, layer, frame, fill)` en `assembly(out, time, paper, face, written = 1)` aan. `assembly` retourneert `FORM`; geef dit direct door aan het 3D-overzicht om de schrijfstap te synchroniseren. `written` geeft het voltooiingsmoment op.
- `HATCH` regelt de voortgang van de schuinlijnen op de ondergrond, `GAP` en `SPACER` regelen de afstand tussen de tussenschakels in de middelste laag en de vloeistofinjectie, `FRAME` regelt de dikte van het holle frame in de bovenste laag zonder schuinlijnen, `FILL` regelt het hoofdvloeistofpeil en `LAYER` regelt de afstand tussen het letteroppervlak en de ondergrond. `CLEARANCE` in de [projectieparameters](../../js/projection.js) verhoogt alleen de zweefhoogte van de hoofdtitel, in eenheden van letterhoogte.
- `SWEEP` regelt de voortplanting van het gevouwen vlak. `PULL`, `DUST` en `CLOCK` regelen de krachten en deeltjes aan de icoonkant; bij rust zijn deze nul.
- Het woordmerk en de driedimensionale ondertiteling worden parallel geïnitieerd; zodra de parameters gestabiliseerd zijn, wordt het indienen gestopt. Bij het uitschakelen van de animatie, het verlaten van de viewport of het verlies van het apparaat wordt de verborgen lettervorm samen met de volledige ondertiteling hersteld.
