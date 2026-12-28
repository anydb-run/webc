# Açıq rəngli kod nümayiş konteyneri və bir kliklə kopyalama

Açıq rəngli, zəif qradyentli, şüşəvari kod blokları və bir sətirlik əmr çərçivələri; daxilində `Copy` ikonası ilə kopyalama düyməsi mövcuddur.

## Birləşdirmənin əsas nöqtələri

Yalnız bir mətn parçası göstəriləndə `Code(dom, text)` istifadə edin. Dil işarəsi və satır daxili rejimi buraxmaq olar. Əmr dəyişdikdə birbaşa `setText(next)` çağırın; kopyalama düyməsi yenilənmiş məzmunu oxuyacaq. Kod blokunu silərkən kopyalama interaktivliyini də təmizləmək üçün `unmount()` çağırın.

## İstifadə nümunəsi

```js
const [setText, unmount] = Code(host, 'bun x @webc.site/cli add Copy', 'sh', true)
```

## Parametrlər və qaytarılan dəyərlər

- `dom`: quraşdırılacaq ana düyün
- `text`：ilkin kod sətri, sonradan `setText(text)` vasitəsilə yerində yenilənir
- `lang`: seçmə dil identifikatoru
- `inline`: bir sətirli yığcam əmr rejiminin aktivləşdirilib-aktivləşdirilməyəcəyini göstərir, standart dəyər `false`
- `[setText, unmount]` qaytarılır: məzmun yeniləmə funksiyası və sökmə/təmizləmə funksiyası
- Artıq kod düyünü mövcud olduqda, konteynerə kopyalama düyməsi əlavə etmək üçün adlandırılmış export `codeCopy(root, code)` istifadə edin. Qaytarılan təmizləmə funksiyasını çağırmaqla düyməni silmək, orijinal kodu isə saxlamaq olar.
