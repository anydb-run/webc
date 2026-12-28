# Yerli davamlı açar-dəyər oxu-yazma

Brauzerin `localStorage` xidmətinin simvol zənciri oxu-yazma əməliyyatlarını təhlükəsiz şəkildə qabıqlayır, SSR və ya yaddaş icazəsi olmayan mühitlərlə uyğunlaşır.

## İnteqrasiya nöqtələri

Boş olmayan yaddaş açarını və qiymət ədədini ötürün. `storeRead(key)` qeyd mövcud olmadıqda və ya yaddaş əlçatmaz olduqda boş ədəd qaytarır. Struktur verilənləri saxlamaq lazım olduqda, kodlaşdırma üsulunu çağıran tərəf seçir. Fərqli komponentlər bir-birinin parametrlərini əvəz etməmək üçün müstəqil açarlardan istifadə etməlidir.

## İstifadə nümunəsi

```js
import { storeRead, storeWrite } from './ui/store/_.js'

const cur = storeRead('webc_pm')
storeWrite('webc_pm', 'bun')
```

## İxrac olunan interfeyslər

- `storeRead(key)`: Simvol zənciri açar-dəyərini oxuyur; yaddaş mühiti olmadıqda və ya dəyər boş olduqda boş simvol zənciri qaytarır
- `storeWrite(key, val)`: Simvol zənciri açar-dəyərini yazır; `key` boş olduqda və ya mühit bunu dəstəkləmədikdə səssizcə keçir
