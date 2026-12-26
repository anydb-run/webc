# Mətni tək sətirdə yerində redaktə edin

İstifadəçi adı, ləqəb kimi qısa mətnlər üçün uyğundur. Qələm simgesinə klikləyin və ya cari dəyərin üzərinə iki dəfə klikləyin; giriş sahəsi təqdimat sətirini əvəz edərək orijinal mətni seçir. Enter düyməsi ilə və ya işarəciyə klikləməklə saxlayın, Esc düyməsi ilə və ya X simgesinə klikləməklə ləğv edin. Fokus başqa yerə keçdikdə girişdəki mətn saxlanılır.

```js
const [init, start, unmount] = InlineEdit(dom, 'Mira', rename, onSaved, 'nickname')
init('İstifadəçi adı', 'Bu istifadəçi adı artıq istifadədədir')
```

- `rename(value)` baş və son boşluqları kəsilmiş mətni qəbul edir. Saxlanma uğurlu olduqda `1`, rədd halında `0` qaytarılır; şəbəkə xətası birbaşa atılır. Asinxron qaytarma dəstəklənir.
- Boş mətn göndərilə bilməz. Mətn dəyişmədikdə element birbaşa qatlanır. Saxlanma uğursuz olduqda girişdəki mətn saxlanılır, dəyişiklikdən sonra yenidən cəhd etmək olar. Yalnız faktiki dəyişiklik uğurla tamamlandığında seçməli `onSaved(value)` çağırılır.
- Son parametr nativ giriş sahəsinin `autocomplete` xüsusiyyətidir, standart dəyəri `off`-dur.
- `init(title, invalid?)` etiketini və rədd etmə bildirişini yeniləyir. Dil dəyişdirərkən yenidən çağırıla bilər, cari giriş dəyişmədən qalır.
- Xarici düymə `start()` funksiyasını çağıraraq redaktəyə başlaya bilər. Səhifədən çıxarkən `unmount()` çağırılmalıdır.

Bir neçə giriş sahəsini birgə göndərərkən, [EditRow](https://webc.site/zh/ui/EditRow)-in `editForm` vasitəsilə formanı ayrı səhifədə yerləşdirmək olar.
