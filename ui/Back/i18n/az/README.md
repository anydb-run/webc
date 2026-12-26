# Dairəvi mat şüşədən hazırlanmış geri düyməsi

Ümumi alət düymələrinin spesifikasiyasına uyğun dairəvi mat şüşədən hazırlanmış geri düyməsi; link keçidləri və fərdi klik geri çağırma funksiyalarını dəstəkləyir.

## İnteqrasiyanın əsas nöqtələri

Yalnız keçid zamanı `Back(dom, href)` ötürmək kifayətdir. Marşrutlaşmaya birləşdirərkən əlavə olaraq `onTap(event)` ötürün; komponent keçidin standart yönləndirməsini bloklayır və istiqaməti geri çağırma funksiyası müəyyənləşdirir. Təkcə düymə üçün boş ünvan istifadə edin. Naviqasiyanı aradan qaldırarkən qaytarılan yığma funksiyasını çağırın.

## İstifadə nümunəsi

```js
const unmount = Back(nav_left, '/', () => history.back())
```

## Parametrlər və qaytarılan dəyər

- `dom`: quraşdırılacaq ana düyün
- `href`: keçid linkinin ünvanı, standart dəyər `'/'`; boş simvollar ardıcıllığı ötürüldükdə kliklənə bilən düymə kimi render edilir
- `onTap(e)`: istəğe bağlı klik geri çağırma funksiyası
- Qaytarılan dəyər: `unmount()` təmizləmə funksiyası — düyünü silir, hadisələri və dil abunəliklərini sərbəst buraxır
