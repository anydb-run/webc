# Trojrozmerný slovný znak synchronizovaný s ikonou

Zdieľa s hlavnou ikonou zariadenie WebGPU, vstup ukazovateľa aj cyklus snímkov. Logotyp a úvodný popis sa synchronne kreslia čiara po čiare; najprv sa na 2D podklad nanášajú šikmé čiary, podklad zostane na svojom mieste, stredná vrstva a vyššia horná priestorová konštrukcia sa zdvihnú v podobe dutých kostier, následne s časovým posunom sa do nich pomaly napĺňa tekutina. Keď sa pevné prvky vrhnú späť na pôvodné miesto, podklad sa vybledne. Prejdenie myšou alebo krátky dotyk na ľubovoľný riadok spôsobí, že obidva riadky sa v rovnakej pozícii synchronne vlnia a ikona sa pritom nakloní.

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

V rodičovskom kontejnere nastavte iba `--hero-aspect` (pomer strán viditeľného okna). Zdroj SVG logotypu sa importuje do JS pomocou `?raw`; farebné schémy a hrúbky línií sa predávajú cez parameter `theme`, `--hero-word` sa už nepoužíva. Formátovanie nadpisu a úvodného popisu pozri [Hero](../../../Hero/i18n/zh/README.md).

- Požiadavky na SVG glyfy: všetky písmená zľava doprava zlúčené do jednej cesty, vnútorné priestory hneď za vonkajším obrysom, používajte iba absolútne súradnice `M/L/H/V/Q/Z` a cestu uzavrite, horizontálne rozsahy sa navzájom neprekrývajú. Použite trojfarebný vertikálny gradient pri 0 %, 55 % a 100 %; prvý `<use>` pomocou `y` určuje hrúbku extrudovania a farbu bočnej steny, druhý vykresľuje čelnú plochu písmena, pričom všetky farby sú v šesťmiestnom hexadecimálnom zápise.
- Synchronizačná funkcia `track(out, pose)`: zapisuje posun definovaný v [parametroch znakov](../../../wgpu/draft/letter.js) a vráti priebeh [3D úvodu](../../../Text3d/i18n/zh/README.md) (od 0 do 1).
- [Priebeh formovania](../../js/form.js) predvolene volá `form(out, t)`, kde `t` je celkový priebeh od 0 do 1. Pri potrebe sledovať montáž alebo demontáž ikony sa volajú [funkcie montáže](../../js/assembly.js) `stack(out, gap, spacer, layer, frame, fill)` a `assembly(out, time, paper, face, written = 1)`. `assembly` vráti `FORM`, ktorý stačí predať úvodu pre synchronizované písanie; `written` určuje okamih dokončenia.
- `HATCH` riadi priebeh šrafovania podkladu, `GAP` a `SPACER` riadia medzeru podložky strednej vrstvy a plnenie tekutinou, `FRAME` riadi hrúbku dutého rámca hornej vrstvy bez šrafovania, `FILL` riadi hlavnú hladinu a `LAYER` riadi vzdialenosť povrchu znaku od podkladu. V [projekčných parametroch](../../js/projection.js) `CLEARANCE` zvýši iba výšku levitácie hlavného nadpisu, v jednotkách výšky znaku.
- `SWEEP` riadi šírenie lomených plôch. `PULL`, `DUST` a `CLOCK` riadia silu a častice na strane bližšie k ikone, pri pokoji sa vynulujú.
- Logotyp a priestorový úvodný popis podporujú súbežnú inicializáciu; po ustálení parametrov sa odosielanie zastaví. Pri vypnutí dynamických efektov, odchode z viditeľného okna alebo strate zariadenia sa obnovia skryté glyfy a úplný úvodný popis.
