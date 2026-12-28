# A ikonhoz szinkronizált 3D szólogó

A főikonnal megoszlik a WebGPU-eszköz, a mutatóbemenet és a keretciklus. A logó és a leírás szinkronban, vonalanként húzódik: először a 2D alvázra ferde srafkázást rajzol; az alváz az eredeti helyén marad, a középső rétegbetét és a magasabb felső háromdimenziós keret üres vázként emelkedik, majd időzített sorrendben lassan folyadékot juttat. Amikor a szilárd elemek visszaesnek az eredeti helyükre, az alváz elhalványul. Ha bármelyik sorra lebegünk vagy érintjük, a két sor azonos pozícióiban együttesen hullámzik, az ikon pedig ehhez alkalmazkodva elfordul.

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

A szülőkonténeren csak a `--hero-aspect` (arány) értékét állítjuk be. A logó SVG forráskódját a `?raw` paraméterrel importáljuk JavaScriptben, a színek és a vonalszélesség a `theme` paraméteren keresztül adódnak, a `--hero-word`-t pedig már nem használjuk. A cím és a rövid leírás elrendezését lásd: [Hero](../../../Hero/i18n/zh/README.md).

- SVG betűforma-igények: az összes betűt balról jobbra egyetlen útvonalba integrálják, a betűüreget szorosan a külső körvonalra illesztik, kizárólag abszolút koordinátákkal (`M/L/H/V/Q/Z`) zárnak le, a vízszintes tartományok egymást nem fedik. A 0%, 55%, 100% pozíciókkal háromszínű függőleges gradiens; az első `<use>` a `y` paraméterrel határozza meg a nyomott vastagságot és az oldalfal színét, a második a betűarcot rajzolja, minden szín hatjegyű hexadecimális formában.
- Szinkronizáló függvény `track(out, pose)`: beírja a [betűjel-paraméterek](../../../wgpu/draft/letter.js) által definiált eltolódásokat, visszaadja a [háromdimenziós ismertető](../../../Text3d/i18n/zh/README.md) haladását (0 és 1 között).
- [Formázási előrehaladás](../../js/form.js) alapértelmezetten a `form(out, t)` függvényt hívja meg, ahol `t` a 0 és 1 közötti összesített előrehaladási arány. Ha az ikon összeszerelését vagy szétválasztását kell követni, a [összeszerelési függvények](../../js/assembly.js) közül a `stack(out, gap, spacer, layer, frame, fill)` és az `assembly(out, time, paper, written = 1)` hívandó. Az `assembly` visszatérési értéke `FORM`, amely közvetlenül a bevezető szövegbe adható a szinkronizált íráshoz; a `written` paraméter a felírás készültének időpontját jelöli.
- A `HATCH` az alappirat átlós vonal haladását irányítja, a `GAP` és a `SPACER` a közrétegi tömítőelemek közötti távolságot és a folyadékbejuttatást szabályozza, a `FRAME` az átlós vonal nélküli felső réteg üreges keretének vastagságát irányítja, a `FILL` a fő folyadékszintet szabályozza, a `LAYER` pedig a betűfelület és az alappirat közötti távolságot irányítja. A [vetítési paraméterek](../../js/projection.js) közötti `CLEARANCE` csak a főcím lebegő magasságát növeli, mértékegysége a betűmagasság.
- A `SWEEP` a hajtogatott felületek terjedését szabályozza. A `PULL`, a `DUST` és a `CLOCK` az ikon közelében ható erőket és a részecskék viselkedését irányítja; nyugalmi állapotban nullára csökkennek.
- A logó és a 3D leírás párhuzamos inicializálást támogat, a paraméterek stabilizálódása után a keretbeküldés leáll; a dinamikus effektek kikapcsolása, a kilátás elhagyása vagy az eszköz elvesztése esetén a rejtett írásjelek és a teljes leírás megjelenítése áll vissza.
