# Telpiskais zīmola logotips, sinhronizēts ar ikonu

Dalāto WebGPU ierīci, rādītāja ievadi un kadru ciklu ar galveno ikonu. Vārda zīme un īsais apraksts sinhroni zīmē strīķi pa vienam, sākotnēji uz divdimensiju pamatnes izvietojot diagonāllīnijas; pamatne paliek savā vietā, vidējā slāņa starpliksnis un augstākais augšējais telpiskais rāmis tiek pacelti kā tukši karkasi, pēc tam ar laika nobīdi lēni tiek iesmidzināts šķidrums. Kad cietais elements atgriežas savā vietā, pamatne pakāpeniski izzūd. Vairājoties vai viegli pieskaroties jebkurai rindiņai, divu rindiņu vienas un tās pašas pozīcijas kopā svārstās, un ikona atbilstoši slīpējas.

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

Vecāka konteinera iestatiet tikai `--hero-aspect` (skatīšanas lauka platuma un augstuma attiecība). Vārda zīmes SVG avota kods tiek importēts JS caur `?raw`, krāsu palete un līniju biezums tiek pārsniegti caur `theme` parametru, `--hero-word` vairs netiek izmantots. Virsraksta un apraksta formatējumu skatīt [Hero](../../../Hero/i18n/zh/README.md).

- SVG burtu formu prasības: visi burti no kreisās puses uz labo tiek apvienoti vienā un tajā pašā ceļā, burtu iekšpusē cieši seko ārējam kontūram, izmanto tikai absolūtās koordinātas `M/L/H/V/Q/Z` un aizver ceļu, horizontālie diapazoni savā starpā nesakrīt. Izmanto trīs krāsu vertikālo gradientu ar 0 %, 55 % un 100 %; pirmais `<use>` ar `y` norāda preses biezumu un sānu sienu krāsu, otrais zīmē burtu seju, visas krāsas ar sešu ciparu heksa kodu.
- Sinhronizācijas funkcija `track(out, pose)`: raksta [glifu parametru](../../../wgpu/draft/letter.js) definēto nobīdi un atgriež [telpiskā kopsavilkuma](../../../Text3d/i18n/zh/README.md) progressu (no 0 līdz 1).
- [Formēšanas progress](../../js/form.js) pēc noklusēšanas izsauk `form(out, t)`, kur `t` ir kopējais progress no 0 līdz 1. Ja ir nepieciešams sekot ikonu montāžai vai demontāžai, izsauk [montāžas funkcijas](../../js/assembly.js) `stack(out, gap, spacer, layer, frame, fill)` un `assembly(out, time, paper, written = 1)`. `assembly` atgriež `FORM`, ko var tieši nodot ievadā, lai sinhronizētu rakstīšanu; `written` norāda brīdi, kad rakstīšana ir pabeigta.
- `HATCH` kontrolē apakšskices diagonāllīniju progressu, `GAP` un `SPACER` kontrolē vidējā slāņa starplikas attālumu un šķidruma injicēšanu, `FRAME` kontrolē augšējā slāņa tukšā karkasa biezumu bez diagonāllīnijām, `FILL` kontrolē galvenā šķidruma līmeni, `LAYER` kontrolē attālumu starp glifa virsmu un apakšskici. [Projekcijas parametru](../../js/projection.js) sadaļā `CLEARANCE` tikai palielina galvenā nosaukuma pakārtas augstumu, un mērvienība ir glifa augstums.
- `SWEEP` kontrolē salaušanas izplatīšanos. `PULL`, `DUST` un `CLOCK` kontrolē ikona tuvākajā pusē iedarbojamos spēkus un daļiņas; miera stāvoklī tie atgriežas nullei.
- Vārda zīme un telpiskais apraksts atbalsta paralēlu inicializāciju; pēc parametru nostabilizēšanās apstrāde tiek apturēta; dinamisko efektu izslēgšanas, skatīšanas lauka atstāšanas vai ierīces zaudēšanas gadījumā tiek atjaunota slēptā glifforma un pilnais apraksts.
