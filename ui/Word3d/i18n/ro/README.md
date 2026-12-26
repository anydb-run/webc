# Siglă 3D sincronizată cu pictograma

Partajează dispozitivul WebGPU, intrarea cu pointerul și bucla de cadre cu iconița principală. Sigla și textul descriptiv sunt desenate sincron, trăsătură cu trăsătură, începând cu aplicarea liniilor oblice pe schița bidimensională; schița rămâne pe loc, garna intermediară și cadrul tridimensional superior se ridică ca schelet gol, apoi se realizează o injectare lentă, decalată. Când corpurile revin în poziția inițială, schița se estompează. La suspendare sau atingere a oricărei linii, pozițiile corespunzătoare din ambele linii unduiesc împreună, iar iconița se înclină corespunzător.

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

În containerul părinte se setează doar `--hero-aspect` (raportul de aspect al cadrului). Sursa SVG a siglei este importată în JS prin `?raw`; paleta de culori și grosimea liniilor se transmit prin parametrul `theme`, ne mai folosindu-se `--hero-word`. Pentru tipografia titlului și a descrierii, consultați [Hero](../../../Hero/i18n/zh/README.md).

- Cerințe pentru glifurile SVG: toate literele sunt combinate din stânga în dreapta într-un singur traseu, cu contrastele lipite de conturul exterior, folosind doar coordonate absolute `M/L/H/V/Q/Z` și închise, extinderile orizontale să nu se suprapună. Folosește un gradient vertical cu trei opriri la 0%, 55% și 100%; primul `<use>` specifică grosimea extruziei și culoarea peretelui lateral prin `y`, al doilea desenează fața literii, toate culorile în hexazecimal șase cifre.
- Funcția sincronizată `track(out, pose)`: scrie offseturile definite de [parametrii glifelor](../../../wgpu/draft/letter.js) și returnează progresul [prezentării 3D](../../../Text3d/i18n/zh/README.md) (de la 0 la 1).
- [Progresul de modelare](../../js/form.js) apelează implicit `form(out, t)`, unde `t` este progresul total de la 0 la 1. Atunci când trebuie să urmați asamblarea sau dezasamblarea unei pictograme, apelați [funcția de asamblare](../../js/assembly.js) `stack(out, gap, spacer, layer, frame, fill)` și `assembly(out, time, paper, face, written = 1)`. `assembly` returnează `FORM`, care poate fi transmis direct prezentării pentru a sincroniza scrierea; `written` specifică momentul completării scrierii.
- `HATCH` controlează progresul liniilor înclinate de pe schița de bază, `GAP` și `SPACER` controlează distanța și injectarea pentru garnitura din planul intermediar, `FRAME` controlează grosimea scheletului gol al stratului superior, fără linii înclinate, `FILL` controlează suprafața principală a lichidului, iar `LAYER` controlează distanța dintre suprafața glifelor și schița de bază. `CLEARANCE` din [parametrii de proiecție](../../js/projection.js) crește doar înălțimea de suspendare a titlului principal, unitatea fiind înălțimea glifei.
- `SWEEP` controlează propagarea plierilor. `PULL`, `DUST` și `CLOCK` controlează forțele și particulele de pe partea apropiată de iconiță, revenind la zero la repaus.
- Sigla și descrierea tridimensională suportă inițializarea paralelă; după stabilizarea parametrilor, se oprește comiterea. La dezactivarea efectelor dinamice, ieșirea din viewport sau pierderea dispozitivului, se restabilesc glifa ascunsă și descrierea completă.
