# Asinxron modul montajı və yenidən yükləmə yükleyicisi

Yükləmə zamanı dərhal [Load](../Load/) göstərilir; uğursuz olduqda yenidən cəhd düyməsi göstərilir. Yaddan çıxarıldıqdan sonra gecikmiş nəticələr nəzərə alınmır.

## Inteqrasiya nöqtələri

Zəruri parametrlər host və `loader(signal)`-dır. Loader modul qaytarır; modulun defolt funksiyası host-u qəbul edir və yaddan çıxarma funksiyasını qaytara bilər. Yükləmə uğurlu olduqda və ya yenidən cəhd düyməsi göstərildikdə ixtiyari `onReady()` icra olunur. `errTextGet()` yenidən cəhd mətnini təmin edir. Yaddan çıxarma funksiyası çağırıldıqdan sonra gecikmiş modullar daha artıq quraşdırılmır.

## İstifadə nümunəsi

```js
import lazyMount from './ui/lazyMount/_.js'

const unmount = lazyMount(
  demo_box,
  () => import('./demo.js'),
  () => {},
  () => 'Yükləmə uğursuz oldu, yenidən yükləmək üçün klikləyin'
)
```

## Parametrlər və qaytarılan dəyər

- `host`: montaj konteyneri düyünü
- `loader`: Promise qaytaran modul yükləmə funksiyası `() => import(...)`; default olaraq `(dom) => unmount` qaytarmalıdır
- `onReady`: istəmə bağlı tamamlanma geri çağırması (uğurlu montajdan və ya yenidən yükləmə düyməsinin render edilməsindən sonra işə düşür)
- `errTextGet`: istəmə bağlı səhv mətnini oxuyan funksiya `() => string`
- `unmount()` təmizləmə funksiyasını qaytarır; tamamlanmamış yükləməni ləğv edir və artıq montaj edilmiş alt görünüşü sökürlər

## Modulları və məlumatları eyni anda yükləmək

`lazyView(host, load, render, failed?, onReady?, target?)` məxsus konteynerdə gözləmə vəziyyətini göstərir. Hər cəhd zamanı yeni `AbortSignal` `load`-a ötürülür. Uğurlu olduqda `render(result)` çağırılır; o, təmizləmə funksiyası qaytara bilər. Xüsusi yenidən cəhd düyməsi tələb olunduqda `failed(button, host)` ötürülür. `target` məşğul vəziyyətini işarələyəcək elementi müəyyənləşdirir.

[Box](../Box/)-un render geri çağırmasında `lazyDialog(card, load, render, failed?)` çağırıldıqda, pop-up dərhal fokuslanır və `aria-busy` işarələnir. Qaytarılan təmizləmə funksiyasını pop-up-a ötürün; bağlanarkən sorğu ləğv olunur.

```js
const close = Box((card) =>
  lazyDialog(
    card,
    (signal) => Promise.all([import('./detail.js'), readDetail(signal)]),
    ([{ default: detail }, data]) => detail(card, data)
  )
)
```

## Mövcud məzmunda ehtiyac olunduqda montaj edin

`lazyCached(host, un_li, [load, peek], render)` funksiyasından [preload](../preload/) ilə birlikdə istifadə olunur. Yaddaş mövcud olduqda sinxron render edilir, ilk yükləmə zamanı müvəqqəti düyündə irəliləyiş göstərilir. Yükləmə uğursuz olduqdan sonra yenidən cəhd üçün klikləmə nəticəsində yükləmə funksiyası təkrar çağırılır. Alt görünüşün təmizləmə funksiyasını eyni `un_li` siyahısına yerləşdirin ki, səhifədən çıxanda hamısı birlikdə sərbəst buraxılsın. Yaddaşı sinxron oxumağa ehtiyac olmadıqda birbaşa `lazySlot(host, un_li, load, render)` istifadə olun bilər.

## Paralel yükləmə

`lazyGroup(host, un_li, load_li, render)` bütün yükləmə funksiyalarını eyni vaxtda çağırır və hamısı üçün vahid yükləmə göstəricisindən istifadə edir. Bütün nəticələr hazır olduqdan sonra `render` onları ilkin ardıcıllıqda nəticələr massivini qəbul edir. Bütün yükləmə funksiyaları sinxron qayıtdıqda dərhal render edilir. İstənilən biri uğursuz olarsa, bütün qrupu yenidən cəhd etmək olar; [loadCached](../preload/) ilə birgə uğurla əldə edilmiş nəticələri təkrar istifadə etmək mümkündür. Unload edildikdən sonra gecikmiş nəticələr nəzərə alınmır.

`lazyCached` və `lazySlot` funksiyalarının son ixtyari parametri `progress` dəfəltən `true` qəbul edilir. Əsas işə təsir göstərməyən əlavə məzmun üçün `false` ötürərək yükləmə göstəricisini atmaq olar; uğursuzluq halında yenidən cəhd düyməsi yenə də göstərilir.
