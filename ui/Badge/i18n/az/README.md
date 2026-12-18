# Sayğac nişanları və vəziyyət kapsullarının üslubları

Tam üslub şüşə mikro həb nişanı (`.Badge`), `.BtnC`/`.BtnP` ilə eyni şüşə səthini (`--bg-ctl`), nazik çərçivəni və yumşaq kölgəni bölüşür; standart olaraq sabit genişlikli rəqəm yazımını tətbiq edir, daxili olaraq adət, əsas rəng, uğur və xəbərdarlıq semantik variantlarına malikdir.

## İstifadə nümunələri

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Üslub siniflərinin izahı

- `.Badge`: Əsas şüşə sayğac həbi (hündürlüyü `20px`), `tabular-nums` sabit genişlikli rəqəmləri aktivdir
- `.Badge.Main`: Əsas rəng konturlu mətn nişanı
- `.Badge.Ok`: Yaşıl konturlu mətn nişanı
- `.Badge.Err`: Qırmızı konturlu mətn nişanı
