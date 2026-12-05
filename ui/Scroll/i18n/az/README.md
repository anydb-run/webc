# Yüngül iki tərəfli virtual qatlı sürüşmə çubuğu konteyneri

Orijinal sürüş çubuqlarını gizlədib, həm üfüqi, həm də şaquli oxlar üzərində üzən sürüşdürmə sürgüləri çəkin; Web və Lynx-in `scroll-view` elementləri ilə uyğun gəlin.

## Nümunə

```js
import Scroll from './Scroll/_.js'
import { $add, $div } from '@webc.site/web'

const [inner, unmount, sync] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parametrlər və qaytarılan dəyərlər

- `dom`：Xarici hündürlüyü və ya eni müəyyən edilmiş ana düyün
- `axis`：sürüşdürmə istiqaməti, `'v'` (şaquli) və ya `'h'` (üfüqi)
- cls: əlavə stil sinfi adı
- Məzmun konteyneri, məhv funksiyası və ölçülərin yenidən hesablanması funksiyası
