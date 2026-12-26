# Trodimenzionalni wordmark sinhronizovan sa ikonom

Deluje zajedno sa glavnom ikonom — isti WebGPU uređaj, ulaz pokazivača i petlja okvira. Značka i opis crtaju se istovremeno potez po potez: prvo se na dvodimenzionalnu podlogu nanose dijagonalne šrafure; podloga ostaje na mestu, srednji sloj potplata i viši gornji 3D okvir podižu se kao šuplji skeleti, zatim usleda razmaknuto polako ulivanje. Kada puno telo povrati na početnu poziciju, podloga se postepeno istopi. Prevođenjem ili dodirivanjem bilo kog reda, oba reda zajedno pulsiraju na istoj poziciji, a ikona se prateći to naginje.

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

Na roditeljskom kontejneru podesava se samo `--hero-aspect` (omjer širine i visine vidnog polja). Izvorni kod SVG značke uvozi se u JS preko `?raw`, paleta boja i debljina linija prenose se preko `theme` parametra; `--hero-word` se više ne koristi. Formatiranje naslova i opisa vidi u [Hero](../../../Hero/i18n/zh/README.md).

- Zahtevi za SVG glifove: sva slova se od leva nadesno spajaju u jedan put, kontrform prati spoljašnju konturu, koriste se isključivo apsolutne koordinate `M/L/H/V/Q/Z` i zatvaraju se, a horizontalni opsezi međusobno se ne preklapaju. Koristi se trobojni vertikalni gradijent sa 0%, 55% i 100%; prvo `<use>` uz `y` određuje debljinu ekstruzije i boju bočnih zidova, drugo iscrtava lice slova, a sve boje se navode šestocifrenom heksadeecimalnom predstavlom.
- Sinhrona funkcija `track(out, pose)`: upisuje pomeraje koje definišu [parametri glifova](../../../wgpu/draft/letter.js) i vraća napred [trodimenzionalnog pregleda](../../../Text3d/i18n/zh/README.md) (od 0 do 1).
- [Napred formiranja](../../js/form.js) podrazumevano poziva `form(out, t)`, gde je `t` ukupni napred od 0 do 1. Kada je potrebno da prati sklapanje ili rasklapanje ikonice, poziva se [funkcija sklapanja](../../js/assembly.js) `stack(out, gap, spacer, layer, frame, fill)` i `assembly(out, time, paper, face, written = 1)`. `assembly` vraća `FORM`, koji se direktno prosleđuje pregledu za sinhrono pisanje; `written` određuje trenutak završetka pisanja.
- `HATCH` kontiše napred šrafura na podlozi, `GAP` i `SPACER` kontišu razmak podloške u srednjem sloju i punjenje, `FRAME` kontiše debljinu šupljeg okvira gornjeg sloja bez šrafura, `FILL` kontiše nivo glavne tečnosti, `LAYER` kontiše udaljenost glifova od podloge. `CLEARANCE` u [parametrima projekcije](../../js/projection.js) povećava samo visinu lebdenja glavnog naslova, u jedinicama visine glifa.
- `SWEEP` kontroliše širenje preloma površina. `PULL`, `DUST` i `CLOCK` kontrolišu sile i zrnca na strani okrene ka ikonici; u stanju mirovanja sve se vraća na nulu.
- Značka i 3D opis podržavaju paralelnu inicijalizaciju; nakon stabilizacije parametara slanje se obustavlja. Kada se isključe dinamički efekti, element izađe iz vidnog polja ili se uređaj izgubi, povlači se skriveni oblik i puni opis.
