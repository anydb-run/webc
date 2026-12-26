# Əsas naviqasiyaya uyğun olaraq mövqeyini və hündürlüyünü tənzimləyən yapışqan yan panel

Yan panele `.DocRail` əlavə edin və onu əsas mətlə yanaşı yerləşdirin. Səhifə sürüşdürülərkən yan panel naviqasiyanın altında qalır; mətn həddindən artıq uzundur ki, o ayrıca sürüşdürülə bilər.

```js
import './ui/DocRail/_.js'

const aside = $div('DocRail')
```

- `--nav-top` yapışma mövqeyini idarə edir, standart olaraq 82px yer ayrılır.
- `--rail-gap` aşağı boşluğu idarə edir, standart olaraq 20px yer ayrılır. Maksimum hündürlük `100dvh`-dən bu iki məsafə çıxılmaqla hesablanır.
- [Menu](https://webc.site/zh/ui/Menu) və [Timeline](https://webc.site/zh/ui/Timeline) yan panel üslublarını artıq ehtiva edir. Çox sütunlu düzən [DocGrid](https://webc.site/zh/ui/DocGrid) ilə birlikdə istifadə edilə bilər.
