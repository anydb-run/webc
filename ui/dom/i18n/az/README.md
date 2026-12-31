# Minimalist native Web DOM primitives kitabxanası

Heç bir üçüncü tərəf asılılığı olmayan, brauzerin native DOM əməliyyatları, hadisə bağlanması və idempotent təmizləmə üçün alətlər dəstidir; əl ilə yazılan şablon kodun əvəzini tutur və headless DOM testləri ilə uyğundur.

## Birləşdirmənin əsas məqamları

Düyün yaradıldıqdan sonra hər bir hadisə üçün ayırma funksiyasını `$on` vasitəsilə saxlayın. Onları `$un(un_li, onDone)` vasitəsilə birləşdirərək bir söndürmə funksiyası yaradın; icra zamanı funksiyalar əks sırayla sərbəst buraxılır, sonra isə `onDone` çağırılır. Yerli görünüşü əvəzləmək lazım gəldikdə `$unClear(un_li)` yalnız cari siyahını təmizləyir, bundan sonra toplamağa davam etmək mümkündür.

## İstifadə nümunəsi

```js
import { $add, $btn, $div, $on, $txt, $unRoot } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'Təsdiqlə')
$add(box, btn)
$add(dom, box)

const unmount = $unRoot(box, [$on(btn, 'tap', () => {})])
```

## İxrac olunan interfeyslər

