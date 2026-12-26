# Tarixi, ayı və ili əl ilə daxil etmək və ya təqvimdən seçmək mümkündür

Zərurətə uyğun dəqiqliyi seçin. Yola düşmə tarixi üçün `InputDate`, hesab ayı üçün `InputMonth`, məzun olma ili üçün isə `InputYear` istifadə edin. Ay və il üçün təsəvvüri gün və ya ay tamamlanmır.

```js
const departure = InputDate(form)
departure.init('Yola düşmə tarixi')
```

## Daxil etmə və seçim

- `20280229`, `2028/2/29` və ya `2028-2-29` daxil edin; Enter düyməsinə basdıqdan və ya giriş sahəsindən çıxdıqdan sonra hamısı `2028-02-29` formatında göstərilir. Etibarsız tarixlər olduğu kimi saxlanaraq xəbərdarlıq göstərilir; Esc düyməsi ilə son etibarlı dəyər bərpa edilir.
- Sağ tərəfdəki təqvimə klikləyin və ya giriş sahəsində ↓ düyməsinə basın ki, təqvim açılsın. Yuxarıdakı il və ya aya klikləməklə keçid etmək, sol və sağ düymələrlə isə səhifələri dəyişmək mümkündür. Hər həftə bazar günündən başlayır.
- Tarix xanalarında istiqamət düymələri ilə hərəkət edin, Page Up və Page Down ilə səhifələri dəyişin, Enter və ya Space ilə seçim edin. Esc düyməsi ilə təqvim bağlanır; baxış zamanı seçilmiş dəyər dəyişmir.
- Aşağı hissədə dəyəri silmək və ya cihazın yerli tarixinə əsasən bu günü, bu ayı və ya bu ili seçmək mümkündür.

## Dəqiqlik və qaytarılan dəyər

```js
const bill = InputMonth(form, onChange),
  graduation = InputYear(form)

bill.init('Hesab ayı')
bill.setVal('2026-06')
graduation.init('Məzun olma ili')
graduation.setVal('2024')
```

- Eyni modul default olaraq `InputDate`-i, adlandırılmış olaraq isə `InputMonth` və `InputYear`-ı ixrac edir. Hər üç giriş nöqtəsi montaj konteynerini və isteğe bağlı `onChange(value)` funksiyasını qəbul edir.
- Dəyərlər müvafiq olaraq `YYYY-MM-DD`, `YYYY-MM` və `YYYY` formatındadır; il diapazonu 0001-dən 9999-a qədərdir. Dəyər silindikdə `''` qaytarılır. Bildiriş yalnız istifadəçi tərəfindən təqdim edilən etibarlı dəyər dəyişdikdə göndərilir.
- `init(label)` üzən etiketi yeniləyir. Dil dəyişdirilərkən bu funksiya təkrar çağırıla bilər; giriş, seçim və baxış mövqeyi saxlanılır.
- `setVal(text, notify = false)` dəyəri yazır və formatını düzəldir. Uğurlu olarsa `true`, etibarsız olarsa `false` qaytarır və əvvəlki dəyəri saxlayır. `true` ötürüldükdə dəyər dəyişdikdə bildiriş göndərilir.
- `getVal()` son təqdim edilmiş etibarlı dəyəri qaytarır. `input` nativ giriş sahəsidir və `name`, `required`, `disabled` atributlarının təyin edilməsini dəstəkləyir. Təqdim edilməmiş orijinal mətni oxumaq üçün `input.value` istifadə edin.
- `unmount()` təqvimi bağlayır, elementləri və dinləyiciləri silir.
