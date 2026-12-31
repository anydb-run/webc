# Tab dəyişmə komponenti (rəvan girinti və davamlılıq dəstəyi ilə)

Çoxplatformalı nişan paneli komponenti; sırf naviqasiya keçidlərini, xüsusi nişan renderləməsini və məzmun paneli olan hamar yivli nişan görünüşünü dəstəkləyir.

Yalnız qısa alt xətt nişanları panelindən istifadə etmək lazım olduqda [TabLine](https://webc.site/zh/ui/TabLine) istifadə edin. Hər ikisi seçilmiş vəziyyəti və klaviatura əməliyyatlarını ortaq şəkildə istifadə edir. Sol və sağ ox düymələri ilə ardıcıl keçid edilir, `Home` və `End` düymələri isə ilk və son nöqtələrə gedir.

## Inteqrasiya nöqtələri

Hər bir element üçün ən azı dəyər və nişan təmin edin. Məzmunu fərdiləşdirmək lazım olduqda `renderPanel(panel)` və `labelRender(button)` funksiyalarını ötürün. `setVal(value)` dəyər dəyişdikdə standart olaraq `onChange(value)` hadisəsini tetikləyir; yalnız interfeysi sinxronlaşdırmaq üçün `setVal(value, false)` istifadə edin. Unload zamanı `unmount()` funksiyasını çağırın.

## İstifadə nümunəsi

```js
const [setVal, setLabels, unmount] = Tab(
  container,
  [
    ['bun', 'bun', (panel) => $txt(panel, 'bun x @webc.site/cli add Copy')],
    ['npx', 'npx', (panel) => $txt(panel, 'npx @webc.site/cli add Copy')]
  ],
  'bun',
  (val) => console.log('tab:', val),
  'my_pm_tab'
)
```

## Parametrlər və qaytarılan dəyərlər

- `dom`: quraşdırılacaq ana düyün
- `item_li`: nişan konfiqurasiya massivi `[[val, label, renderPanel?, labelRender?], ...]`; `label` mütləq string olmalıdır, `labelRender(btn)` isə düymə daxilində xüsusi məzmun yerləşdirmək üçün istifadə olunur
- `active_val`：default seçilmiş elementin dəyəri
- `onChange(val)`：seçilən element dəyişdikdə çağırılan geri çağırma
- `store_key`：İsteğe bağlı `localStorage` kalıcı yaddaş açarı adı
- Altıncı parametr `lazy` standart olaraq `false` qiymətini alır. `true` ötürüldükdən sonra hər bir panel yalnız ilk dəfə seçildikdə `renderPanel` icra olunur; paneldən çıxıb yenidən qayıdanda daxil edilmiş məzmun qorunur. Asinxron yükləmə tələb olunduqda, panel geri çağırışı birbaşa [lazyMount](../lazyMount/) təmizləmə funksiyasını qaytara bilər.
- `[setVal, setLabels, unmount]` qaytarır: aktiv keçid funksiyası, nişan mətnini mövqeyə görə yeniləyən `setLabels([label, ...])` funksiyası və təmizləmə funksiyası
