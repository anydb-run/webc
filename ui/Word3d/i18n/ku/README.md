# Nîşana nav a sê-alî yê bi îkonê ve hevbeş

Bi îkona sereke re cîhaza WebGPU, wergirtina nîşanderê û geriya çarçoveyê hevpar e. Navnîşan û kurtayî bi heman demî serê hev xêzkirin dibin, pêşî ser bingeha du-pêlî xêgên şewe tên belavkirin; bingeh li cihê xwe dimîne, parzeya navendî û çerçoveya sereke ya sê-pêlî ya bilindtir bi xweşka vala hêdî bilind dibin, paşê di demên cuda de bi hêdî şilî tên danîn. Dema cism vedigere cihê xwe, bingeh rûnake dibe. Heke li ser her rêzekê hilgirtin an hêdî lê bixwinin, du rêzek li cihê heman bi hev re hêlîna dikin, û ikon jî bi vî awayî vedire.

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

Di kampa dayîk de tenê `--hero-aspect` (rêjeya firehî û bejnaha çarçoveyê) deynein. Sûraçîna SVG ya nîşanê bi `?raw` di JS de tê birîn; reng û stûrîya xêzê bi parametera `theme` tê dayîn, `--hero-word` êdî nayê bikaranîn. Ji bo rêzeya sernav û kurtasê li [Hero](../../../Hero/i18n/zh/README.md) binihêrin.

- Şertên xeta nivîsê ya SVG: hemû harf ji çep ber rastê di nav heman rê de tevbinîn, qefên navxweyî bi nêzîkî li ser rûyê derve didin, tenê koordînata mutleq `M/L/H/V/Q/Z` bikar bînin û bigirin, herêmên asayî hevdu nagirin. Gradienta berhevkirina sê rengan a 0%, 55%, 100% bikar bînin; yekem `<use>` bi `y` qalindahiya pêçandî û rengê dîwallên alî diyar dike, duyemî rûyê harfê dihêle, hemû reng bi heksadesîmala şeş hejmaran.
- Fonksiyona senkrone `track(out, pose)`: Guherîna cihê (offset) ya ku [parametreyên nîşana tîpê](../../../wgpu/draft/letter.js) pênaseyî dike dinivîse, û pêşveçûna [pêşkêşana sê-alî](../../../Text3d/i18n/zh/README.md) (ji 0 heta 1) vedigerîne.
- [Pêşveçûna teşeyî](../../js/form.js) wekî jêre `form(out, t)` vedixe, ku `t` pêşveçûna giştî ya ji 0 heta 1 e. Dema ku hewcedarî mebestîn an veqetandina nîşanan hebe, [fonksiyona mebestîn](../../js/assembly.js) `stack(out, gap, spacer, layer, frame, fill)` û `assembly(out, time, paper, face, written = 1)` bixwîne. `assembly` `FORM` vedigerîne; rasterast bide pêşkêşan da ku nivîsandin bi awayê senkrone çalak bibe, `written` jî dema dawîbûna nivîsandinê diyar dike.
- `HATCH` pêşveçûna xêzên kûştar ên meşqê kontrol dike, `GAP` û `SPACER` navbera padên qatê navendî û şilandina wê kontrol dikin, `FRAME` qalindahiya çarçoveya vala ya qatê jorîn ê bê xêzkirî kontrol dike, `FILL` rûyê sereke yê şilekî kontrol dike, `LAYER` dûrahiya nûmaran ji meşqê kontrol dike. Di [parametreyên projeyê](../../js/projection.js) de, `CLEARANCE` tenê bejnahiyê belavbûna sernavê sereke zêde dike; yekeyê wê bilindahiya tîpê ye.
- `SWEEP` belavbûna qulîlan kontrol dike. `PULL`, `DUST` û `CLOCK` hêz û behdarên li aliyê nêzî nîşanê kontrol dikin; di rewşa sechê de sifir dibin.
- Nîşan û kurtasê 3D destûra destpêkirina paralel dide; piştî parameteran aram bûn, şandin rawirîne; dema bandorên dînamîk birin, ji çarçoveyê derketin an amûr winda bû, glîfên veşartî û kurtasê temamê vegerîne.
