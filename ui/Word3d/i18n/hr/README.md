# Trodimenzijski logotip sinkroniziran s ikonicom

Dijeli WebGPU uređaj, ulaz pokazivača i petlju okvira s glavnom ikonom. Znak i kratak opis sinkronizirano se crtaju potej po potej: prvo se dijagonalne crte rasporede na dvodimenzionalnoj podlozi; podloga ostaje na mjestu, srednji sloj i viši gornji trodimenzionalni okvir podižu se šupljom kosturom, zatim se s vremenskim pomakom sporo upumpava tekućina. Kad se solidni elementi vrate na izvorno mjesto, podloga se izblijeda. Leptanjem ili dodirom bilo kojeg reda, oba reda na istoj poziciji zajedno osciliraju, a ikona se pritom zaokrene.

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

Na roditeljskom kontejneru postavlja se samo `--hero-aspect` (omjer širine i visine vidnog polja). SVG izvorni kod znaka uvozi se u JS putem `?raw`, paleta boja i debljina crta prolaze kroz parametar `theme`; `--hero-word` se više ne koristi. Postavke tipografije naslova i opisa vidi [Hero](../../../Hero/i18n/zh/README.md).

- Zahtjevi za SVG glifove: sva slova spajaju se lijevo udesno u istu putanju, kontri prilate uz vanjsku konturu, koriste se isključivo apsolutne koordinate `M/L/H/V/Q/Z` s zatvaranjem, vodoravni opsezi se međusobno ne preklapaju. Koristi se vertikalna bojena degradacija s triju boja na 0 %, 55 % i 100 %; prva upotreba `<use>` parametrom `y` određuje debljinu stiskanja i boju bočnih zidova, druga crtava lice slova, a sve boje se navode u šestocifrenom heksadecimalnom zapisu.
- Sinkronizacijska funkcija `track(out, pose)` upisuje ofsete definirane u [parametrima glifova](../../../wgpu/draft/letter.js) i vraća napredak [3D opisa](../../../Text3d/i18n/zh/README.md) (od 0 do 1).
- [Napredak oblikovanja](../../js/form.js) zadano poziva `form(out, t)`, pri čemu `t` predstavlja ukupni napredak od 0 do 1. Kada treba pratiti sastavljanje ili rastavljanje ikona, pozivaju se [funkcije sastavljanja](../../js/assembly.js) `stack(out, gap, spacer, layer, frame, fill)` i `assembly(out, time, paper, written = 1)`. `assembly` vraća `FORM`, a izravnim prijenosom u uvod postiže se sinkrono pisanje; `written` određuje trenutak dovršavanja pisanja.
- `HATCH` kontrolira napredak šrafura podloge, `GAP` i `SPACER` kontroliraju razmak prostirki i dolijevanje u srednjem sloju, `FRAME` kontrolira debljinu šupljeg okvira gornjeg sloja bez šrafura, `FILL` kontrolira razinu glavne tekućine, a `LAYER` kontrolira udaljenost površine teksta od podloge. Parametar `CLEARANCE` u [parametrima projekcije](../../js/projection.js) povećava samo visinu lebdenja glavnog naslova, izraženu u visinama znakova.
- `SWEEP` upravlja propagacijom savijenih površina. `PULL`, `DUST` i `CLOCK` upravljanjaju silama i česticama na strani bliže ikonici;
- Znak i trodimenzionalni opis podržavaju paralelnu inicijalizaciju; nakon stabilizacije parametara slanje se zaustavlja. Isključivanjem dinamičkih efekata, izlaskom iz vidnog polja ili gubitkom uređaja vraćaju se skriveni glifovi i puni opis.
