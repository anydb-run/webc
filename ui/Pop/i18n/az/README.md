# Yüngül şüşəvari üzən qabarcıq bildiriş komponenti

İşəsalan element ətrafında yuxarı, aşağı, sol və sağ istiqamətlərdə üzən bildiriş qabarcıkları yerləşdirir; siçan üzərinə gətirildikdə, fokuslandıqda və ya idarə olunan şəkildə aktivləşdirildikdə hamar şəkildə görünür.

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
- `pos`：açılma istiqaməti, `'top'`, `'bottom'`, `'left'`, `'right'` dəyərlərini dəstəkləyir, standart dəyər `'top'`
- `cls`：kök düyünə əlavə edilən əlavə sinif adı
- `[setOpen, unmount]` qaytarılır: `setOpen(open, extra_cls)` idarə olunan açma-bağlama və əlavə vəziyyət sinifləri (məsələn, `'Done'`) tətbiqi üçündür, `unmount()` isə çıxarma və təmizləmə üçündür
