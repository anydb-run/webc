# İkona ilə sinxronlaşan həcmli söz nişanı

Əsas ikonla WebGPU cihazını, işarəçi girişini və kadr dövrünü ortaq istifadə edir. Simvol və təqdimat sinxron şəkildə xətdən xətdə çəkilir; əvvəlcə ikiölçülü eskizdə diaqonal xətlər qoyulur, eskiz yerində qalır, orta qat tərpəyi və daha yüksək yuxarı qat üçölçü çərçivəsi boş şəkəstəngilə qalxır, sonra növbə ilə yavaşca məhlul tətbiq olunur. Bərk hissələr yerinə düşərkən eskiz solur. İstənilən sətir üzərində dayanma və ya yüngül toxunma zamanı iki sətirin eyni mövqeləri birlikdə dalğalanır, ikon da buna uyğun əyilir.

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

Ata konteynerdə yalnız `--hero-aspect` (viewbox en-ölçü nisbəti) təyin olunur. Simvol SVG mənbə kodu `?raw` vasitəsilə JS-də daxil edilir, rəng sxemi və xətt qalınlığı `theme` parametri ilə ötürülür, `--hero-word` artıq istifadə olunmur. Başlıq və təqdimatın qrafik tərtibi [Hero](../../../Hero/i18n/zh/README.md) bölməsində göstərilir.

- SVG glif tələbləri: Bütün hərflər soldan sağa eyni bir yol üzərində birləşdirilir, daxili konturlar xarici konturu yaxından izləyir, yalnız mütləq koordinatlar `M/L/H/V/Q/Z` istifadə olunur və yol bağlanır, üfüqi diapazonlar bir-birinə çata bilməz. 0%, 55% və 100% üçrəngli şaquli qradient istifadə olunur; birinci `<use>` `y` ilə xaricə çıxarma qalınlığını və yan divar rəngini təyin edir, ikincisi üz rəngini çəkir, bütün rənglər altı rəqəmli hexadesimal formata uyğun olur.
- Sinxron funksiya `track(out, pose)`：[Yazı işarəsi paramətlərində](../../../wgpu/draft/letter.js) təyin olunan ofsetləri yazır, [üçölçülü təqdimatın](../../../Text3d/i18n/zh/README.md) irəliləməsini (0-dan 1-ə) qaytarır.
- [Formalaşma irəliləməsi](../../js/form.js) defolt olaraq `form(out, t)` çağırır, burada `t` 0-dan 1-ə qədər ümumi irəliləmədir. İkonun quraşdırmasını və ya sökməsini izləmək lazımdırsa, [quraşdırma funksiyasını](../../js/assembly.js) `stack(out, gap, spacer, layer, frame, fill)` və `assembly(out, time, paper, face, written = 1)` çağırın. `assembly` `FORM` qaytarır, onu birbaşa təqdimata vermək sinxron yazmağı təmin edir, `written` isə yazının bitmə anını müəyyən edir.
- `HATCH` eskiz diaqonal xət irəliləməsini idarə edir, `GAP` və `SPACER` orta qat segmantı məsafəsi ilə maye doldurmasını tənzimləyir, `FRAME` diaqonal xətə malik olmayan üst qatın boş çərçivə qalınlığını idarə edir, `FILL` əsas maye səthini, `LAYER` isə yazı səthi ilə eskiz arasındakı məsafəni tənzimləyir. [Proyeksiya paramətlərindəki](../../js/projection.js) `CLEARANCE` yalnız əsas başlığın yüzsüyən hündürlüyünü artırır, vahidi hərif hündürlüyüdür.
- `SWEEP` qatlama yayılmasını idarə edir. `PULL`, `DUST` və `CLOCK` ikona yaxın tərəfdəki qüvvələri və hissəcikləri idarə edir; sükütdə sıfıra qaytarılır.
- Simvol və üçölçü təqdimat paralel inicializasiyanı dəstəkləyir, parametrlər sabitləşdikdən sonra göndəriş dayandırılır; dinamik effektlər söndürüldükdə, viewport-dan çıxanda və ya cihaz itəndə gizli gliflər və tam təqdimat bərpa olunur.
