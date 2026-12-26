# Tridimenzionalni logotip, usklajen z ikono

Deluje na isti WebGPU napravi, vhodu kazalke in zanki okvirov kot glavna ikona. Logotip in opis se sinhrono risata poteza za potezo: najprej se na dvojdimenzionalno podlago razporedijo poševne črte; podlaga ostane na svojem mestu, srednja podloga in višji zgornji tridimenzionalni okvir se dvignejo kot votli okostnjak, nato pa v zamaknjem zaporedju počasi sledi polnjenje s tekočino. Ko trdne oblike spadejo nazaj na svoje mesto, podlaga zbledi. Če kazalec lebdi ali se dotakne poljubne vrstice, se obe vrstici na enakih mestih skupaj dvignejo in spustijo, ikona pa se ustrezno nagne.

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

V staršem odjemalniku nastavite samo `--hero-aspect` (razmerje širine in višine vidnega okvirja). Vir SVG logotipa se uvozi v JS prek `?raw`, barve in debelina črt pa se prenesejo prek parametra `theme`; `--hero-word` se ne uporablja več. Razporeditev naslova in opisa glejte v [Hero](../../../Hero/i18n/zh/README.md).

- Zahteve za oblike SVG črk: vse črke so od leve proti desni združene v eno pot, notranje odprtine tesno sledijo zunanji konturi, uporabljene so samo absolutne koordinate `M/L/H/V/Q/Z` in pot je zaprta, vodoravna območja pa se ne prekrivajo. Uporabite trirazredni navpični preliv s postavitvami 0 %, 55 % in 100 %; prvi `<use>` določa `y` za debelino stiskanja in barvo stranske stene, drugi pa nariše obraz črke. Vse barve so podane v obliki šestih hexadeciMskih znakov.
- Sinhrona funkcija `track(out, pose)`: zapiše odmike, definirane v [parametri glife](../../../wgpu/draft/letter.js), in vrne napredek [3D pregleda](../../../Text3d/i18n/zh/README.md) (od 0 do 1).
- [Napredek oblikovanja](../../js/form.js) privzeto kličete s funkcijo `form(out, t)`, kjer `t` pomeni skupni napredek od 0 do 1. Ko morate slediti sestavljanju ali razstavljanju ikone, kličete [funkciji sestavljanja](../../js/assembly.js) `stack(out, gap, spacer, layer, frame, fill)` in `assembly(out, time, paper, face, written = 1)`. `assembly` vrne `FORM`, ki ga neposredno posredujete pregledu za sinhronizirano pisanje; `written` določi trenutek dokončanja pisanja.
- `HATCH` krmili napredek poševnic osnutka, `GAP` in `SPACER` krmilita presledki razločevala ter vbrizg tekočine v srednjem sloju, `FRAME` krmili debelino votlega okvaja zgornjega sloja brez poševnic, `FILL` krmili glavno raven tekočine, `LAYER` krmili razdaljo med površino glife in osnutkom. Parametr `CLEARANCE` v [parametri projekcije](../../js/projection.js) samo poveča višino lebdenja glavnega naslova; enota je višina znaka.
- `SWEEP` krmili širjenje gub. `PULL`, `DUST` in `CLOCK` krmilijo sile in delčke na strani, bližji logotipu; v mirnem stanju padejo na nič.
- Logotip in tridimenzionalni opis podpirata vzporedno inicializacijo; ko parametri dosežejo stabilnost, se oddajanje ustavi. Ob izklopu animiranih učinkov, zapustitvi vidnega polja ali izgubi naprave se povrnejo skriti znaki in celoten opis.
