# Comharra focail tríthoiseach i sioncronú leis an siombail

Comhroinníonn sé le hocn phríomha an t-uidhe WebGPU, ionchur péinteora agus ciorcal fráma. Déanann an clómharca agus an cur síos líníú comhghreách stóc ar stóc; ar dtús, cuirtear línte díláine ar an mbunscaradán dhéthoiseach; fanann an bunscaradán in áit, agus ardaítear an páidéar mhuine agus an fhráma tríthoiseach uachtarach níos airde ar chnámhán folamh, ansin leochán mall as céim. Nuair a n-imeann an cruth ar a shuíomh bunaidh, scáthóidh an bunscaradán. Ar mhíniú nó ar thap airig, éiríonn an dá líne ag an suíomh céanna in aghaidh a chéile, agus cuimhneoidh an hocn é.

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

Cuir `--hero-aspect` (an cóimheas léirithe) ar an gcomhra tuismitheach amháin. Iolraítear foinsí SVG an chlómharca i JS trí `?raw`; cuirtear an palett dath agus leithead na stóice tríd an bparaiméadar `theme`; ní úsáidtear `--hero-word` níos mó. Féach [Hero](../../../Hero/i18n/zh/README.md) do leagan amach an teidil agus an chur síos.

- Riailí gríf SVG: glanú gach litir ó chlé go deas isteach san ábhar céanna, caighnigh an litreacha díreach in aice leis an gcontúir seachtrach, comhordanáidí asgo bhithiúla `M/L/H/V/Q/Z` amháin agus seal, ga leathanaí neamh-thuaslagaithe. Úsáid 0%, 55%, 100% grádán tripháirteach ingearach; ar an chéad `<use>`, socraítear tiúchan an mheaisc agus dath an bhalla le `y`; ar an dara, déantar aghaidh an ábhair, dathanna go léir i seacht gharún deachúil.
- Feidhm chomhchruinnithe `track(out, pose)`: scríobhann sí na himill a shainítear i [paraiméadaí aicmhéar](../../../wgpu/draft/letter.js) agus iníonn sí tairseach [réamhaisné 3D](../../../Text3d/i18n/zh/README.md) (0 go 1).
- [Progres an Fhoirmiúcháin](../../js/form.js) is é an glaoch réamhshocraithe `form(out, t)`, áit a bhfuil `t` ina phrogres uileghláireach ó 0 go 1. Má theastaíonn uait comhlánú nó díchomhlánú an deilbhín a leanúint, glaoigh ar an bhfeidhm chomhlánaigh [Feidhm an Chomhlánaigh](../../js/assembly.js) `stack(out, gap, spacer, layer, frame, fill)` agus `assembly(out, time, paper, written = 1)`. Fillteann `assembly` ar `FORM`; má aistrítear é go díreach chuig an réamhráid déanfaidh sí scríobhú a dhéanamh go comhcheangailte. A shonraíonn `written` an t-am nuair a bhíonn an scríobháil déanta.
- Rialaíonn `HATCH` tairseach traslínte na scáile; rialaíonn `GAP` agus `SPACER` spású agus ionghluaiseacht na sraithe meáin; rialaíonn `FRAME` tolt an chnámha fholáigh sa sreath uachtarach gan traslínte; rialaíonn `FILL` príomh-uachtar na h-innse; agus rialaíonn `LAYER` an fad idir aghaidh na litreacha agus an scáil. I [paraiméadair ionsaithe](../../js/projection.js), ní dhéanann `CLEARANCE` ach airde scáthánach an teidil phríomha a mhéadú, i mbeagnas airde litreacha.
- Rialaíonn `SWEEP` an modh a scaipeann scáth. Rialaíonn `PULL`, `DUST` agus `CLOCK` an fórsa agus na grainní ar an taobh atá níos gaire don iocón, agus nuair atá sé ina shost, filleann sé ar nialas.
- Tacaíonn an clómharca agus an cur síos tríthoiseach le túsphróiseas parailéil; stopaíonn sé seoladh nuair a bhíonn na paraiméadri seasmhaithe; nuair a dhíchumasaítear éifeachtaí dinimiciúla, nuair a fhágann tú an feicéad, nó nuair a chailltear an t-uidhe, athchóirithear na gloif chafaideacha agus an cur síos iomlán.
