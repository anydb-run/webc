# Sayğac nişanları və vəziyyət kapsullarının üslubları

Təmamilə stil əsaslı yarımşəffaf şüşə mikro həb nişanı (`.Badge`), açıq rəngli fon, nazik kontur və yuxarıda incə parıltı ilə birləşdirilir; standart olaraq `11px` monospace rəqəm tipoqrafiyasından istifadə edir və daxilində normal, əsas rəng, uğur, xəbərdarlıq və xəta olmaqla beş semantik variant var.

## Birləşdirmənin əsas məqamları

Üslubu idxal etdikdən sonra `Badge` elementini say düyünə əlavə etmək kifayətdir. Sayı yeniləyərkən yalnız mətni dəyişin, vəziyyəti dəyişərkən isə `Ok`, `Err` və digər sinifləri əvəz edin; ilkinləşdirmə və ya abunəlik tələb olunmur. Vəziyyəti rənglə ifadə edərkən mətn izahını da saxlayın.

## İstifadə nümunələri

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Üslub siniflərinin izahı

- `.Badge`: əsas şüşə sayğac həbi (`20px` hündürlük, `11px` şrift ölçüsü), `tabular-nums` bərabər enli rəqəmləri aktivləşdirir
- `.Badge.Main`: əsas rəngli açıq fon və konturlu etiket
- `.Badge.Ok`: yaşıl açıq fon və konturlu etiket
- `.Badge.Warn`: kəhrəba rəngli açıq fon və konturlu etiket
- `.Badge.Err`: qırmızı açıq fon və konturlu etiket
