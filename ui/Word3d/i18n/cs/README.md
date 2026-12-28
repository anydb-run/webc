# Prostorový logotyp synchronizovaný s ikonou

Sdílí s hlavní ikonou WebGPU zařízení, vstup ukazovátkem a kolo snímků. Logotyp a krátký popis se synchronně kreslí tah po tahu: nejprve se na dvourozměrný podklad nanášejí šikmé linky; podklad zůstává na místě, střední podložka a vyšší horný trojrozměrný rám se zvedají jako dutá kostra, pak se s časovým posunem pomalu doplňují tekutinou. Když pevná tělesa spadnou zpět na místo, podklad vybledne. Při najetí kurzorem nebo klepnutí na libovolný řádek se oba řádky na stejných pozicích spolu pohybují a ikona se odpovídajícím způsobem nakloní.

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

Na rodičovském kontejneru se nastavuje pouze `--hero-aspect` (poměr stran viewportu). Zdrojový kód SVG logotypu se importuje do JS přes `?raw`, barevné schéma a tloušťka čar se přecházejí parametrem `theme`, `--hero-word` se již nepoužívá. Sazba titulku a krátkého popisu viz [Hero](../../../Hero/i18n/zh/README.md).

- Požadavky na SVG glyfy: Všechna písmena se zleva doprava sloučí do jedné cesty, písmenné otvory těsně sousedí s vnější konturou, používají se pouze absolutní souřadnice `M/L/H/V/Q/Z` a cesta je uzavřená; horizontální rozsahy se navzájem nepřekrývají. Používá se tříbarevný svislý gradient se zastaveními 0 %, 55 % a 100 %; první `<use>` pomocí `y` určuje tloušťku extruze a barvu bočních stěn, druhý vykreslí čelní plochu, barvy vždy v šestimístném hexadecimálním zápisu.
- Synchronizační funkce `track(out, pose)`: zapisuje posuny definované [parametry glyfů](../../../wgpu/draft/letter.js) a vrací pokrok [3D popisu](../../../Text3d/i18n/zh/README.md) (0 až 1).
- [Progres tvarování](../../js/form.js) – výchozí volání: `form(out, t)`, kde `t` je celkový postup od 0 do 1. Pokud je třeba sledovat sestavení nebo rozebrání ikony, volají se [sestavovací funkce](../../js/assembly.js) `stack(out, gap, spacer, layer, frame, fill)` a `assembly(out, time, paper, written = 1)`. `assembly` vrací `FORM`, který lze předat přímo do úvodu pro synchronizované psaní; `written` určuje moment dokončení.
- `HATCH` řídí pokrok diagonálních linek na podkladu, `GAP` a `SPACER` řídí rozteč mezivrstvy a vstřikování, `FRAME` řídí tloušťku dutého rámu horní vrstvy bez diagonálních linek, `FILL` řídí hlavní hladinu, `LAYER` řídí vzdálenost znaku od podkladu. V [projekčních parametrech](../../js/projection.js) `CLEARANCE` zvýšuje pouze visutou výšku hlavního nadpisu, jednotkou je výška znaku.
- `SWEEP` ovládá šíření skládacích ploch. `PULL`, `DUST` a `CLOCK` ovládají síly a částice na straně blízké ikoně; v klidu klesají na nulu.
- Logotyp a trojrozměrný krátký popis podporují paralelní inicializaci, po ustálení parametrů se odesílání zastaví; při vypnutí dynamických efektů, opuštění viewportu nebo ztrátě zařízení se obnoví skryté glyfy a plný popis.
