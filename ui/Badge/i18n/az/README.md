# Sayğac nişanları və vəziyyət kapsullarının üslubları

Təmənlə minimal üslublu kapsul nişanı (`.Badge`), standart olaraq bərabər genişlikli rəqəm tərtibatı; daxili olaraq adi, əsas rəng, uğur və xəbərdarlıq semantik variantları daxildir.

## İstifadə nümunələri

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Üslub siniflərinin izahı

- `.Badge`: Əsas boz rəngli, yumru künclü sayğac kapsulu; `tabular-nums` bərabər genişlikli rəqəmləri aktivləşdirir
- `.Badge.Main`: Əsas mavi rəngli, yüngül şəffaf vəziyyət nişanı
- `.Badge.Ok`: Yaşıl rəngli, yüngül şəffaf müsbət nişan
- `.Badge.Err`: Qırmızı rəngli, yüngül şəffaf xəbərdarlıq nişanı
