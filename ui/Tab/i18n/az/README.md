# Tab dəyişmə komponenti (rəvan girinti və davamlılıq dəstəyi ilə)

Çoxplatformalı tab çubuğu komponenti; saf naviqasiya keçidlərini, funksional dinamik tabları və məzmun panelləri ilə rəvan girintili tab görünüşünü dəstəkləyir.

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
- `item_li`：etiket konfiqurasiya massiv `[[val, label, renderPanel?], ...]`, burada `label` string və ya funksiya ola bilər
- `active_val`：default seçilmiş elementin dəyəri
- `onChange(val)`：seçilən element dəyişdikdə çağırılan geri çağırma
- `store_key`：İsteğe bağlı `localStorage` kalıcı yaddaş açarı adı
- Qaytarır `[setVal, setLabels, unmount]`：aktiv keçid funksiyası, etiket mətninin yerində yeniləmə funksiyası və təmizləmə funksiyası
