# Stilovi brojačkih bedževa i statusnih pilula

Potpuno stilizovana staklena mikro značka u obliku pilule (`.Badge`), deli staklenu podlogu (`--bg-ctl`), tanki okvir i blage senke sa `.BtnC`/`.BtnP`, podrazumevana monospacirana tipografija brojeva, sa ugrađenim varijantama za standardno, glavno, uspešno i upozoravajuće značenje.

## Кључне тачке за интеграцију

Након увоза стилова, додајте `Badge` на чвор бројања. При ажурирању броја директно мењајте текст, а при промени стања мењајте класе попут `Ok`, `Err` — без иницијализације и претплате. Када стање изражавате бојом, истовремено задржите и текстуални опис.

## Primeri korišćenja

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Objašnjenje stilskih klase

- `.Badge`: osnovna staklena brojačka značka u obliku pilule (visine `20px`), aktivira `tabular-nums` monospacirane brojeve
- `.Badge.Main`: oznaka sa tekstom i obrubom u glavnoj boji
- `.Badge.Ok`: oznaka sa tekstom i zelenim obrubom
- `.Badge.Err`: oznaka sa tekstom i crvenim obrubom