- Node yaradılması: `$new(tag, cls)`, `$svg(tag)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (`type="button"` avtomatik qoyulur), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- Düyünlərdə oxu-yazma: `$txt(el, text)`, `$cls(el, cls)`, `$toggle(el, cls, on)`, `$attr(el, key, val)`, `$get(el, key)`, `$has(el, cls)`, `$one(root, cls)`, `$find(root, cls)`, `$style(el, obj)`
- Ağac əməliyyatları: `$add(parent, ...children)`, `$ins(parent, child, ref)`, `$rm(el)`, `$clear(el)`, `$root()`
- Hadisələr və təmizləmə: `$on(el, evt, fn, opt)` (`tap -> click` uyğunlaşdırmasını və passiv sürüşdürmə dinləməsini dəstəkləyir), `$hub(target, evt, fn)` (`WeakMap + Set` əsasında hədəf hadisələri üzrə vahid native dinləyicini paylaşır və sıfırlananda avtomatik olaraq bağlanır), `$esc(fn)`, `un = $un(un_li, onDone)`
- `$unRoot(root, un_li = [])` təkrar çağırılması mümkün olan söndürmə funksiyasını qaytarır. İlk söndürmə zamanı əvvəlcə təmizləmə funksiyaları əks sırayla icra olunur, sonra isə kök düyün silinir.
- `$trimChildren(el, count)` ilk `count` alt elementi saxlayır, artıq son elementləri silir. Siyahı yeniləndikdən sonra mövcud düyünlərdən yenidən istifadə etmək mümkündür.
- `$onEsc(el, close, enabled?)` Esc buraxıldıqda hadisənin yayılmasının qarşısını alır və `close()` çağırır; giriş üsulu ilə simvollar yazılan zaman isə nəzərə alınmır. Müəyyən etmə funksiyası ötürüldükdə yalnız `enabled()` doğru olduqda emal aparılır, digər hallarda isə xarici təbəqənin cavab verməsinə imkan verilir. Ayırma funksiyasını qaytarır.
- `dom/resize.js` faylından `resizeBind` standart olaraq idxal edilir. `resizeBind(resize, ...el_li)` eyni `ResizeObserver` vasitəsilə bir neçə düyünü izləyir və izləməni dayandıran funksiyayı qaytarır.
- `dom/resize.js` faylından `watchLayout` adlı import edin. `watchLayout(onChange, ...el_li)` element ölçü dəyişmələri ilə yanaşı `document.fonts`-un yüklənmə bitmə hadisəsini eyni vaxtda dinləyir və idempotent təmizləmə funksiyası qaytarır.
- `dom/detach.js` modulundan `onDetach` və `onLeave` adlandırılmış import edilir. `onDetach(el, onRemove)` ortaq tənbəyəkləməli `MutationObserver` vasitəsilə dolağağılanmış node sənəddən ayrılanda bir dəfə callback çağırır; `onLeave(el, onRemove)` node unmount ilə BFCache-dən fərqli səhifə `pagehide` hadisələrini birləşdirərək yalnız bir dəfə tetikləndiyini təmin edir.

## Sürüşdürmə, gözləmə və qatların qapadılması

- `dom/point.js`-dən `pointOn` defolt idxarə edin. `pointOn(document, fn)` bütün səhifədə imleç hərəkətinə abunə olunur. `document` əvəzinə element ötürüldükdə yalnız həmin elementdə və alt düyünlərindəki hərəkətlər qəbul edilir. Bütün səhifə eyni giriş mənbəsini bölüşür. Xam imleç yenilənənlərini dəstəkləyən mühitlərdə yalnız bir dəfə dinləyir, digər mühitlərdə isə ortaq qat siçan və toxunma girişlərini bərabər şəkildə çevirir. Geri çağırma eyni koordinatları, imleç nömrəsini, tipini və hədəf elementi oxuyur. Çağırmanın qaytardığı funksiya abunəni ləğv edir, son abunəçi çıxanda dinləmə aradan qaldırılır.
- `$lang(el)` özünün və ya ən yaxın əcdadının dil etiketini oxuyur. Bəyannamə yoxdursa və ya etiket boşdursa, `undefined` qaytarır; tokenləşdiriciyə ötürmək üçün uyğundur.
- `$pointX(rect, event, width = 1)` və `$pointY(rect, event, height = 1)` artıq ölçülmüş düzbucaqlıdan birbaşa istifadə edir, üfüqi və ya şaquli koordinatı ayrıca qaytarır və tərtibatı yenidən oxumur.
- `$point(el, event, width = 1, height = 1)` imlecin mövqeyini element daxilindəki `[x, y]` koordinatlarına çevirir. Standart olaraq nisbi mövqe qaytarılır; orijinal şəkilin eni və hündürlüyü ötürüldükdə isə şəkil koordinatları alınır. Sürükləmə zamanı ardıcıl hesablamalar aparmaq üçün onluq hissələr və həddən kənar qiymətlər saxlanılır.
- `$motionReduce()` sistemdəki «Hərəkət effektini azalt» seçiminin media sorğusu obyektini qaytarır. Cari ayarı əldə etmək üçün `.matches` oxuyun, dəyişiklikləri izləmək üçün isə `change` hadisəsinə abunə olun. Mühitdə `matchMedia` mövcud deyilsə, `undefined` qaytarılır.
- `$reveal(view, item, block = 'nearest')` yalnız müəyyən edilmiş şaquli konteyneri sürüşdürərək cari seçimi görünən sahəyə gətirir. `'center'` ötürüldükdə seçim ortalanır. Menyular, axtarış nəticələri və açılan siyahılar üçün uyğundur.
- `$busy(el, active)` `aria-busy` atributunu təyin edir və ya silir. `$loadBox(host, target?)` ana element daxilində [Load](https://webc.site/zh/ui/Load) gözləmə animasiyası əlavə edir və yer tutan düyünü qaytarır. Standart olaraq yer tutan düyün məşğul vəziyyətdə qeyd olunur; `target` ötürüldükdə isə həmin konteyner qeyd olunur. Yükləmə başa çatdıqda yer tutan düyün silinir və xarici konteynerin vəziyyəti `$busy(target, false)` vasitəsilə təmizlənir.
- `$loadWait(task, signal)` pop-up modulu gözlənildikdə üzən `Load` animasiyası göstərir və ilkin tapşırığın nəticəsini qaytarır. İstifadə etməzdən əvvəl `../Load/_.js` idxal edin. Tapşırıq başa çatdıqda və ya ləğv siqnalı alındıqda animasiya silinir. Dinamik idxal yenə də tamamlanacaq, buna görə də element yerləşdirilməzdən əvvəl `signal.aborted` yoxlanılmalıdır.
- `dom/layer.js` faylından `layerBind` standart olaraq idxal edilir. Üzən qat açıldıqda `layerBind(mask, close)` çağırılır, qat bağlandıqda və ya söndürüldükdə isə qaytarılan təmizləmə funksiyası icra olunur. [Box](https://webc.site/zh/ui/Box) və [Side](https://webc.site/zh/ui/Side) eyni bağlanma sırasından istifadə edir; Esc düyməsi hər dəfə yalnız ən son açılmış qatı emal edir. `close` ötürülmədikdə həmin qat kilidlənir və alt qatın səhvən bağlanmasının qarşısı alınır.
