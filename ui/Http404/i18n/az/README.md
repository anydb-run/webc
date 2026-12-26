# 404 səhifəsi komponenti

Mərkəzdə yerləşdirilmiş 404 bildirişi və maye şüşədən hazırlanmış kiçik ruh interaktiv komponenti; göz bəbəyinin izləməsi, qəzəbli lazer atəşi və kliklə partlayaraq yenidən canlanma gizli funksiyalarını əhatə edir. `setHref` və `$i18n` vasitəsilə hədəf ünvanı və dili yerindəcə dəyişmək mümkündür.

## Giriş nöqtələri

Statik saytlar üçün yalnız ana səhifənin ünvanını ötürmək kifayətdir. Qayıtma əməliyyatını idarə etməli olan tək səhifəli tətbiqlər üçün `onHome(href, event)` təmin edin. Dili dəyişdikdən sonra `setHref(next)` çağırın; geri çağırma yeni ünvanı alacaq. Səhv səhifəsindən çıxarkən `unmount()` çağırın.

## İstifadə nümunəsi

```js
import Http404 from '@webc.site/ui/Http404.js'

const [setHref, unmount] = Http404(document.body, '/zh/', (href) => {
  history.pushState(null, '', href)
})
```

## Parametrlər və qaytarılan dəyərlər

- `dom`：quraşdırılacaq hədəf konteyner elementi
- `home_href`：ana səhifəyə qayıdış keçidinin ünvanı, standart dəyər `'/'`
- `onHome(href, event)`：qayıdış düyməsinə kliklənməni seçmə qaydada bloklayan geri çağırma funksiyası (adətən PJAX keçidlərində istifadə olunur)
- Qaytarılan dəyər `[setHref, unmount]`：`setHref(next_href)` qayıdış düyməsinin keçidini yeniləyir, `unmount()` isə animasiya dövrünü, lazer/kanva qatlarını təmizləyir və komponenti məhv edir
