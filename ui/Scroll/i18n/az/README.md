# Yüngül virtual qatlı sürüşmə çubuğu konteyneri

Yerli sürüşmə çubuğunu gizlədir və üfüqi və şaquli oxlar üzərində üzən, sürüklənə bilən sürgülər çəkir.

## Birləşdirmənin əsas nöqtələri

Əvvəlcə ana elementə sürüşdürülə bilən hündürlük və ya en qoyun, sonra alt məzmunu qaytarılan `inner` elementinə bağlayın. Məzmunu asinxron şəkildə daxil etdikdən, siləndikdən və ya gizli vəziyyətdən görünən vəziyyətə keçirdikdən sonra sürüşdürmə zolağını yeniləmək üçün `sync()` funksiyasını çağırın. Unutma zamanı əvvəlcə alt məzmunu təmizləyin, sonra `unmount()` funksiyasını çağırın.

## Nümunə

```js
const [inner, sync, unmount] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parametrlər və qaytarılan dəyərlər

- `dom`：Xarici hündürlüyü və ya eni müəyyən edilmiş ana düyün
- `axis`：sürüşdürmə istiqaməti, `'v'` (şaquli) və ya `'h'` (üfüqi)
- `cls` əlavə stil sinfi adını ifadə edir. Açılan siyahı kimi hündürlüyü dəyişən şaquli siyahılarda `Scroll(container, 'v', 'Fit')` istifadə edilə bilər; sürüşdürmə komponentinin kök düyünü olan `.Scroll.V.Fit` üzərində `max-height` təyin edin. Məzmun az olduqda hündürlük məzmuna uyğun kiçilir, maksimum həddi aşdıqda isə sürüşdürmə zolağı üçün avtomatik yer ayrılır.
- Qaytarır `[inner, sync, unmount]`: məzmun konteyneri, ölçülərin yenidən hesablanması funksiyası və məhv funksiyası
- Sürüşdürməni, mövqeləndirməni və ya sıfırlanmanı izləmək lazım gəldikdə, real sürüşdürmə düyünü əldə etmək üçün adlandırılmış ixrac olan `scrollView(inner)` funksiyasından istifadə edin.
