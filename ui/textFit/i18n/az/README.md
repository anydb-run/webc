# Mətn şrift ölçüsünün avtomatik uyğunlaşması

Ekranxarici kənavasla ölçmə və dinami proqramlaşdırma ilə sətirlərin bölgüsü vasitəsilə sıfır DOM yenidən axını şərtində konteyner eninə uyğun gələn ən taraz şrift ölçüsünü avtomatik hesablayır.

## Birləşdirmə nüansları

Standart eksport: `textFit(el, min_size = 16, max_size = 26, prop = '', max_lines = 4)`。 Qaytarılan qiymət: `[sync, stop]`. `prop` verildikdə müəyyən CSS dəyişəninə yazılır (məs. `'--hero-size'`), vermədikdə birbaşa `fontSize`-a yazılır.

Komponent montaj zamanı dərhal bir dəfə hesablanır və `dom/resize.js`-dəki `watchLayout`-dən istifadə edərək `ResizeObserver`, `document.fonts.ready` və `loadingdone` hadisələrini eyni anda izləyir; mətn və ya dil dəyişdikdə `sync()` çağırılaraq yenilənir. Məzmun boş və ya konteynerin eni `0` olduqda yeniləmə atlanır. `stop()` çağırılması izləməni kəsir və yazılmış daxili üslubları və ya dəyişənləri təmizləyir.

Təmiz alqoritm girişi `ui/textFit/fit.js` DOM-ə bağlı deyil, ayrıca import edilib test və ya qurulma mərhələsində təkrar istifadə edilə bilər.

## İstifadə nümunəsi

```js
const [sync, stop] = textFit(brief_el, 16, 26, '--hero-size')
// Mətn dəyişdikdən sonra əl ilə çağırma
sync()
// Çıxarkən təmizləmə
stop()
```

## Parametrlər və qaytarılan dəyərlər

- `el`: şrift ölçüsü üçün avtomatik uyğunlaşma tələb olunan mətn elementi
- `min_size = 16`: minimal şrift ölçüsü (px)
- `max_size = 26`: maksimal şrift ölçüsü (px)
- `prop = ''`: hədəf CSS dəyişəni adı, boş olduqda `el.style.fontSize`-a yazılır
- `max_lines = 4`: icazə verilən maksimal sətir sayı
- Qaytarılan `[sync, stop]`: əl ilə yenidən hesablama funksiyası və idempotent təmizləmə funksiyası
