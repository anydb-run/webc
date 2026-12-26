# Ikonoarekin sinkronizatutako logotipo 3D

Ikono nagusiarekin WebGPU gailua, errenkada-sarrera eta marko-zikloa partekatzen ditu. Logotipoa eta laburpena gertaera berean marraka-marraka marrazten dira: lehenik, 2D oinarri-izkian lerro diagonalak jartzen dira; oinarri-izkia bere tokian mantentzen da, ertze-geruko tarteko-erramaketaak eta goiko 3D marko altuagoak huts-gerunez altxatzen dira, eta gero, aldizkatuta eta motelki, likidoa injezatzen da. Elementu solidoak beren tokira itzultzen direnean, oinarri-izkia ezabatzen da. Lerro batean edozein puntuan mantenduz edo sakatuz, bi lerroek posizio berean goian-behera mugitzen dira, eta ikonoak berez itxuratu egiten du.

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

Goin-daimean `--hero-aspect` bakarrik ezarri behar da (eremuaren zabalera-altuera erlazioa). Logotipoaren SVG iturri-kodea `?raw` bidez JS-n inportatzen da; kolore-eskema eta lerro-zabalera `theme` parametroaren bidez pasatzen dira, eta `--hero-word` ez da gehiago erabiltzen. Izenburuaren eta laburpenaren maizketak [Hero](../../../Hero/i18n/zh/README.md) dokumentuan ikus daitezke.

- SVG glifo-eredua: letra guztiak ezkerraldeko aldetik eskuinaldeko aldera bide bakar batean bateratu, glifo-barneak kanpo-konturua ondo jarraituz, soilik koordenatu absolutuak `M/L/H/V/Q/Z` erabiliz eta itxita, maila horizontalean elkarren artean gainetik ez igarotzen. %0, %55, %100 gradiente bertikala hiru kolorekin erabili; lehen `<use>`-an `y` erabiliz presio-lurpina eta alde-berpina zehaztu, bigarrena glifo-aurkia marrazteko, kolore guztiak sei digituko hamasei oinarrikoak izan.
- Sinkronizazio funtzioa `track(out, pose)`-k: [Letra-marka parametroak](../../../wgpu/draft/letter.js)-n definitutako desplazamenduak idazten ditu, eta [Ikuspegi estereoskopikoaren laburpena](../../../Text3d/i18n/zh/README.md) aurrerapena itzultzen du (0-tik 1-ra).
- [Moldea aurrerapena](../../js/form.js)-k lehenetsiz `form(out, t)` deitzen du, non `t` 0-tik 1-ra doan ordez aurrerapena den. Ikonoaren muntaketa edo deskonposaketa jarraitu behar denean, [Muntaje funtzioa](../../js/assembly.js)-ri deitu: `stack(out, gap, spacer, layer, frame, fill)` eta `assembly(out, time, paper, face, written = 1)`. `assembly`-k `FORM` itzultzen du; laburpenei zuzenean pasatuz idazketa sinkronizatu daiteke, eta `written`-ek idazketaren amaiera-unea zehazten du.
- `HATCH`-ek oin-irudiaren diagonaleen aurrerapena kontrolatzen du, `GAP`-k eta `SPACER`-ek ertzeruko gomaketen arteko distantzia eta likido-injezioa kontrolatzen dituzte, `FRAME`-k diagonalarik gabeko goiko geruzaren huts eskelearen lodiera kontrolatzen du, `FILL`-ek likido-azal nagusia kontrolatzen du, eta `LAYER`-ek letra-azala eta oin-irudia arteko distantzia kontrolatzen du. [Proiekzio parametroak](../../js/projection.js)-n, `CLEARANCE`-k nagusi izenburuaren flotazio-altuera soilik igotzen du; neurua letra-altuera da.
- `SWEEP` apaltzearen hedapena kontrolatzen du. `PULL`, `DUST` eta `CLOCK` nabarmenaren alboan indarrak eta partikulak kontrolatzen dituzte; geldian zerora itzultzen dira.
- Logotipoa eta laburpen 3D-a paraleloki abiarazten dira; parametroak egonkortzen direnean bidalketak gelditzen dira; efektu dinamikoak desgiratzen badira, bistaratze-tik irten badira edo gailua galdu bada, ezkutatutako glifoa eta laburpen osoa berreskuratzen dira.
