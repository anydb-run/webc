# Açıq rəngli kod nümayiş konteyneri və bir kliklə kopyalama

Açıq rəngli, zəif qradyentli, şüşəvari kod blokları və bir sətirlik əmr çərçivələri; daxilində `Copy` ikonası ilə kopyalama düyməsi mövcuddur.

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
