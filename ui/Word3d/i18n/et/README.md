# Ikooniga sünkroonitud ruumiline logomärk

Jagab peamisega WebGPU seadet, näitjasisendit ja kaadritsüklit. Logo ja lühikirjeldus joonistavad sünkroonis joon-joone kaupa: esmalt laotatakse kahtmõõtmelisele alusversioonile diagonaaljooni; alusversioon jääb oma kohale, keskne vahekiht ja kõrgem ruumiline ülemraam tõstetakse tühja raamistiku kujul üles, seejärel viiakse vedelikku sisse aeglaselt, ajalistes vaheetetes. Kui tahke vorm tagasi oma kohale langeb, alusversioon kaob välja. Mis tahes rida kohale viimisel või puudutamisel kaks rida sama asukohas liiguvad koos üles-alla, logo pöördub vastavalt.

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

Lisakonteinerile määratakse ainult `--hero-aspect` (vaateakna laius-kõrgus suhe). Logo SVG allikakood impertseeritakse JS-is `?raw` kaudu, värvid ja joone laius edastatakse `theme` parameetriga; `--hero-word` ei kasuta enam. Pealkirja ja lühikirjelduse paigutuse leiate artiklist [Hero](../../../Hero/i18n/zh/README.md).

- SVG glüüfi nõuded: kõik tähe tähestikupäine vasakult paremale ühendatakse samasse polünooni, tähe sisekujud jäävad väliskontuurile tihedalt, kasutatakse ainult absoluutseid koordinaate `M/L/H/V/Q/Z` ja suletud polügonid, horisontaalsed vahemikud ei kattu omavahel. Kasutatakse 0%, 55%, 100% kolmevärvilist vertikaalset gradienti; esimene `<use>` määrab `y` abil pressitud paksuse ja küljeseina värvi, teine joonistab tähe pinna, värvid kirjutatakse 6-kohaste kuutekümendahiliste kujul.
- Sünkroonfunktsioon `track(out, pose)`: kirjutab [glyffi parameetrites](../../../wgpu/draft/letter.js) defineeritud nihed ja tagastab [ruumilise ülevaate](../../../Text3d/i18n/zh/README.md) edasimingu (0 kuni 1).
- [Kujunduse edenemine](../../js/form.js) kutsutakse vaikimisi kujul `form(out, t)`, kus `t` on kogu edenemine 0-st 1-ni. Kui on vaja järgida ikooni kokkupanekut või lahtivõtmist, kutsutakse [kokkupanevad funktsioonid](../../js/assembly.js) `stack(out, gap, spacer, layer, frame, fill)` ja `assembly(out, time, paper, written = 1)`. `assembly` tagastab `FORM`-i, mis saadetakse otse sissejuhatusse, et kirjutus toimiks sünkroonselt; `written` määrab kirjutamise lõpphetke.
- `HATCH` juhib aluskihi kaldujoonte edasiminekut, `GAP` ja `SPACER` juhtivad keskmise kihi vaheliste padjade kaugust ja vedeliku lisamist, `FRAME` juhib kaldujooneta ülemise kihi tühja raamiku paksust, `FILL` juhib peamise vedeliku tasemeid, `LAYER` juhib tähe pinnast aluskihini kaugust. [Projektsiooniparameetrites](../../js/projection.js) olev `CLEARANCE` suurendab ainult pealkirja hõljuvat kõrgust, ühikuna tähekõrgust.
- `SWEEP` juhib painumise levikut. `PULL`, `DUST` ja `CLOCK` juhtivad ikooni poole asuva külje jõudu ja osakesi; rahustuses langevad need nulli.
- Logo ja ruumiline lühikirjeldus toetavad paralleelset initsialiseerimist; parameetrite stabiilsuse korral esitamine peatatakse. Dünaamiliste efektide sulgemisel, vaateväljast lahkumisel või seadme kaotamisel taastatakse varjatud glüfid ja täielik lühikirjeldus.
