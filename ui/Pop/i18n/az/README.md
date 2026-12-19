# Yüngül şüşəvari üzən qabarcıq bildiriş komponenti

İpucu qabarcığı tetikləyici elementin yuxarısında, aşağısında, solunda və ya sağında yerləşdirilə bilər. Siçan üzərinə gətirildikdə və ya klaviatura ilə fokuslandıqda görünür; siçan düyməsinə basdıqdan sonra uzaqlaşdırılaraq gizlədilə bilər. Qabarcığın görünməsini qorumaq və ya məzmunla qarşılıqlı əlaqədə olmaq lazımdırsa, `setOpen(true)` çağırın; istifadə bitdikdə sabitləməni ləğv etmək üçün `setOpen(false)` çağırın.

## Inteqrasiya nöqtələri

İki render funksiyası tələb olunur: biri tetikləyici zonasını, digəri isə qabarcıq məzmununu yaradır. Hər ikisi təmizləmə funksiyası qaytara bilər. Əl ilə idarəetmə zamanı `setOpen(true, cls)` ilə açın və vəziyyət üslubunu əlavə edin, `setOpen(false)` ilə bağlayın, `unmount()` ilə isə hər iki zonası sərbəst buraxın.

## İstifadə nümunəsi

```js
const [setOpen, unmount] = Pop(
  container,
  (trig) => $txt(trig, 'Hover me'),
  (tip) => $txt(tip, 'Tooltip content'),
  'top'
)
```

## Parametrlər və qaytarılan dəyərlər

- `dom`：yerləşdirmə ana düyünü
- `triggerRender(trig)`：işəsalan sahənin məzmununu yerləşdirir və təmizləmə funksiyasını qaytara bilər
- `popRender(tip)`：qabarcığın məzmununu yerləşdirir və təmizləmə funksiyasını qaytara bilər
- `pos`: açılma istiqaməti; `'top'`, `'bottom'`, `'left'`, `'right'` dəyərlərini dəstəkləyir, standart dəyər `'top'`dur. `'start'` və ya `'end'` istifadə edildikdə qabarcıq səhifənin yazı istiqamətinə uyğun olaraq avtomatik tərəf dəyişir.
- `cls`：kök düyünə əlavə edilən əlavə sinif adı
- `[setOpen, unmount]` qaytarılır: `setOpen(open, extra_cls)` idarə olunan açma-bağlama və əlavə vəziyyət sinifləri (məsələn, `'Done'`) tətbiqi üçündür, `unmount()` isə çıxarma və təmizləmə üçündür
