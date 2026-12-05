# Sekmələri dəyişdirmə komponenti (seçməli panellər və lokal saxlamağı dəstəkləyir)

Platformalararası sekmə paneli komponenti, sırf naviqasiya sekmələrinin dəyişdirilməsini və məzmunlu panellərə malik sekmə görünüşünü dəstəkləyir.

## İstifadə nümunəsi

```js
import Tab from './Tab/_.js'
import { $txt } from '@webc.site/web'

const [setVal, unmount] = Tab(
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
- `[setVal, unmount]` qaytarılır: aktiv keçid funksiyası və təmizləmə funksiyası
