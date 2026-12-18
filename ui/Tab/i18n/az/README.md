# Tab dəyişmə komponenti (rəvan girinti və davamlılıq dəstəyi ilə)

Çoxplatformalı nişan paneli komponenti; sırf naviqasiya keçidlərini, xüsusi nişan renderləməsini və məzmun paneli olan hamar yivli nişan görünüşünü dəstəkləyir.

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
- `[setVal, setLabels, unmount]` qaytarır: aktiv keçid funksiyası, nişan mətnini mövqeyə görə yeniləyən `setLabels([label, ...])` funksiyası və təmizləmə funksiyası
