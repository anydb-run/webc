# Orijinal sətirdə redaktə edin və saxlayın

Sol tərəfdə sahə adı və cari dəyər göstərilir; boş dəyərdə yalnız sahə adı göstərilir. Qələmə klikləyərək formanı genişləndirin, Enter-a basaraq saxlayın və ya Esc-ə basaraq ləğv edin. Sahə yoxlaması [Input](https://webc.site/zh/ui/Input) tərəfindən həyata keçirilir. Göndərmə rədd edildikdə və ya sorğu xətaya düşdükdə, əməliyyat düyməsinin yuxarısında bildiriş göstərilir və təkrar cəhd üçün qəpiyə saxlanılır.

```js
const editor = (form, value) => {
    const [input, label, drop] = Input(form, value)
    label('Şəhər')
    inputRequired(input)
    return [input, () => input.value.trim() || null, drop]
  },
  [init, start, unmount] = EditRow(dom, 'Lisbon', editor, onSaved)

init('Yaşadığınız şəhər', 'Şəhər adını daxil edin')
```

- `EditRow(dom, value, editor, onSaved?, render?)` cari sətri və redaktoru qəbul edir. Standart olaraq mətn kimi göstərilir; həmçinin `render(dom, value)` vasitəsilə avatar və digər məzmunu göstərmək mümkündür. Seçili təmizləmə funksiyasını qaytarır.
- `editor(form, value)` `[ilk giriş sahəsi, submit, unmount]` qaytarır. Göndərmə zamanı `submit()` çağırılır; uğurlu olduqda yeni göstərilən sətr qaytarılır, rədd edildikdə `null` qaytarılır, xətada isə istisna birbaşa atılır. Asinxron göndərmə dəstəklənir; uğursuzluqdan sonra daxilolmalar saxlanılır.
- `init(title, invalid?, action?)` sahə adını, rədd bildirişini və ikon bildirişini yeniləyir, hazırda redaktə olunan məzmunu saxlayır. Xarici düymə də `start(button)` çağıraraq redaktəni başlaya bilər.
- Uğurdan sonra `onSaved(value)` çağırılır. `unmount()` çağırılması forma və göstərilən məzmunu təmizləyir; artıq göndərilmiş saxlamalar yenə də çağırıcıya bildirilir.

## Göstərilən sətri və formanı ayrıca istifadə edin

- `editLine(dom, onEdit, pos?)` göstərilən sətri qaytarır. `init(title, value, action)` çağırılması mətni yeniləyir. Sol tərəfdəki `leading` elementinə avatar yerləşdirilə bilər, `current` isə cari dəyəri göstərir. Qələm [Pop](https://webc.site/zh/ui/Pop) vasitəsilə əməliyyat bildirişini göstərir; mövqe standart olaraq sol tərəfdədir. Qələmə kliklədikdə `onEdit` çağırılır, səhifədən çıxıldıqda isə `unmount()` çağırılır.
- `editForm(dom, editor, value, onSaved, onCancel)` göstərilən konteynerə formanı yerləşdirir və `[init, unmount]` qaytarır. `init(invalid)` çağırılması rədd bildirişini təyin edir. Redaktor üçüncü parametr kimi saxlama düyməsini qəbul edə bilər; məzmun hazır olana qədər `disabled` vəziyyəti təyin edilə bilər.
- Yalnız bir sətir qısa mətni dəyişdirmək lazım olduqda, birbaşa [InlineEdit](https://webc.site/zh/ui/InlineEdit) istifadə edilə bilər.
